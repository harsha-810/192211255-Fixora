using Pharmacy.DTOs;

namespace Pharmacy.Services
{
    public interface ICategoryService
    {
            Task<List<CategoryResponseDto>> GetAllAsync();
            Task<CategoryResponseDto> CreateAsync(CreateCategoryDto dto);
    }
}
