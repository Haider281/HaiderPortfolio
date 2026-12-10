
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Data;
using Microsoft.AspNetCore.Authorization;

namespace Portfolio.Api.Controllers
{
    [Authorize(Roles = "Admin")]
    [Route("api/[controller]")]
    [ApiController]
    public class EnquiriesController : ControllerBase
    {
        private readonly PortfolioDbContext _context;

        public EnquiriesController(PortfolioDbContext context)
        {
            _context = context;
        }

        // GET: api/Enquiries
        [HttpGet]
        public async Task<IActionResult> GetEnquiries()
        {
            var enquiries = await _context.ContactMessages
                .OrderByDescending(x => x.CreatedAt)
                .ToListAsync();

            return Ok(enquiries);
        }

        // GET: api/Enquiries/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetEnquiry(int id)
        {
            var enquiry = await _context.ContactMessages
                .FirstOrDefaultAsync(x => x.Id == id);

            if (enquiry == null)
            {
                return NotFound(new
                {
                    message = "Enquiry not found."
                });
            }

            return Ok(enquiry);
        }
    }
}
