
import React, { useState } from 'react';
import { RoomType } from '../types';
import { ROOMS, SERVICES } from '../constants';
import Hotspot from './Hotspot';

const PanoramaTour: React.FC = () => {
  const [currentRoom, setCurrentRoom] = useState<RoomType>(RoomType.RECEPTION);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleRoomChange = (room: RoomType) => {
    if (room === currentRoom) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentRoom(room);
      setIsTransitioning(false);
    }, 400);
  };

  const roomData = ROOMS.find(r => r.id === currentRoom)!;
  const roomServices = SERVICES.filter(s => s.room === currentRoom);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-900">
      {/* Dynamic Background Image Layer */}
      <div 
        className={`absolute inset-0 transition-all duration-700 ease-in-out transform ${isTransitioning ? 'scale-110 opacity-0 blur-xl' : 'scale-100 opacity-100 blur-0'}`}
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url(${roomData.imageUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Panorama Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none" />

      {/* Hotspots for Services */}
      <div className={`relative w-full h-full transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
        {roomServices.map(service => (
          <Hotspot key={service.id} service={service} />
        ))}
      </div>

      {/* Navigation UI */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-4 bg-white/20 backdrop-blur-xl p-2 rounded-full border border-white/30 z-40">
        {ROOMS.map(room => (
          <button
            key={room.id}
            onClick={() => handleRoomChange(room.id)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${currentRoom === room.id ? 'bg-white text-[#4A90E2] shadow-xl scale-105' : 'text-white hover:bg-white/20'}`}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* Room Information Overlay */}
      <div className="absolute top-28 left-8 max-w-sm z-30">
        <div className={`transition-all duration-500 ${isTransitioning ? 'opacity-0 -translate-x-8' : 'opacity-100 translate-x-0'}`}>
          <div className="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/50">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">{roomData.name}</h3>
            <p className="text-slate-600 leading-relaxed text-sm">{roomData.description}</p>
          </div>
        </div>
      </div>

      {/* Floating Instructions */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-white/70 text-xs font-medium uppercase tracking-[0.2em] animate-pulse pointer-events-none">
        Click on icons to explore services
      </div>
    </div>
  );
};

export default PanoramaTour;
