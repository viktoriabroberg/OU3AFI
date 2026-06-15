using ChatApi.Hubs;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSignalR();

builder.Services.AddCors(options =>
{
    
    options.AddPolicy("CorsPolicy", policy =>
    {
        policy
            .WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

var app = builder.Build();



app.UseHttpsRedirection();

app.UseCors("CorsPolicy");

app.MapControllers();

// SignalR Hub
app.MapHub<ChatHub>("/chatHub");

app.Run();