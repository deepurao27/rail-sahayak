import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { trainApi, stationApi, alertApi, disruptionApi } from '../services/api';
import socketService from '../services/socketService';

const TrainContext = createContext(null);

export const TrainProvider = ({ children }) => {
  const [trains, setTrains] = useState([]);
  const [stations, setStations] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [disruptions, setDisruptions] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('LIVE');
  const [isDemoMode, setIsDemoMode] = useState(true); // Default to true for impressive hackathon review
  const [isDisruptionModalOpen, setIsDisruptionModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Fetch initial data
  const fetchData = useCallback(async () => {
    try {
      const [trainsData, stationsData, alertsData, disruptionsData] = await Promise.all([
        trainApi.getTrains(),
        stationApi.getStations(),
        alertApi.getAlerts(),
        disruptionApi.getDisruptions(),
      ]);

      setTrains(trainsData);
      setStations(stationsData);
      setAlerts(alertsData);
      setDisruptions(disruptionsData);
      
      // Select first train by default if none selected
      if (!selectedTrain && trainsData.length > 0) {
        setSelectedTrain(trainsData[0]);
      }
    } catch (err) {
      console.error('Failed to load railway data:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedTrain]);

  useEffect(() => {
    fetchData();

    // Connect socket and listen for telemetry ticks
    socketService.connect();

    const unsubStatus = socketService.on('status_change', (status) => {
      setConnectionStatus(status);
    });

    const unsubTick = socketService.on('telemetry_tick', () => {
      setLastUpdated(new Date());
      // Slightly animate positions of trains to show movement along track
      setTrains((prevTrains) =>
        prevTrains.map((train) => {
          const latJitter = (Math.random() - 0.5) * 0.004;
          const lngJitter = (Math.random() - 0.5) * 0.004;
          const speedJitter = Math.floor(Math.random() * 5) - 2;

          return {
            ...train,
            speed: Math.max(35, Math.min(train.maxSpeed, train.speed + speedJitter)),
            currentPosition: {
              lat: +(train.currentPosition.lat + latJitter).toFixed(4),
              lng: +(train.currentPosition.lng + lngJitter).toFixed(4),
            },
          };
        })
      );
    });

    return () => {
      unsubStatus();
      unsubTick();
      socketService.disconnect();
    };
  }, [fetchData]);

  // Keep selectedTrain in sync with trains state updates
  useEffect(() => {
    if (selectedTrain) {
      const updated = trains.find((t) => t.id === selectedTrain.id);
      if (updated) {
        setSelectedTrain(updated);
      }
    }
  }, [trains]);

  // Inject Disruption Handler
  const injectDisruption = async (payload) => {
    try {
      const result = await disruptionApi.injectDisruption(payload);
      // Refresh local trains and alerts
      const updatedTrains = await trainApi.getTrains();
      const updatedAlerts = await alertApi.getAlerts();
      const updatedDisruptions = await disruptionApi.getDisruptions();

      setTrains(updatedTrains);
      setAlerts(updatedAlerts);
      setDisruptions(updatedDisruptions);

      if (selectedTrain) {
        const found = updatedTrains.find((t) => t.id === selectedTrain.id);
        if (found) setSelectedTrain(found);
      }

      return result;
    } catch (err) {
      console.error('Failed to inject disruption:', err);
      throw err;
    }
  };

  const clearDisruptions = async () => {
    await disruptionApi.clearDisruptions();
    await fetchData();
  };

  const acknowledgeAlert = async (alertId) => {
    await alertApi.acknowledgeAlert(alertId);
    setAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, acknowledged: true } : a))
    );
  };

  const toggleDemoMode = () => {
    setIsDemoMode((prev) => !prev);
  };

  const value = {
    trains,
    stations,
    alerts,
    disruptions,
    selectedTrain,
    setSelectedTrain,
    connectionStatus,
    isDemoMode,
    toggleDemoMode,
    isDisruptionModalOpen,
    setIsDisruptionModalOpen,
    injectDisruption,
    clearDisruptions,
    acknowledgeAlert,
    loading,
    lastUpdated,
    refreshData: fetchData,
  };

  return <TrainContext.Provider value={value}>{children}</TrainContext.Provider>;
};

export const useTrains = () => {
  const context = useContext(TrainContext);
  if (!context) {
    throw new Error('useTrains must be used within a TrainProvider');
  }
  return context;
};
