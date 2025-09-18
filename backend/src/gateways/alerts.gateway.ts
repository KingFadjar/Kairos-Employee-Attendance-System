import {
    WebSocketGateway,
    WebSocketServer,
    OnGatewayInit,
    OnGatewayConnection,
    OnGatewayDisconnect,
  } from '@nestjs/websockets';
  import { Server } from 'socket.io';
  
  @WebSocketGateway({
    cors: {
      origin: '*',
    },
  })
  export class AlertsGateway
    implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
  {
    @WebSocketServer() server: Server;
  
    afterInit(server: Server) {
      console.log('✅ WebSocket Gateway Initialized');
    }
  
    handleConnection(client: any) {
      console.log(`🔌 Client connected: ${client.id}`);
    }
  
    handleDisconnect(client: any) {
      console.log(`❌ Client disconnected: ${client.id}`);
    }
  
    sendProfileUpdated(userId: string) {
      this.server.emit('profile.updated', { userId, at: new Date() });
    }
  }
  