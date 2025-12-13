using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<MediaItem> MediaItems { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<MediaItem>(b =>
        {
            b.HasKey(x => x.Id);
            b.Property(x => x.Title).IsRequired().HasMaxLength(250);
            b.Property(x => x.Genre).HasMaxLength(100);
            b.Property(x => x.Image).HasMaxLength(2000);
            b.Property(x => x.Description).HasMaxLength(4000);
            b.Property(x => x.Type).HasMaxLength(50).HasDefaultValue("movie");
            b.Property(x => x.Age).HasDefaultValue(0);
            b.Property(x => x.Watched).HasDefaultValue(false);
        });
    }
}