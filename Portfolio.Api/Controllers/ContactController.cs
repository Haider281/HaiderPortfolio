
using Microsoft.AspNetCore.Mvc;
using Portfolio.Api.Data;
using Portfolio.Api.DTOs;
using Portfolio.Api.Models;
using Portfolio.Api.Services;

namespace Portfolio.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ContactController : ControllerBase
    {
        private readonly PortfolioDbContext _context;
        private readonly EmailService _emailService;
        private readonly ILogger<ContactController> _logger;

        public ContactController(
            PortfolioDbContext context,
            EmailService emailService,
            ILogger<ContactController> logger)
        {
            _context = context;
            _emailService = emailService;
            _logger = logger;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(new
            {
                message = "Portfolio API is working!",
                developer = "Haider Ali Qureshi"
            });
        }

        [HttpPost]
        public async Task<IActionResult> Post(
            [FromBody] ContactRequest request)
        {
            var contact = new ContactMessage
            {
                Name = request.Name,
                Email = request.Email,
                Subject = request.Subject,
                Message = request.Message,
                CreatedAt = DateTime.UtcNow
            };

            _context.ContactMessages.Add(contact);

            await _context.SaveChangesAsync();

            var emailSent = false;

            try
            {
                await _emailService.SendAsync(contact);
                emailSent = true;
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex,
                    "Failed to send contact notification email.");
            }

            return StatusCode(201, new
            {
                message = "Your enquiry has been submitted successfully!",
                id = contact.Id,
                emailNotification = emailSent ? "Sent" : "Not sent"
            });
        }
    }
}
