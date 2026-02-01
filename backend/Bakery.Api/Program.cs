using Bakery.Api.Contracts;
using Bakery.Api.Data;
using Bakery.Api.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

var builder = WebApplication.CreateBuilder(args);

// Pin the dev HTTP port so your frontend proxy + bookmarks always work.
builder.WebHost.UseUrls("http://localhost:5205");

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<BakeryDbContext>(options =>
{
    var cs = builder.Configuration.GetConnectionString("Default") ?? "Data Source=bakery.db";
    options.UseSqlite(cs);
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("dev", p =>
        p.AllowAnyHeader().AllowAnyMethod().WithOrigins(
            "http://localhost:4200",
            "http://localhost:5173"
        )
    );
});

// --- Auth (simple Admin login for back-office) ---
var jwtKey = builder.Configuration["Jwt:Key"] ?? "dev_only_change_me_please_32_chars_min";
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "Bakery";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "Bakery";

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = jwtIssuer,
            ValidAudience = jwtAudience,
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
        };
    });

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("admin", policy => policy.RequireRole("Admin"));
});

var app = builder.Build();

// Auto-create DB on start (dev-friendly). For production, use EF migrations.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<BakeryDbContext>();
    db.Database.EnsureCreated();

    // Seed a default admin user if none exists (DEV ONLY)
    if (!db.AdminUsers.Any())
    {
        var hasher = new PasswordHasher<AdminUser>();
        var u = new AdminUser { Email = "admin@bakery.local", Role = "Admin" };
        u.PasswordHash = hasher.HashPassword(u, "Admin123!");
        db.AdminUsers.Add(u);
        db.SaveChanges();
    }
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
    app.UseCors("dev");
}

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));

// ----------------------
// Auth
// ----------------------
app.MapPost("/api/auth/login", async (LoginRequest req, BakeryDbContext db) =>
{
    var email = (req.Email ?? "").Trim().ToLowerInvariant();
    var user = await db.AdminUsers.FirstOrDefaultAsync(u => u.Email.ToLower() == email);
    if (user is null) return Results.Unauthorized();

    var hasher = new PasswordHasher<AdminUser>();
    var verified = hasher.VerifyHashedPassword(user, user.PasswordHash, req.Password ?? "");
    if (verified == PasswordVerificationResult.Failed) return Results.Unauthorized();

    var claims = new List<Claim>
    {
        new Claim(JwtRegisteredClaimNames.Sub, user.Email),
        new Claim(ClaimTypes.Name, user.Email),
        new Claim(ClaimTypes.Role, user.Role)
    };

    var creds = new SigningCredentials(new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)), SecurityAlgorithms.HmacSha256);
    var token = new JwtSecurityToken(
        issuer: jwtIssuer,
        audience: jwtAudience,
        claims: claims,
        expires: DateTime.UtcNow.AddHours(8),
        signingCredentials: creds
    );

    return Results.Ok(new { token = new JwtSecurityTokenHandler().WriteToken(token) });
});

app.MapGet("/api/categories", async (BakeryDbContext db) =>
{
    var items = await db.Categories.OrderBy(c => c.Name).ToListAsync();
    return Results.Ok(items);
});

app.MapGet("/api/products", async (int? categoryId, string? q, BakeryDbContext db) =>
{
    IQueryable<Product> query = db.Products.AsNoTracking();

    if (categoryId.HasValue)
        query = query.Where(p => p.CategoryId == categoryId.Value);

    if (!string.IsNullOrWhiteSpace(q))
    {
        var term = q.Trim().ToLowerInvariant();
        query = query.Where(p => p.Name.ToLower().Contains(term) || p.Description.ToLower().Contains(term));
    }

    var items = await query.OrderByDescending(p => p.IsFeatured)
        .ThenBy(p => p.Name)
        .ToListAsync();

    return Results.Ok(items);
});

app.MapGet("/api/products/featured", async (BakeryDbContext db) =>
{
    var items = await db.Products.AsNoTracking()
        .Where(p => p.IsFeatured && p.IsAvailable)
        .OrderBy(p => p.Name)
        .Take(6)
        .ToListAsync();

    return Results.Ok(items);
});

app.MapGet("/api/products/{slug}", async (string slug, BakeryDbContext db) =>
{
    var item = await db.Products.AsNoTracking().FirstOrDefaultAsync(p => p.Slug == slug);
    return item is null ? Results.NotFound() : Results.Ok(item);
});

app.MapPost("/api/checkout", async (CheckoutRequest req, BakeryDbContext db) =>
{
    if (req.Items is null || req.Items.Count == 0)
        return Results.BadRequest(new { error = "Cart is empty." });

    if (string.IsNullOrWhiteSpace(req.CustomerName) || string.IsNullOrWhiteSpace(req.Email))
        return Results.BadRequest(new { error = "Name and email are required." });

    var productIds = req.Items.Select(i => i.ProductId).Distinct().ToList();
    var products = await db.Products.Where(p => productIds.Contains(p.Id)).ToListAsync();

    if (products.Count != productIds.Count)
        return Results.BadRequest(new { error = "One or more products are invalid." });

    decimal total = 0;
    var orderItems = new List<OrderItem>();

    foreach (var i in req.Items)
    {
        var p = products.First(x => x.Id == i.ProductId);
        var qty = Math.Max(1, i.Quantity);
        total += p.Price * qty;
        orderItems.Add(new OrderItem { ProductId = p.Id, Quantity = qty, UnitPrice = p.Price });
    }

    var order = new Order
    {
        CustomerName = req.CustomerName.Trim(),
        Email = req.Email.Trim(),
        Phone = req.Phone?.Trim() ?? "",
        PickupOption = string.IsNullOrWhiteSpace(req.PickupOption) ? "pickup" : req.PickupOption,
        AddressLine1 = req.AddressLine1?.Trim(),
        City = req.City?.Trim(),
        PostalCode = req.PostalCode?.Trim(),
        Notes = req.Notes?.Trim() ?? "",
        Total = total,
        Items = orderItems
    };

    db.Orders.Add(order);
    await db.SaveChangesAsync();

    // In real production, you'd send confirmation email + payment integration.
    return Results.Ok(new { orderId = order.Id, total = order.Total });
});

app.MapPost("/api/contact", async (ContactRequest req) =>
{
    // In production, send an email / push to CRM / store in DB.
    // For demo: accept and return 200.
    if (string.IsNullOrWhiteSpace(req.Name) || string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Message))
        return Results.BadRequest(new { error = "Name, email, and message are required." });

    return Results.Ok(new { status = "received" });
});

// ----------------------
// Admin (Back-office)
// ----------------------

var admin = app.MapGroup("/api/admin").RequireAuthorization("admin");

// Categories CRUD
admin.MapPost("/categories", async (Category input, BakeryDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(input.Name)) return Results.BadRequest(new { error = "Name is required" });
    var slug = (input.Slug ?? "").Trim();
    if (string.IsNullOrWhiteSpace(slug))
        slug = input.Name.Trim().ToLowerInvariant().Replace(" ", "-");

    var exists = await db.Categories.AnyAsync(c => c.Slug == slug);
    if (exists) return Results.BadRequest(new { error = "Slug already exists" });

    var c = new Category { Name = input.Name.Trim(), Slug = slug };
    db.Categories.Add(c);
    await db.SaveChangesAsync();
    return Results.Ok(c);
});

admin.MapPut("/categories/{id:int}", async (int id, Category input, BakeryDbContext db) =>
{
    var c = await db.Categories.FirstOrDefaultAsync(x => x.Id == id);
    if (c is null) return Results.NotFound();
    if (!string.IsNullOrWhiteSpace(input.Name)) c.Name = input.Name.Trim();
    if (!string.IsNullOrWhiteSpace(input.Slug)) c.Slug = input.Slug.Trim();
    await db.SaveChangesAsync();
    return Results.Ok(c);
});

admin.MapDelete("/categories/{id:int}", async (int id, BakeryDbContext db) =>
{
    var c = await db.Categories.FirstOrDefaultAsync(x => x.Id == id);
    if (c is null) return Results.NotFound();
    db.Categories.Remove(c);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// Products CRUD
admin.MapPost("/products", async (Product input, BakeryDbContext db) =>
{
    if (string.IsNullOrWhiteSpace(input.Name)) return Results.BadRequest(new { error = "Name is required" });
    if (input.CategoryId <= 0) return Results.BadRequest(new { error = "CategoryId is required" });
    var slug = (input.Slug ?? "").Trim();
    if (string.IsNullOrWhiteSpace(slug))
        slug = input.Name.Trim().ToLowerInvariant().Replace(" ", "-");

    var exists = await db.Products.AnyAsync(p => p.Slug == slug);
    if (exists) return Results.BadRequest(new { error = "Slug already exists" });

    var p = new Product
    {
        Name = input.Name.Trim(),
        Slug = slug,
        CategoryId = input.CategoryId,
        Price = input.Price,
        Description = input.Description ?? "",
        ImageUrl = input.ImageUrl ?? "",
        IsFeatured = input.IsFeatured,
        IsAvailable = input.IsAvailable
    };
    db.Products.Add(p);
    await db.SaveChangesAsync();
    return Results.Ok(p);
});

admin.MapPut("/products/{id:int}", async (int id, Product input, BakeryDbContext db) =>
{
    var p = await db.Products.FirstOrDefaultAsync(x => x.Id == id);
    if (p is null) return Results.NotFound();

    if (!string.IsNullOrWhiteSpace(input.Name)) p.Name = input.Name.Trim();
    if (!string.IsNullOrWhiteSpace(input.Slug)) p.Slug = input.Slug.Trim();
    if (input.CategoryId > 0) p.CategoryId = input.CategoryId;
    if (input.Price > 0) p.Price = input.Price;
    p.Description = input.Description ?? p.Description;
    p.ImageUrl = input.ImageUrl ?? p.ImageUrl;
    p.IsFeatured = input.IsFeatured;
    p.IsAvailable = input.IsAvailable;

    await db.SaveChangesAsync();
    return Results.Ok(p);
});

admin.MapDelete("/products/{id:int}", async (int id, BakeryDbContext db) =>
{
    var p = await db.Products.FirstOrDefaultAsync(x => x.Id == id);
    if (p is null) return Results.NotFound();
    db.Products.Remove(p);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// Orders dashboard
admin.MapGet("/orders", async (BakeryDbContext db) =>
{
    var orders = await db.Orders.AsNoTracking()
        .OrderByDescending(o => o.CreatedAtUtc)
        .Take(200)
        .Select(o => new
        {
            o.Id,
            o.CreatedAtUtc,
            o.CustomerName,
            o.Email,
            o.Phone,
            o.Status,
            o.Total,
            itemCount = o.Items.Count
        })
        .ToListAsync();
    return Results.Ok(orders);
});

admin.MapGet("/orders/{id:int}", async (int id, BakeryDbContext db) =>
{
    var o = await db.Orders.AsNoTracking()
        .Include(x => x.Items)
        .ThenInclude(i => i.Product)
        .FirstOrDefaultAsync(x => x.Id == id);
    return o is null ? Results.NotFound() : Results.Ok(o);
});

admin.MapPatch("/orders/{id:int}/status", async (int id, UpdateOrderStatusRequest req, BakeryDbContext db) =>
{
    var o = await db.Orders.FirstOrDefaultAsync(x => x.Id == id);
    if (o is null) return Results.NotFound();
    var status = (req.Status ?? "").Trim().ToLowerInvariant();
    if (string.IsNullOrWhiteSpace(status)) return Results.BadRequest(new { error = "Status is required" });
    o.Status = status;
    await db.SaveChangesAsync();
    return Results.Ok(new { o.Id, o.Status });
});

app.Run();
