namespace Bakery.Api.Contracts;

public record CheckoutRequest(
    string CustomerName,
    string Email,
    string Phone,
    string PickupOption,
    string? AddressLine1,
    string? City,
    string? PostalCode,
    string Notes,
    List<CheckoutItem> Items
);

public record CheckoutItem(int ProductId, int Quantity);
