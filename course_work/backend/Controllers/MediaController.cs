using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Models;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MediaController : ControllerBase
{
    private readonly AppDbContext _db;
    public MediaController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<MediaItem>>> GetAll()
    {
        var items = await _db.MediaItems.OrderByDescending(m => m.Id).ToListAsync();

        return Ok(items);
    }

    [HttpGet("movies")]
    public async Task<ActionResult<IEnumerable<MediaItem>>> GetMovies()
    {
        var items = await _db.MediaItems.Where(m => m.Type == "movie").ToListAsync();

        return Ok(items);
    }

    [HttpGet("series")]
    public async Task<ActionResult<IEnumerable<MediaItem>>> GetSeries()
    {
        var items = await _db.MediaItems.Where(m => m.Type == "series").ToListAsync();

        return Ok(items);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<MediaItem>> GetOne(int id)
    {
        var item = await _db.MediaItems.FindAsync(id);

        if (item == null)
            return NotFound();

        return Ok(item);
    }

    [HttpPost]
    public async Task<IActionResult> Create(MediaItem dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        _db.MediaItems.Add(dto);

        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOne), new { id = dto.Id }, dto);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] MediaItem updated)
    {
        var item = await _db.MediaItems.FindAsync(id);

        if (item == null)
            return NotFound();

        item.Title = updated.Title;
        item.Genre = updated.Genre;
        item.Type = updated.Type;
        item.Image = updated.Image;
        item.Description = updated.Description;
        item.Age = updated.Age;
        item.Watched = updated.Watched;

        await _db.SaveChangesAsync();

        return Ok(item);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var existing = await _db.MediaItems.FindAsync(id);

        if (existing == null)
            return NotFound(new { message = "Item not found" });

        _db.MediaItems.Remove(existing);

        await _db.SaveChangesAsync();

        return Ok(new { id = id });
    }
}