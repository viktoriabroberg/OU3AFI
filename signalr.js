import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5163/chatHub")
  .withAutomaticReconnect()
  .build();

export default connection;