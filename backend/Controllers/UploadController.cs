using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Caching.Memory;
using SixLabors.ImageSharp;
using SixLabors.ImageSharp.Processing;

namespace MediaInventory_Vention.Controllers
{
    [ApiController]
    [Route("/api/[controller]")]
    public class UploadController : ControllerBase
    {

        private readonly MemoryCache _cache;

        public UploadController(MemoryCache cache)
        {
            _cache = cache;
        }

        [HttpPost]
        public async Task<IActionResult> Upload(IFormFile file)
        {
            if (file == null || file.Length == 0) return BadRequest("File is not provided");

            var allowedTypes = new[] { "image/jpeg", "image/png", "image/webp" };

            if (!allowedTypes.Contains(file.ContentType)) return BadRequest("File type must be JPEG or PNG or WEBP");

            var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "public", "uploads");
            Directory.CreateDirectory(uploadsFolder);
     
            var fileName = $"{Guid.NewGuid()}.webp";
            var filePath = Path.Combine(uploadsFolder, fileName);


            using (var image = await Image.LoadAsync(file.OpenReadStream()))
            {
                image.Mutate(x => x.Resize(350, 200));
                await image.SaveAsWebpAsync(filePath);
            }

            _cache.Clear();

            return Ok(new
            {
                imagePath = $"/uploads/{fileName}"
            });
        }

    }
}
