
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Portfolio.Api.Models;

namespace Portfolio.Api.Services
{
    public class EmailService
    {
        private readonly IConfiguration _configuration;
        private readonly HttpClient _httpClient;
        private readonly ILogger<EmailService> _logger;

        public EmailService(
            IConfiguration configuration,
            HttpClient httpClient,
            ILogger<EmailService> logger)
        {
            _configuration = configuration;
            _httpClient = httpClient;
            _logger = logger;
        }

        public async Task SendAsync(ContactMessage contact)
        {
            var apiKey = _configuration["RESEND_API_KEY"];
            var senderEmail = _configuration["EmailSettings:SenderEmail"];
            var receiverEmail = _configuration["EmailSettings:ReceiverEmail"];

            if (string.IsNullOrWhiteSpace(apiKey) ||
                string.IsNullOrWhiteSpace(senderEmail) ||
                string.IsNullOrWhiteSpace(receiverEmail))
            {
                throw new InvalidOperationException(
                    "Resend email settings are incomplete.");
            }

            var emailData = new
            {
                from = $"Haider's Portfolio <{senderEmail}>",
                to = new[] { receiverEmail },
                reply_to = contact.Email,
                subject = $"New Portfolio Enquiry: {contact.Subject}",
                text = $"""
                    You received a new portfolio enquiry.

                    Name: {contact.Name}
                    Email: {contact.Email}
                    Subject: {contact.Subject}

                    Message:
                    {contact.Message}

                    Received: {contact.CreatedAt:yyyy-MM-dd HH:mm} UTC
                    """
            };

            using var request = new HttpRequestMessage(
                HttpMethod.Post,
                "https://api.resend.com/emails");

            request.Headers.Authorization =
                new AuthenticationHeaderValue("Bearer", apiKey);

            request.Content = JsonContent.Create(emailData);

            using var response = await _httpClient.SendAsync(request);

            var responseBody =
                await response.Content.ReadAsStringAsync();

            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError(
                    "Resend API failed. Status: {StatusCode}, Response: {Response}",
                    (int)response.StatusCode,
                    responseBody);

                throw new InvalidOperationException(
                    $"Resend email failed with status {(int)response.StatusCode}.");
            }

            _logger.LogInformation(
                "Contact notification email accepted by Resend. Response: {Response}",
                responseBody);
        }
    }
}
