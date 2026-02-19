import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Location } from '../services/routingService';

interface LocationListProps {
  locations: Location[];
  onAdd: (location: Location) => void;
  onRemove: (id: number) => void;
}

export const LocationList: React.FC<LocationListProps> = ({
  locations,
  onAdd,
  onRemove,
}) => {
  const [newLocation, setNewLocation] = useState<Partial<Location>>({
    name: '',
    latitude: 0,
    longitude: 0,
    demand: 0,
  });

  const handleAdd = () => {
    if (newLocation.name && newLocation.latitude && newLocation.longitude) {
      const location: Location = {
        id: Math.max(0, ...locations.map(l => l.id)) + 1,
        name: newLocation.name,
        latitude: newLocation.latitude,
        longitude: newLocation.longitude,
        demand: newLocation.demand || 0,
      };
      onAdd(location);
      setNewLocation({ name: '', latitude: 0, longitude: 0, demand: 0 });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Lokasjoner</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <input
          type="text"
          placeholder="Navn"
          value={newLocation.name}
          onChange={(e) => setNewLocation({ ...newLocation, name: e.target.value })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          placeholder="Breddegrad"
          value={newLocation.latitude}
          onChange={(e) => setNewLocation({ ...newLocation, latitude: parseFloat(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          placeholder="Lengdegrad"
          value={newLocation.longitude}
          onChange={(e) => setNewLocation({ ...newLocation, longitude: parseFloat(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          placeholder="Etterspørsel"
          value={newLocation.demand}
          onChange={(e) => setNewLocation({ ...newLocation, demand: parseInt(e.target.value) })}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition"
        >
          <Plus size={20} />
          Legg til
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">ID</th>
              <th className="px-4 py-2 text-left">Navn</th>
              <th className="px-4 py-2 text-left">Breddegrad</th>
              <th className="px-4 py-2 text-left">Lengdegrad</th>
              <th className="px-4 py-2 text-left">Etterspørsel</th>
              <th className="px-4 py-2 text-center">Handling</th>
            </tr>
          </thead>
          <tbody>
            {locations.map((location) => (
              <tr key={location.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{location.id}</td>
                <td className="px-4 py-2">{location.name}</td>
                <td className="px-4 py-2">{location.latitude.toFixed(4)}</td>
                <td className="px-4 py-2">{location.longitude.toFixed(4)}</td>
                <td className="px-4 py-2">{location.demand}</td>
                <td className="px-4 py-2 text-center">
                  <button
                    onClick={() => onRemove(location.id)}
                    className="text-red-500 hover:text-red-700 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
