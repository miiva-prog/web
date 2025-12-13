using lab1.Models;
using lab1.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace lab1.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ValeraController : ControllerBase
    {
        private readonly ValeraService _service;

        public ValeraController(ValeraService service)
        {
            _service = service;
        }

        [HttpGet]
        [Authorize(Roles = "Admin")]
        public async Task<ActionResult<List<Valera>>> GetAll()
        {
            return await _service.GetAllAsync();
        }

        [HttpGet("my")]
        public async Task<ActionResult<List<Valera>>> GetMy()
        {
            var userId = GetUserIdOrFail();
            if (userId == null) return Unauthorized();

            return await _service.GetByOwnerAsync(userId.Value);
        }

        [HttpPost]
        public async Task<ActionResult<Valera>> Create(Valera valera)
        {
            var userId = GetUserIdOrFail();
            if (userId == null) return Unauthorized();

            valera.OwnerId = userId.Value;
            var created = await _service.AddAsync(valera);
            return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Valera>> GetById(int id)
        {
            var val = await _service.GetByIdAsync(id);
            if (val == null) return NotFound();

            var userId = GetUserIdOrFail();
            if (userId == null) return Unauthorized();

            if (!User.IsInRole("Admin") && val.OwnerId != userId)
                return Forbid();

            return val;
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var val = await _service.GetByIdAsync(id);
            if (val == null) return NotFound();

            var userId = GetUserIdOrFail();
            if (userId == null) return Unauthorized();

            if (!User.IsInRole("Admin") && val.OwnerId != userId)
                return Forbid();

            var success = await _service.DeleteAsync(id);
            if (!success) return NotFound();

            return NoContent();
        }

        [HttpPost("{id}/{actionName}")]
        public async Task<ActionResult<Valera>> DoAction(int id, string actionName)
        {
            var val = await _service.GetByIdAsync(id);
            if (val == null) return NotFound();

            var userId = GetUserIdOrFail();
            if (userId == null) return Unauthorized();

            if (!User.IsInRole("Admin") && val.OwnerId != userId)
                return Forbid();

            var updated = await _service.PerformActionAsync(id, actionName);
            return Ok(updated);
        }

        private int? GetUserIdOrFail()
        {
            var claim = User.FindFirst(ClaimTypes.NameIdentifier);
            if (claim == null) return null;

            if (int.TryParse(claim.Value, out int userId))
                return userId;

            return null;
        }
    }
}