import React from 'react';
import { Globe, MapPin } from 'lucide-react';

interface PropertyViewerProps {
  address: string;
  coordinates: { lat: number; lng: number };
}

const PropertyViewer: React.FC<PropertyViewerProps> = ({ address, coordinates }) => {
  const streetViewUrl = `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&layer=c&cbll=${coordinates.lat},${coordinates.lng}&output=embed`;
  const satelliteUrl = `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&t=k&z=19&output=embed`;
  const earthUrl = `https://earth.google.com/web/@${coordinates.lat},${coordinates.lng},40a,800d,35y,0h,0t,0r`;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[460px]">
        {/* Live Street View Embed */}
        <div className="relative rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-sm">
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            style={{ border: 0 }}
            src={streetViewUrl} 
            allowFullScreen
            title="Google Street View"
          ></iframe>
          <div className="absolute top-4 left-4 bg-zinc-950 text-white text-[9px] px-3 py-1.5 rounded-lg font-bold uppercase tracking-[0.15em] shadow-lg">
            Ground Intelligence
          </div>
        </div>

        {/* Live Satellite View (Google Maps) */}
        <div className="relative rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 shadow-sm">
           <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            style={{ border: 0 }}
            src={satelliteUrl} 
            allowFullScreen
            title="Satellite View"
          ></iframe>
          <div className="absolute top-4 left-4 bg-zinc-950 text-white text-[9px] px-3 py-1.5 rounded-lg font-bold uppercase tracking-[0.15em] shadow-lg">
            Areal Surveillance
          </div>
          <a 
            href={earthUrl}
            target="_self"
            className="absolute bottom-4 right-4 bg-white hover:bg-zinc-50 text-zinc-950 px-4 py-3 rounded-xl shadow-xl text-[10px] font-bold transition-all flex items-center gap-2.5 border border-zinc-200"
          >
            Launch Earth Interface <Globe className="w-3.5 h-3.5 opacity-40" />
          </a>
        </div>
      </div>
      
      <div className="bg-zinc-50/50 border border-zinc-100 rounded-2xl p-8 flex items-start gap-6">
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-zinc-200 shrink-0 shadow-sm text-zinc-400">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-[0.2em] mb-2 leading-none">Verified Coordinate Point</p>
          <p className="text-sm text-zinc-800 font-semibold leading-relaxed mb-3">
            {address}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-mono font-bold tracking-tighter">LAT: {coordinates.lat.toFixed(6)}</span>
            <span className="text-[10px] bg-zinc-900 text-white px-2 py-0.5 rounded font-mono font-bold tracking-tighter">LNG: {coordinates.lng.toFixed(6)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyViewer;
