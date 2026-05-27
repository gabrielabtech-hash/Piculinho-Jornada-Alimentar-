import React from 'react';
import { Play, Volume2, Youtube, Headphones } from 'lucide-react';

export interface Song {
  id: number;
  title: string;
  videoId: string;
  spotifyId: string;
  coverUrl: string;
  artist: string;
  color: string;
}

interface SongCardProps {
  song: Song;
  isActive: boolean;
  isPlaying: boolean;
  source: 'youtube' | 'spotify';
  onSelect: () => void;
}

export const SongCard: React.FC<SongCardProps> = ({
  song,
  isActive,
  isPlaying,
  source,
  onSelect,
}) => {
  return (
    <button
      id={`song-card-${song.id}`}
      onClick={onSelect}
      className={`relative w-full text-left rounded-3xl p-4 border-3 transition-all duration-200 cursor-pointer flex items-center gap-4 group active:scale-[0.98] select-none ${
        isActive
          ? 'bg-orange-50/70 border-orange-400 text-orange-950 scale-[1.01]'
          : 'bg-white border-slate-100 hover:border-slate-200 text-slate-800'
      }`}
      style={{
        borderBottomWidth: '7px',
        borderColor: isActive ? '#FFA07A' : '#E2E8F0',
      }}
    >
      {/* Cover art image container with rotating animation if playing */}
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 shadow-sm border-2 border-slate-200">
        <img
          src={song.coverUrl}
          alt={song.title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${
            isPlaying && isActive ? 'animate-[spin_10s_linear_infinite]' : ''
          }`}
        />
        
        {/* Play icon overlay on hover/focus */}
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/30 via-transparent to-transparent">
          {isPlaying && isActive ? (
            <div className="flex gap-1 items-end justify-center">
              <span className="w-1.5 h-4 bg-white rounded-full animate-[bounce_1.2s_infinite_100ms]"></span>
              <span className="w-1.5 h-6 bg-white rounded-full animate-[bounce_1.2s_infinite_300ms]"></span>
              <span className="w-1.5 h-3 bg-white rounded-full animate-[bounce_1.2s_infinite_0s]"></span>
            </div>
          ) : (
            <Play className="w-6 h-6 text-white drop-shadow-md fill-white" />
          )}
        </div>

        {/* Small active badge state indicator inside container */}
        {isPlaying && isActive && (
          <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white animate-pulse" />
        )}
      </div>

      {/* Song title and metadata info block */}
      <div className="flex-1 min-w-0 pr-1">
        <div className="flex items-center gap-1.5 mb-1 flex-wrap">
          <span
            className={`text-[9px] uppercase font-black px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 ${
              source === 'youtube'
                ? 'bg-red-50 text-red-600 border border-red-200'
                : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
            }`}
          >
            {source === 'youtube' ? (
              <>
                <Youtube className="w-2.5 h-2.5" />
                <span>YouTube</span>
              </>
            ) : (
              <>
                <Headphones className="w-2.5 h-2.5" />
                <span>Spotify</span>
              </>
            )}
          </span>
          
          {isActive && (
            <span className="text-[9px] font-black uppercase text-amber-600 bg-amber-100 px-1.5 py-0.5 rounded-lg">
              {isPlaying ? 'Tocando Agora 🎵' : 'Pausado ⏸️'}
            </span>
          )}
        </div>

        <h4 className="font-extrabold text-sm sm:text-base leading-tight text-slate-800 line-clamp-1 group-hover:text-orange-600 transition-colors">
          {song.title}
        </h4>
        <p className="text-[11px] text-slate-500 font-bold mt-0.5">
          {song.artist}
        </p>
      </div>

      {/* Active playing indicator speaker */}
      <div className="shrink-0 mr-1">
        {isActive && isPlaying ? (
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 scale-105 shadow-2xs">
            <Volume2 className="w-5 h-5 animate-bounce" />
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-100 transition-colors">
            <Play className="w-4 h-4 fill-slate-400" />
          </div>
        )}
      </div>
    </button>
  );
};

export default SongCard;
