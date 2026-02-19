import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Vehicle } from '../services/routingService';

interface VehicleListProps {
  vehicles: Vehicle[];
  onAdd: (vehicle: Vehicle) => void;
  onRemove: (id: number) => void;
}

export const VehicleList: React.FC<VehicleListProps> = ({
  vehicles,
  onAdd,
  onRemove,
}) => {
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    capacity: 100,
    start_location: 0,
    end_location: 0,
  });

  const handleAdd = () => {
    if (newVehicle.capacity && newVehicle.start_location !== undefined) {
      const vehicle: Vehicle = {
        id: Math.max(0, ...vehicles.map(v => v.id)) + 1,
        capacity: newVehicle.capacity,
        start_location: newVehicle.start_location,
        end_location: newVehicle.end_location || newVehicle.start_location,
      };
      onAdd(vehicle);
      setNewVehicle({ capacity: 100, start_location: 0, end_location: 0 });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Kjøretøy</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <input
          type="number"
          placeholder="Kapasitet"
          value={newVehicle.capacity}
          onChange={(e) => setNewVehicle({ ...newVehicle, capacity: parseInt(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="number"
          placeholder="Start lokasjon"
          value={newVehicle.start_location}
          onChange={(e) => setNewVehicle({ ...newVehicle, start_location: parseInt(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="number"
          placeholder="Slutt lokasjon"
          value={newVehicle.end_location}
          onChange={(e) => setNewVehicle({ ...newVehicle, end_location: parseInt(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          onClick={handleAdd}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition md:col-span-2 lg:col-span-2"
        >
          <Plus size={20} />
          Legg til kjøretøy
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200"
          >
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-green-700">Kjøretøy {vehicle.id}</h3>
              <button
                onClick={() => onRemove(vehicle.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                <Trash2 size={18} />
              </button>
            </div>
            <div className="text-sm text-gray-700 space-y-1">
              <p><span className="font-semibold">Kapasitet:</span> {vehicle.capacity} kg</p>
              <p><span className="font-semibold">Start:</span> Lokasjon {vehicle.start_location}</p>
              <p><span className="font-semibold">Slutt:</span> Lokasjon {vehicle.end_location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
