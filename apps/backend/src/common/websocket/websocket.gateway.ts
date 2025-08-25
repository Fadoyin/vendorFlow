import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  vendorId?: string;
  userRole?: string;
}

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
  namespace: '/',
})
export class WebsocketGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(WebsocketGateway.name);
  private connectedClients = new Map<string, AuthenticatedSocket>();

  constructor(private readonly jwtService: JwtService) {}

  afterInit(_server: Server) {
    this.logger.log('WebSocket Gateway initialized');
  }

  async handleConnection(client: AuthenticatedSocket) {
    try {
      // Extract token from handshake auth
      const token =
        client.handshake.auth.token ||
        client.handshake.headers.authorization?.replace('Bearer ', '');

      if (token) {
        const payload = this.jwtService.verify(token);
        client.userId = payload.sub;
        client.userRole = payload.role;
        client.vendorId = payload.vendorId;

        // Join user-specific room
        client.join(`user:${client.userId}`);

        // Join role-based room
        client.join(`role:${client.userRole}`);

        // Join vendor-specific room if applicable
        if (client.vendorId) {
          client.join(`vendor:${client.vendorId}`);
        }

        this.connectedClients.set(client.userId, client);
        this.logger.log(
          `Client connected: ${client.userId} (${client.userRole})`,
        );
      } else {
        this.logger.warn('Client connected without authentication');
        client.disconnect();
      }
    } catch (error) {
      this.logger.error(
        'Authentication failed for WebSocket connection:',
        error.message,
      );
      client.disconnect();
    }
  }

  handleDisconnect(client: AuthenticatedSocket) {
    if (client.userId) {
      this.connectedClients.delete(client.userId);
      this.logger.log(`Client disconnected: ${client.userId}`);
    }
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(client: AuthenticatedSocket, room: string) {
    client.join(room);
    this.logger.log(`Client ${client.userId} joined room: ${room}`);
    return { event: 'joinedRoom', room };
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(client: AuthenticatedSocket, room: string) {
    client.leave(room);
    this.logger.log(`Client ${client.userId} left room: ${room}`);
    return { event: 'leftRoom', room };
  }

  @SubscribeMessage('ping')
  handlePing(client: AuthenticatedSocket) {
    return { event: 'pong', timestamp: Date.now() };
  }

  // Method to send notifications to specific users
  sendNotificationToUser(userId: string, notification: any) {
    this.server.to(`user:${userId}`).emit('notification', notification);
  }

  // Method to send notifications to all users with a specific role
  sendNotificationToRole(role: string, notification: any) {
    this.server.to(`role:${role}`).emit('notification', notification);
  }

  // Method to send notifications to all users in a vendor
  sendNotificationToVendor(vendorId: string, notification: any) {
    this.server.to(`vendor:${vendorId}`).emit('notification', notification);
  }

  // Method to broadcast to all connected clients
  broadcastToAll(event: string, data: any) {
    this.server.emit(event, data);
  }

  // Method to send order updates
  sendOrderUpdate(orderId: string, update: any) {
    this.server.emit('orderUpdate', { orderId, update, timestamp: Date.now() });
  }

  // Method to send payment updates
  sendPaymentUpdate(paymentId: string, update: any) {
    this.server.emit('paymentUpdate', {
      paymentId,
      update,
      timestamp: Date.now(),
    });
  }

  // Method to send forecast updates
  sendForecastUpdate(forecastId: string, update: any) {
    this.server.emit('forecastUpdate', {
      forecastId,
      update,
      timestamp: Date.now(),
    });
  }

  // Method to send supplier updates
  sendSupplierUpdate(supplierId: string, update: any) {
    this.server.emit('supplierUpdate', {
      supplierId,
      update,
      timestamp: Date.now(),
    });
  }

  // Method to send system alerts
  sendSystemAlert(alert: any) {
    this.server.emit('systemAlert', { ...alert, timestamp: Date.now() });
  }

  // Method to get connected clients count
  getConnectedClientsCount(): number {
    return this.connectedClients.size;
  }

  // Method to get connected clients info
  getConnectedClientsInfo(): Array<{
    userId: string;
    role: string;
    vendorId?: string;
  }> {
    return Array.from(this.connectedClients.values()).map((client) => ({
      userId: client.userId,
      role: client.userRole,
      vendorId: client.vendorId,
    }));
  }
}
