namespace Bakery.Api.Models;

public class AdminUser
{
    public int Id { get; set; }

    public string Email { get; set; } = "";
    public string PasswordHash { get; set; } = "";

    public string Role { get; set; } = "Admin";

    public DateTime CreatedAtUtc { get; set; } = DateTime.UtcNow;
}
