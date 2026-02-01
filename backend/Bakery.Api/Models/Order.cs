namespace Bakery.Api.Models;

public class Order
{
    public int Id { get; set; }
    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;

    // new | paid | preparing | ready | completed | cancelled
    public string Status { get; set; } = "new";

    public string CustomerName { get; set; } = "";
    public string Email { get; set; } = "";
    public string Phone { get; set; } = "";

    public string PickupOption { get; set; } = "pickup"; // pickup | delivery
    public string? AddressLine1 { get; set; }
    public string? City { get; set; }
    public string? PostalCode { get; set; }

    public string Notes { get; set; } = "";

    public decimal Total { get; set; }

    public List<OrderItem> Items { get; set; } = new();
}
