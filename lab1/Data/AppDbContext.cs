using Microsoft.EntityFrameworkCore;
using lab1.Models;

namespace lab1.Data
{
    public class AppDbContext : DbContext
    {
        public DbSet<Valera> Valeras { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }
    }
}