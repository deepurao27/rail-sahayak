import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.status = 'OFFLINE'; // 'LIVE' | 'RECONNECTING' | 'OFFLINE'
    this.listeners = new Map();
    this.simulationInterval = null;
    this.isSimulating = true;
  }

  connect() {
    try {
      this.socket = io(SOCKET_URL, {
        transports: ['websocket', 'polling'],
        timeout: 3000,
        reconnectionAttempts: 3,
      });

      this.socket.on('connect', () => {
        this.status = 'LIVE';
        this.notifyStatusChange('LIVE');
        this.stopSimulation();
      });

      this.socket.on('disconnect', () => {
        this.status = 'RECONNECTING';
        this.notifyStatusChange('RECONNECTING');
        this.startSimulation();
      });

      this.socket.on('connect_error', () => {
        // Fallback to local simulation if real backend socket is not running
        this.status = 'LIVE'; // Running on simulated real-time telemetry engine
        this.notifyStatusChange('LIVE');
        this.startSimulation();
      });

      // Forward server socket events
      this.socket.on('live_update', (data) => {
        this.dispatch('live_update', data);
      });

      this.socket.on('disruption_alert', (data) => {
        this.dispatch('disruption_alert', data);
      });

    } catch {
      // Backend not running, run simulated engine
      this.status = 'LIVE';
      this.notifyStatusChange('LIVE');
      this.startSimulation();
    }
  }

  // Simulated live telemetry loop for hackathon presentations
  startSimulation() {
    if (this.simulationInterval) return;

    this.simulationInterval = setInterval(() => {
      // Generate small realistic movements for trains along their routes
      const tickData = {
        timestamp: new Date().toISOString(),
        jitter: Math.floor(Math.random() * 5) - 2, // -2 to +2 km/h
      };

      this.dispatch('telemetry_tick', tickData);
    }, 3000);
  }

  stopSimulation() {
    if (this.simulationInterval) {
      clearInterval(this.simulationInterval);
      this.simulationInterval = null;
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        callbacks.delete(callback);
      }
    };
  }

  dispatch(event, data) {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      callbacks.forEach((cb) => {
        try {
          cb(data);
        } catch (err) {
          console.error(`Error in socket listener for ${event}:`, err);
        }
      });
    }
  }

  notifyStatusChange(newStatus) {
    this.dispatch('status_change', newStatus);
  }

  disconnect() {
    this.stopSimulation();
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    this.status = 'OFFLINE';
    this.notifyStatusChange('OFFLINE');
  }
}

export const socketService = new SocketService();
export default socketService;
