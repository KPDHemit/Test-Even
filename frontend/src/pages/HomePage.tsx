import React, { useState } from 'react';
import { LocationList } from '../components/LocationList';
import { VehicleList } from '../components/VehicleList';
import { RouteResults } from '../components/RouteResults';
import { routingService, Location, Vehicle, RoutingResponse } from '../services/routingService';
import { Zap, Loader } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([
    { id: 1, name: 'Depot', latitude: 59.9139, longitude: 10.7522, demand: 0 },
    { id: 2, name: 'Kunde A', latitude: 59.9311, longitude: 10.7557, demand: 20 },
    { id: 3, name: 'Kunde B', latitude: 59.9035, longitude: 10.7743, demand: 15 },
  ]);

  const [vehicles, setVehicles] = useState<Vehicle[]>([
    { id: 1, capacity: 100, start_location: 1, end_location: 1 },
  ]);

  const [results, setResults] = useState<RoutingResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddLocation = (location: Location) => {
    setLocations([...locations, location]);
  };

  const handleRemoveLocation = (id: number) => {
    setLocations(locations.filter(l => l.id !== id));
  };

  const handleAddVehicle = (vehicle: Vehicle) => {
    setVehicles([...vehicles, vehicle]);
  };

  const handleRemoveVehicle = (id: number) => {
    setVehicles(vehicles.filter(v => v.id !== id));
  };

  const handleOptimize = async () => {
    if (locations.length < 2 || vehicles.length === 0) {
      setError('Minst 2 lokasjoner og 1 kjøretøy må være oppgitt');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const distanceMatrix = await routingService.calculateDistanceMatrix(locations);
      const result = await routingService.optimizeRoutes(locations, vehicles, distanceMatrix);
      
      setResults(result);
    } catch (err) {
      setError('Feil ved optimering av ruter. Sjekk at backend kjører.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Ruteplanlegger</h1>
          <p className="text-lg text-gray-600">Optimiser leveringsruter med Google OR-Tools</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Input Section */}
        <div className="space-y-6 mb-8">
          <LocationList
            locations={locations}
            onAdd={handleAddLocation}
            onRemove={handleRemoveLocation}
          />

          <VehicleList
            vehicles={vehicles}
            onAdd={handleAddVehicle}
            onRemove={handleRemoveVehicle}
          />
        </div>

        {/* Optimize Button */}
        <div className="mb-8 flex gap-4">
          <button
            onClick={handleOptimize}
            disabled={loading || locations.length < 2 || vehicles.length === 0}
            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg flex items-center gap-2 transition text-lg"
          >
            {loading ? (
              <>
                <Loader size={24} className="animate-spin" />
                Optimerer...
              </>
            ) : (
              <>
                <Zap size={24} />
                Optimer ruter
              </>
            )}
          </button>
        </div>

        {/* Results Section */}
        {results && (
          <RouteResults
            routes={results.routes}
            totalDistance={results.total_distance}
          />
        )}
      </div>
    </div>
  );
};
