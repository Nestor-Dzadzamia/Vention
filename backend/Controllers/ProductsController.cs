using MediaInventory_Vention.Data;
using MediaInventory_Vention.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;

namespace MediaInventory_Vention.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _db;

        private readonly MemoryCache _cache;

        private const string CacheKey = "products";

        public ProductsController(AppDbContext db, MemoryCache cache)
        {
            _db = db;
            _cache = cache;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] int page = 1, [FromQuery] int limit = 10, [FromQuery] string? search = null)
        {
            var query = _db.Products.AsQueryable();

            if (!string.IsNullOrEmpty(search)) query = query.Where(p => EF.Functions.Like(p.Title, $"%{search}%"));

            var totalItems = await query.CountAsync();
            var totalPages = (int)Math.Ceiling(totalItems / (double)limit);


            var cacheKey = $"{CacheKey}_{page}_{limit}_{search}";

            if (!_cache.TryGetValue(cacheKey, out List<Product>? products))
            {
                products = await query
                  .Skip((page - 1) * limit) 
                  .Take(limit) 
                  .ToListAsync();

                _cache.Set(cacheKey, products, TimeSpan.FromMinutes(5));
            }

            return Ok(new
            {
                data = products,
                totalItems,
                totalPages,
                currentPage = page
            });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] Product product)
        {
            product.CreatedAt = DateTime.UtcNow;
            _db.Products.Add(product);
            await _db.SaveChangesAsync();

            _cache.Clear(); // Swapped from IMemoryCache to MemoryCache, since couldnt find anything to clear cache

            return Ok(product);
        }
    }
}
