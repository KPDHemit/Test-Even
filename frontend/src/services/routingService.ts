import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  demand: number;
}

export interface Vehicle {
  id: number;
  capacity: number;
  start_location: number;
  end_location: number;
}

export interface Route {
  vehicle_id: number;
  locations: number[];
  distance: number;
  load: number;
}

export interface RoutingResponse {
  routes: Route[];
  total_distance: number;
  status: string;
}

export const routingService = {
  async optimizeRoutes(locations: Location[], vehicles: Vehicle[], distanceMatrix: number[][]) {
    try {
      const response = await api.post<RoutingResponse>('/optimize-routes', {
        locations,
        vehicles,
        distance_matrix: distanceMatrix,
      });
      return response.data;
    } catch (error) {
      console.error('Error optimizing routes:', error);
      throw error;
    }
  },

  async calculateDistanceMatrix(locations: Location[]) {
    try {
      const response = await api.post('/calculate-distance-matrix', locations);
      return response.data.distance_matrix;
    } catch (error) {
      console.error('Error calculating distance matrix:', error);
      throw error;
    }
  },
};
