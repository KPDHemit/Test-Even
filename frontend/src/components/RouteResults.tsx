import React from 'react';
import { Route } from '../services/routingService';
import { MapPin, Gauge } from 'lucide-react';

interface RouteResultsProps {
  routes: Route[];
  totalDistance: number;
}

export const RouteResults: React.FC<RouteResultsProps> = ({
  routes,
  totalDistance,
}) => {
  const colors = [
    'bg-blue-100 border-blue-300 text-blue-900',
    'bg-purple-100 border-purple-300 text-purple-900',
    'bg-orange-100 border-orange-300 text-orange-900',
    'bg-pink-100 border-pink-300 text-pink-900',
    'bg-indigo-100 border-indigo-300 text-indigo-900',
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Resultat</h2>
        <div className="flex items-center gap-2 text-lg text-gray-600">
          <Gauge size={24} className="text-blue-500" />
          <span>Total avstand: <span className="font-bold text-blue-600">{totalDistance.toLocaleString()} m</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {routes.map((route, index) => (
          <div
            key={route.vehicle_id}
            className={`rounded-lg p-4 border-2 ${colors[index % colors.length]}`}
          >
            <h3 className="text-lg font-bold mb-3">Kjøretøy {route.vehicle_id}</h3>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span>Avstand:</span>
                <span className="font-semibold">{route.distance.toLocaleString()} m</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Belastning:</span>
                <span className="font-semibold">{route.load} kg</span>
              </div>
            </div>

            <div className="bg-white bg-opacity-60 rounded p-3">
              <div className="flex items-start gap-2 flex-wrap">
                {route.locations.map((location, idx) => (
                  <div key={idx} className="flex items-center gap-1">
                    <span className="bg-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {location}
                    </span>
                    {idx < route.locations.length - 1 && (
                      <span className="text-xl">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
