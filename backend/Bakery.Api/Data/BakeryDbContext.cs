using Bakery.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Bakery.Api.Data;

public class BakeryDbContext : DbContext
{
    public BakeryDbContext(DbContextOptions<BakeryDbContext> options) : base(options) {}

    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();
    public DbSet<AdminUser> AdminUsers => Set<AdminUser>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Category>().HasIndex(c => c.Slug).IsUnique();
        modelBuilder.Entity<Product>().HasIndex(p => p.Slug).IsUnique();
        modelBuilder.Entity<AdminUser>().HasIndex(u => u.Email).IsUnique();

        modelBuilder.Entity<Order>()
            .HasMany(o => o.Items)
            .WithOne(i => i.Order)
            .HasForeignKey(i => i.OrderId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<OrderItem>()
            .HasOne(i => i.Product)
            .WithMany()
            .HasForeignKey(i => i.ProductId)
            .OnDelete(DeleteBehavior.Restrict);

        // Seed categories
        var categories = new[]
        {
            new Category { Id = 1, Name = "Croissants", Slug = "croissants" },
            new Category { Id = 2, Name = "Cakes", Slug = "cakes" },
            new Category { Id = 3, Name = "Cookies", Slug = "cookies" },
            new Category { Id = 4, Name = "Breads", Slug = "breads" },
            new Category { Id = 5, Name = "Seasonal", Slug = "seasonal" }
        };
        modelBuilder.Entity<Category>().HasData(categories);

        // Seed products (image URLs are placeholders; swap with your own)
        var products = new[]
        {
            new Product { Id = 1, Name = "Butter Croissant", Slug = "butter-croissant", CategoryId = 1, Price = 3.50m, IsFeatured = true,
                ImageUrl = "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1200&q=80",
                Description = "Classic French butter croissant — flaky, golden, and baked fresh every morning." },

            new Product { Id = 2, Name = "Almond Croissant", Slug = "almond-croissant", CategoryId = 1, Price = 4.25m, IsFeatured = true,
                ImageUrl = "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80",
                Description = "Filled with almond cream, topped with toasted almonds and powdered sugar." },

            new Product { Id = 3, Name = "Chocolate Éclair", Slug = "chocolate-eclair", CategoryId = 2, Price = 5.25m, IsFeatured = true,
                ImageUrl = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
                Description = "Choux pastry with vanilla custard and silky chocolate glaze." },

            new Product { Id = 4, Name = "Vanilla Bean Cheesecake", Slug = "vanilla-cheesecake", CategoryId = 2, Price = 6.50m,
                ImageUrl = "https://images.unsplash.com/photo-1614707267537-2b3d4454ec1a?auto=format&fit=crop&w=1200&q=80",
                Description = "Rich cheesecake with real vanilla bean and a buttery biscuit crust." },

            new Product { Id = 5, Name = "Sea Salt Chocolate Chip Cookie", Slug = "sea-salt-choc-chip-cookie", CategoryId = 3, Price = 2.75m,
                ImageUrl = "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80",
                Description = "Chewy center, crisp edges, dark chocolate chunks, finished with flaky sea salt." },

            new Product { Id = 6, Name = "Sourdough Loaf", Slug = "sourdough-loaf", CategoryId = 4, Price = 7.00m, IsFeatured = true,
                ImageUrl = "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1200&q=80",
                Description = "Naturally leavened sourdough with a crackling crust and open crumb." },

            new Product { Id = 7, Name = "Cinnamon Brioche", Slug = "cinnamon-brioche", CategoryId = 4, Price = 6.25m,
                ImageUrl = "https://images.unsplash.com/photo-1617191519105-2f563c31fef1?auto=format&fit=crop&w=1200&q=80",
                Description = "Soft, buttery brioche with cinnamon sugar swirl — perfect for French toast." },

            new Product { Id = 8, Name = "Raspberry Tart", Slug = "raspberry-tart", CategoryId = 5, Price = 6.75m,
                ImageUrl = "https://images.unsplash.com/photo-1523297736436-356615162b6b?auto=format&fit=crop&w=1200&q=80",
                Description = "Seasonal tart with vanilla pastry cream and fresh raspberries." }
        };
        modelBuilder.Entity<Product>().HasData(products);

        base.OnModelCreating(modelBuilder);
    }
}
