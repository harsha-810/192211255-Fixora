using Pharmacy.DTOs;

namespace Pharmacy.Services
{
    public interface IMedicineService
    {
        Task<List<MedicineResponseDto>> GetAllAsync();
        Task<List<MedicineResponseDto>> GetByCategoryAsync(int categoryId);
        Task<MedicineResponseDto> CreateAsync(CreateMedicineDto dto);
    }
}
