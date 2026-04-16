import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  
  connect(url: string): Socket {
    if (this.socket) {
      this.socket.disconnect();
    }
    
    this.socket = io(url, {
      transports: ['websocket'],
      autoConnect: true,
    });
    
    return this.socket;
  }
  
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
  
  getSocket(): Socket | null {
    return this.socket;
  }
}

export const socketService = new SocketService();
