using MediaInventory_Vention.Models;
using Microsoft.EntityFrameworkCore;

namespace MediaInventory_Vention.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        
        public DbSet<Product> Products { get; set; }
    }
}
