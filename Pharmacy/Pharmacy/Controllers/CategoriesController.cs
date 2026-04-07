using Microsoft.AspNetCore.Mvc;
using Pharmacy.DTOs;
using Pharmacy.Services;

namespace Pharmacy.Controllers
{
    [ApiController]
    [Route("api/categories")]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryService _service;

        public CategoriesController(ICategoryService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateCategoryDto dto)
        {
            return Ok(await _service.CreateAsync(dto));
        }
    }
}
