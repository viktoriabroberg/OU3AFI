using Microsoft.AspNetCore.SignalR;

namespace ChatApi.Hubs
{
    public class ChatHub : Hub
    {
        // För att skicka medeladne
        public async Task SendMessage(string role, string user, string message)
        {
            if (string.IsNullOrWhiteSpace(message)) return;
            await Clients.All.SendAsync("ReceiveMessage", role, user, message);
        }
        // För att skicka announcments
        public async Task SendAnnouncement(string announcement)
        {
            await Clients.All.SendAsync("ReceiveAnnouncement",announcement);
        }
        
    }
}
