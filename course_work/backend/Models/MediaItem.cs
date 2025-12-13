namespace backend.Models;

public class MediaItem
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public string Genre { get; set; } = "";
    public string Type { get; set; } = "movie";
    public string Image { get; set; } = "";
    public string Description { get; set; } = "";
    public int? Age { get; set; } = null;
    public bool Watched { get; set; } = false;
}