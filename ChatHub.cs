using Microsoft.AspNetCore.SignalR;

namespace ChatApi.Hubs
{
    public class ChatHub : Hub
    {
        // Skicka meddelande 
        public async Task SendMessage(string role, string user, string message)
        {
            if (string.IsNullOrWhiteSpace(message)) return;
            await Clients.All.SendAsync("ReceiveMessage", role, user, message);
        }
        public async Task SendAnnouncement(string announcement)
        {
            await Clients.All.SendAsync("ReceiveAnnouncement",announcement);
        }
        
    }
}