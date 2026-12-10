
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;
using Portfolio.Api.Models;

namespace Portfolio.Api.Services
{
    public class EmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendAsync(ContactMessage contact)
        {
            var senderEmail = _configuration["EmailSettings:SenderEmail"];
            var receiverEmail = _configuration["EmailSettings:ReceiverEmail"];
            var password = _configuration["EmailSettings:Password"];
            var host = _configuration["EmailSettings:Host"];
            var port = _configuration.GetValue<int>("EmailSettings:Port");

            if (string.IsNullOrWhiteSpace(senderEmail) ||
                string.IsNullOrWhiteSpace(receiverEmail) ||
                string.IsNullOrWhiteSpace(password) ||
                string.IsNullOrWhiteSpace(host) ||
                port <= 0)
            {
                throw new InvalidOperationException(
                    "Email settings are incomplete or invalid.");
            }

            var email = new MimeMessage();

            email.From.Add(new MailboxAddress(
                "Haider's Portfolio", senderEmail));

            email.To.Add(MailboxAddress.Parse(receiverEmail));

            email.ReplyTo.Add(
                MailboxAddress.Parse(contact.Email));

            email.Subject = $"New Portfolio Enquiry: {contact.Subject}";

            email.Body = new TextPart("plain")
            {
                Text = $"""
                You received a new portfolio enquiry.

                Name: {contact.Name}
                Email: {contact.Email}
                Subject: {contact.Subject}

                Message:
                {contact.Message}

                Received: {contact.CreatedAt:yyyy-MM-dd HH:mm} UTC
                """
            };

            using var smtp = new SmtpClient();

            await smtp.ConnectAsync(
                host,
                port,
                SecureSocketOptions.StartTls);

            await smtp.AuthenticateAsync(senderEmail, password);

            // MailKit 5.x compatible
            await smtp.SendAsync(new MailKit.SendRequest(email));

            await smtp.DisconnectAsync(true);
        }
    }
}
