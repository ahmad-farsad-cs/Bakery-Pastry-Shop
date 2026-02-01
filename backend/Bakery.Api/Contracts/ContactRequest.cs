namespace Bakery.Api.Contracts;

public record ContactRequest(
    string Name,
    string Email,
    string Message
);
