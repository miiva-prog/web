using lab1.Data;
using lab1.Models;
using Microsoft.EntityFrameworkCore;

namespace lab1.Services
{
    public class ValeraService
    {
        private readonly AppDbContext _context;

        public ValeraService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<Valera>> GetAllAsync(int? hp = null)
        {
            var query = _context.Valeras.AsQueryable();
            if (hp.HasValue)
                query = query.Where(v => v.Health > hp.Value);

            return await query.ToListAsync();
        }

        public async Task<Valera?> GetByIdAsync(int id)
        {
            return await _context.Valeras.FindAsync(id);
        }

        public async Task<Valera> AddAsync(Valera valera)
        {
            _context.Valeras.Add(valera);
            await _context.SaveChangesAsync();
            return valera;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var valera = await _context.Valeras.FindAsync(id);
            if (valera == null) return false;

            _context.Valeras.Remove(valera);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<Valera>> GetAllAsync() => await _context.Valeras.ToListAsync();

        public async Task<List<Valera>> GetByOwnerAsync(int ownerId) =>
            await _context.Valeras.Where(v => v.OwnerId == ownerId).ToListAsync();


        public async Task<Valera?> PerformActionAsync(int id, string action)
        {
            var valera = await _context.Valeras.FindAsync(id);
            if (valera == null) return null;

            switch (action.ToLower())
            {
                case "work":
                    valera.GoToWork();
                    break;
                case "sleep":
                    valera.Sleep();
                    break;
                case "nature":
                    valera.EnjoyNature();
                    break;
                case "wine":
                    valera.DrinkWine();
                    break;
                case "bar":
                    valera.GoToBar();
                    break;
                case "marginals":
                    valera.DrinkWithMarginals();
                    break;
                case "sing":
                    valera.SingInMetro();
                    break;
                default:
                    return null;
            }

            await _context.SaveChangesAsync();
            return valera;
        }
    }
}