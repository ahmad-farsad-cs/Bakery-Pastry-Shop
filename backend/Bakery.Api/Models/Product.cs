namespace Bakery.Api.Models;

public class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Slug { get; set; } = "";
    public string Description { get; set; } = "";
    public decimal Price { get; set; }

    // Simple image URL (could be replaced by a CDN later)
    public string ImageUrl { get; set; } = "";

    public int CategoryId { get; set; }
    public Category? Category { get; set; }

    public bool IsFeatured { get; set; }
    public bool IsAvailable { get; set; } = true;
}
