using MediaInventory_Vention.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;

namespace MediaInventory_Vention
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Services.AddControllers();
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            builder.Services.AddSingleton<MemoryCache>(new MemoryCache(new MemoryCacheOptions()));

            builder.Services.AddDbContext<AppDbContext>(options =>
                options.UseSqlite("Data Source=media.db"));

            builder.Services.AddCors(options =>
            {
               options.AddDefaultPolicy(policy =>
               {
                   policy.WithOrigins("http://localhost:5173")
                            .AllowAnyHeader()
                            .AllowAnyMethod();
               });
            });

            var app = builder.Build();

            app.UseCors();
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseStaticFiles(new StaticFileOptions
            {
                FileProvider = new Microsoft.Extensions.FileProviders.PhysicalFileProvider(
                    Path.Combine(Directory.GetCurrentDirectory(), "public", "uploads")),
                RequestPath = "/uploads"
            });
            app.UseAuthorization();

            app.MapControllers();

            app.Run();
        }
    }
}