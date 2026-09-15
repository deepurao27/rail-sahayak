import axios from 'axios';
import { 
  INITIAL_TRAINS, 
  MAJOR_STATIONS, 
  INITIAL_ALERTS, 
  ML_FEATURE_IMPORTANCE, 
  ON_TIME_TRENDS, 
  DELAY_BY_ROUTE, 
  DELAY_DISTRIBUTION 
} from '../data/mockTrains';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for JWT
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('rail_sahayak_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Local in-memory state for fallback / demo simulation
let mockTrainsState = [...INITIAL_TRAINS];
let mockAlertsState = [...INITIAL_ALERTS];
let mockDisruptionsState = [];

// Helper to simulate slight network latency for realistic feel
const wait = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

export const authApi = {
  login: async (credentials) => {
    try {
      const response = await apiClient.post('/auth/login', credentials);
      return response.data;
    } catch {
      await wait(300);
      // Demo authentication accounts
      const { email, role = 'operator' } = credentials;
      let assignedRole = role;
      let name = "Rail Sahayak Operator";
      
      if (email.includes('admin')) {
        assignedRole = 'admin';
        name = "Chief Controller (Admin)";
      } else if (email.includes('passenger') || role === 'passenger') {
        assignedRole = 'passenger';
        name = "Passenger Traveler";
      } else {
        assignedRole = 'operator';
        name = "Divisional Railway Controller";
      }

      const mockUser = {
        id: 'usr-' + Math.random().toString(36).substring(2, 9),
        name,
        email: email || 'controller@railsahayak.gov.in',
        role: assignedRole,
        phone: '+91 98765 43210',
        stationAssigned: 'NDLS - New Delhi Command',
        zone: 'Northern Railway',
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      };

      const mockToken = 'mock-jwt-token-' + btoa(JSON.stringify(mockUser));
      return { user: mockUser, token: mockToken, success: true };
    }
  },

  register: async (userData) => {
    try {
      const response = await apiClient.post('/auth/register', userData);
      return response.data;
    } catch {
      await wait(400);
      const mockUser = {
        id: 'usr-' + Math.random().toString(36).substring(2, 9),
        name: userData.fullName || "Railway User",
        email: userData.email,
        phone: userData.phone || '+91 90000 00000',
        role: userData.role || 'passenger',
        avatar: null,
      };
      const mockToken = 'mock-jwt-token-' + btoa(JSON.stringify(mockUser));
      return { user: mockUser, token: mockToken, success: true };
    }
  },

  getCurrentUser: async () => {
    try {
      const response = await apiClient.get('/auth/me');
      return response.data;
    } catch {
      const savedUser = localStorage.getItem('rail_sahayak_user');
      if (savedUser) {
        return JSON.parse(savedUser);
      }
      return null;
    }
  }
};

export const trainApi = {
  getTrains: async (filters = {}) => {
    try {
      const response = await apiClient.get('/trains', { params: filters });
      return response.data;
    } catch {
      await wait(150);
      let list = [...mockTrainsState];
      if (filters.status && filters.status !== 'ALL') {
        list = list.filter(t => t.status === filters.status);
      }
      if (filters.search) {
        const q = filters.search.toLowerCase();
        list = list.filter(t => 
          t.number.toLowerCase().includes(q) || 
          t.name.toLowerCase().includes(q) ||
          t.source.name.toLowerCase().includes(q) ||
          t.destination.name.toLowerCase().includes(q)
        );
      }
      return list;
    }
  },

  getTrainById: async (id) => {
    try {
      const response = await apiClient.get(`/trains/${id}`);
      return response.data;
    } catch {
      await wait(150);
      const train = mockTrainsState.find(t => t.id === id || t.number === id);
      return train || mockTrainsState[0];
    }
  },

  getLiveTrainTelemetry: async (id) => {
    try {
      const response = await apiClient.get(`/trains/${id}/live`);
      return response.data;
    } catch {
      const train = mockTrainsState.find(t => t.id === id || t.number === id) || mockTrainsState[0];
      return {
        id: train.id,
        currentPosition: train.currentPosition,
        speed: train.speed,
        currentDelay: train.currentDelay,
        status: train.status,
        bearing: train.bearing,
        eta: train.eta,
        confidence: train.confidence,
        timestamp: new Date().toISOString()
      };
    }
  },

  getTrainETA: async (id) => {
    try {
      const response = await apiClient.get(`/trains/${id}/eta`);
      return response.data;
    } catch {
      const train = mockTrainsState.find(t => t.id === id || t.number === id) || mockTrainsState[0];
      return {
        trainId: train.id,
        scheduledArrival: train.scheduledArrival,
        predictedArrival: train.predictedArrival,
        currentDelay: train.currentDelay,
        confidence: train.confidence,
        stationsTimeline: train.stationsTimeline,
        mlInsights: train.mlInsights
      };
    }
  }
};

export const stationApi = {
  getStations: async () => {
    try {
      const response = await apiClient.get('/stations');
      return response.data;
    } catch {
      await wait(150);
      return MAJOR_STATIONS;
    }
  },

  getStationById: async (code) => {
    try {
      const response = await apiClient.get(`/stations/${code}`);
      return response.data;
    } catch {
      await wait(100);
      return MAJOR_STATIONS.find(s => s.code === code) || MAJOR_STATIONS[0];
    }
  },

  getIncomingTrains: async (code) => {
    try {
      const response = await apiClient.get(`/stations/${code}/incoming`);
      return response.data;
    } catch {
      await wait(150);
      // Return trains whose destination or timeline includes this station
      return mockTrainsState.filter(t => 
        t.destination.code === code || 
        t.stationsTimeline.some(s => s.code === code)
      );
    }
  }
};

export const alertApi = {
  getAlerts: async () => {
    try {
      const response = await apiClient.get('/alerts');
      return response.data;
    } catch {
      await wait(100);
      return mockAlertsState;
    }
  },

  acknowledgeAlert: async (alertId) => {
    try {
      const response = await apiClient.post(`/alerts/${alertId}/acknowledge`);
      return response.data;
    } catch {
      mockAlertsState = mockAlertsState.map(a => a.id === alertId ? { ...a, acknowledged: true } : a);
      return { success: true, alertId };
    }
  }
};

export const disruptionApi = {
  getDisruptions: async () => {
    try {
      const response = await apiClient.get('/disruptions');
      return response.data;
    } catch {
      return mockDisruptionsState;
    }
  },

  // LIVE HACKATHON DEMO: Injects a disruption and recalculates downstream train ETAs dynamically
  injectDisruption: async (disruptionPayload) => {
    try {
      const response = await apiClient.post('/disruptions', disruptionPayload);
      return response.data;
    } catch {
      await wait(400);
      const newDisruption = {
        id: 'dis-' + Date.now(),
        ...disruptionPayload,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      mockDisruptionsState.unshift(newDisruption);

      // Recalculate affected train ETAs
      const affectedTrainId = disruptionPayload.trainId;
      const durationMin = parseInt(disruptionPayload.duration || 30, 10);
      
      mockTrainsState = mockTrainsState.map(t => {
        if (!affectedTrainId || t.id === affectedTrainId || affectedTrainId === 'ALL') {
          const addedDelay = durationMin;
          const newDelay = t.currentDelay + addedDelay;
          const newStatus = newDelay > 30 ? "MAJOR_DELAY" : (newDelay > 5 ? "MINOR_DELAY" : "ON_TIME");
          
          // Recompute timeline diffs
          const updatedTimeline = t.stationsTimeline.map((st, idx) => {
            if (st.status === 'UPCOMING' || st.status === 'NEXT' || st.status === 'DESTINATION') {
              return {
                ...st,
                diff: st.diff + addedDelay,
                predicted: formatAdjustedTime(st.predicted, addedDelay),
                confidence: Math.max(72, st.confidence - 8)
              };
            }
            return st;
          });

          // Explainable ML insights updated
          const updatedFactors = [
            { 
              name: `Active Disruption: ${disruptionPayload.type}`, 
              impact: `+${addedDelay} min`, 
              weight: 0.55, 
              description: `Severity: ${disruptionPayload.severity} at ${disruptionPayload.location || t.currentStation.name}` 
            },
            ...t.mlInsights.factors.slice(0, 3)
          ];

          return {
            ...t,
            currentDelay: newDelay,
            status: newStatus,
            speed: Math.max(30, t.speed - 35),
            predictedArrival: formatAdjustedTime(t.predictedArrival, addedDelay),
            eta: formatAdjustedTime(t.eta, addedDelay),
            confidence: Math.max(74, t.confidence - 10),
            disruption: newDisruption,
            delayReason: `${disruptionPayload.type} simulated at ${disruptionPayload.location || t.currentStation.name} (${addedDelay}m)`,
            stationsTimeline: updatedTimeline,
            mlInsights: {
              ...t.mlInsights,
              factors: updatedFactors,
              netPredictedDelay: newDelay,
              aiConfidenceScore: Math.max(72, t.confidence - 10)
            }
          };
        }
        return t;
      });

      // Add corresponding alert
      const newAlert = {
        id: 'alt-' + Date.now(),
        category: disruptionPayload.severity === 'HIGH' ? 'CRITICAL' : 'WARNING',
        trainId: affectedTrainId || mockTrainsState[0].id,
        trainNumber: mockTrainsState.find(t => t.id === affectedTrainId)?.number || "NETWORK",
        trainName: mockTrainsState.find(t => t.id === affectedTrainId)?.name || "Corridor Disruption",
        location: disruptionPayload.location || "Section Block",
        title: `${disruptionPayload.type} Injected`,
        problem: `${disruptionPayload.type} active for ${durationMin} min duration. Downstream cascade propagated.`,
        impact: `Downstream stations delayed by +${durationMin} mins. Recalculated by ML model.`,
        timestamp: "Just now",
        acknowledged: false,
        severity: disruptionPayload.severity || "HIGH"
      };
      mockAlertsState.unshift(newAlert);

      return { success: true, disruption: newDisruption, affectedCount: affectedTrainId ? 1 : mockTrainsState.length };
    }
  },

  clearDisruptions: async () => {
    mockDisruptionsState = [];
    mockTrainsState = [...INITIAL_TRAINS];
    return { success: true };
  }
};

export const analyticsApi = {
  getOverview: async () => {
    try {
      const response = await apiClient.get('/analytics/overview');
      return response.data;
    } catch {
      await wait(100);
      const totalTrains = mockTrainsState.length;
      const onTime = mockTrainsState.filter(t => t.status === 'ON_TIME').length;
      const delayed = mockTrainsState.filter(t => t.status !== 'ON_TIME').length;
      const avgDelay = Math.round(mockTrainsState.reduce((acc, t) => acc + t.currentDelay, 0) / (totalTrains || 1));
      
      return {
        totalTrains,
        onTimeCount: onTime,
        onTimePercentage: Math.round((onTime / totalTrains) * 100),
        delayedCount: delayed,
        delayedPercentage: Math.round((delayed / totalTrains) * 100),
        avgDelayMinutes: avgDelay,
        activeDisruptions: mockDisruptionsState.length,
        networkPunctualityScore: 88,
        predictionAccuracyScore: 94.8
      };
    }
  },

  getTrends: async () => {
    return {
      onTimeTrends: ON_TIME_TRENDS,
      delayByRoute: DELAY_BY_ROUTE,
      delayDistribution: DELAY_DISTRIBUTION,
      featureImportance: ML_FEATURE_IMPORTANCE
    };
  }
};

// Utility function to advance a HH:MM AM/PM string by X minutes
function formatAdjustedTime(timeStr, addMinutes) {
  if (!timeStr) return timeStr;
  try {
    const parts = timeStr.trim().split(' ');
    const [hoursStr, minsStr] = parts[0].split(':');
    let hours = parseInt(hoursStr, 10);
    let mins = parseInt(minsStr, 10);
    const meridian = parts[1] || '';

    if (meridian.toUpperCase() === 'PM' && hours < 12) hours += 12;
    if (meridian.toUpperCase() === 'AM' && hours === 12) hours = 0;

    let totalMins = hours * 60 + mins + addMinutes;
    if (totalMins >= 24 * 60) totalMins %= (24 * 60);

    let newHours = Math.floor(totalMins / 60);
    let newMins = totalMins % 60;
    let newMeridian = '';

    if (meridian) {
      newMeridian = newHours >= 12 ? ' PM' : ' AM';
      newHours = newHours % 12 || 12;
    }

    return `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}${newMeridian}`;
  } catch {
    return timeStr;
  }
}
