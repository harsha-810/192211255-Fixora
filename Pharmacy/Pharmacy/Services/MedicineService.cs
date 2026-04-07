using Pharmacy.DTOs;
using Pharmacy.Models;
using Pharmacy.Data;
using Microsoft.EntityFrameworkCore;

namespace Pharmacy.Services
{
    public class MedicineService : IMedicineService
    {
        private readonly AppDbContext _context;

        public MedicineService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<MedicineResponseDto>> GetAllAsync()
        {
            return await _context.Medicines
                .Include(m => m.Category)
                .Select(m => new MedicineResponseDto
                {
                    Id = m.Id,
                    Name = m.Name,
                    Price = m.Price,
                    Stock = m.Stock,
                    CategoryId = m.CategoryId,
                    CategoryName = m.Category.Name
                }).ToListAsync();
        }

        public async Task<List<MedicineResponseDto>> GetByCategoryAsync(int categoryId)
        {
            return await _context.Medicines
                .Where(m => m.CategoryId == categoryId)
                .Include(m => m.Category)
                .Select(m => new MedicineResponseDto
                {
                    Id = m.Id,
                    Name = m.Name,
                    Price = m.Price,
                    Stock = m.Stock,
                    CategoryId = m.CategoryId,
                    CategoryName = m.Category.Name
                }).ToListAsync();
        }

        public async Task<MedicineResponseDto> CreateAsync(CreateMedicineDto dto)
        {
            var medicine = new Medicine
            {
                Name = dto.Name,
                Price = dto.Price,
                Stock = dto.Stock,
                CategoryId = dto.CategoryId
            };

            _context.Medicines.Add(medicine);
            await _context.SaveChangesAsync();

            return new MedicineResponseDto
            {
                Id = medicine.Id,
                Name = medicine.Name,
                Price = medicine.Price,
                Stock = medicine.Stock,
                CategoryId = medicine.CategoryId,
                CategoryName = (await _context.Categories.FindAsync(dto.CategoryId))?.Name
            };
        }
    }
}
