import React from 'react';
import { Play, Pause, SkipForward, SkipBack, VolumeX, Volume2, RotateCcw } from 'lucide-react';

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlayPauseToggle: () => void;
  onNext: () => void;
  onPrevious: () => void;
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  volume: number; // 0 to 100
  onVolumeChange: (vol: number) => void;
  source: 'youtube' | 'spotify';
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  onPlayPauseToggle,
  onNext,
  onPrevious,
  currentTime,
  duration,
  onSeek,
  volume,
  onVolumeChange,
  source,
}) => {
  
  // Custom friendly mm:ss timers
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const percent = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Jump to specific duration coordinates on touch clicks
  const handleSeekClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (source === 'spotify') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newPercent = Math.max(0, Math.min(1, clickX / width));
    onSeek(newPercent * duration);
  };

  return (
    <div className="bg-amber-50/50 rounded-[35px] border-4 border-amber-200 p-5 w-full flex flex-col gap-4 text-slate-800 shadow-xs relative overflow-hidden">
      {/* Decorative spinning background */}
      <div className="absolute -top-6 -right-6 text-7xl opacity-[0.03] select-none pointer-events-none animate-spin">
        🎡
      </div>

      {source === 'spotify' ? (
        <div className="text-center p-3 text-semibold leading-relaxed bg-[#1CD760]/10 border-2 border-dashed border-[#1CD760]/30 rounded-2xl">
          <p className="text-xs text-emerald-800 font-extrabold flex items-center justify-center gap-1.5 animate-pulse">
            <span>🟢</span> Rádio Spotify Ativado
          </p>
          <p className="text-[11px] text-slate-500 font-bold mt-1">
            Para iniciar a música, clique diretamente no botão verde de <strong>Play</strong> dentro do player oficial do Spotify abaixo!
          </p>
        </div>
      ) : (
        /* YouTube full manual progress handler bar */
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center text-[11px] font-black tracking-wide text-slate-500 font-mono px-1">
            <span className="bg-slate-100/80 px-2 py-0.5 rounded-full">⏱️ {formatTime(currentTime)}</span>
            <span className="bg-slate-100/80 px-2 py-0.5 rounded-full">⌛ {formatTime(duration)}</span>
          </div>

          <div 
            className="h-4.5 w-full bg-slate-200 hover:bg-slate-250 cursor-pointer rounded-full relative overflow-hidden transition-all shadow-inner border border-slate-300"
            onClick={handleSeekClick}
          >
            <div 
              className="h-full bg-orange-500 rounded-full transition-all duration-100 ease-out flex justify-end"
              style={{ width: `${percent}%` }}
            >
              <div className="w-4 h-full bg-white/25 rounded-md"></div>
            </div>
          </div>
        </div>
      )}

      {/* Button layout panel & simple volume control */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between mt-1">
        
        {/* Navigation controllers buttons list */}
        <div className="flex items-center gap-3">
          <button
            id="radio-btn-prev"
            onClick={onPrevious}
            className="w-12 h-12 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-800 flex items-center justify-center transition-all cursor-pointer active:translate-y-0.5 border-b-4 border-orange-300"
            title="Música Anterior"
          >
            <SkipBack className="w-5 h-5 stroke-[2.5px]" />
          </button>

          {source !== 'spotify' && (
            <button
              id="radio-btn-play-pause"
              onClick={onPlayPauseToggle}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all cursor-pointer active:translate-y-1 ${
                isPlaying 
                  ? 'bg-amber-400 hover:bg-amber-500 text-amber-950 border-b-6 border-amber-600' 
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white border-b-6 border-emerald-700'
              }`}
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 stroke-[3px]" />
              ) : (
                <Play className="w-7 h-7 stroke-[3px] fill-white ml-0.5" />
              )}
            </button>
          )}

          <button
            id="radio-btn-next"
            onClick={onNext}
            className="w-12 h-12 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-850 flex items-center justify-center transition-all cursor-pointer active:translate-y-0.5 border-b-4 border-orange-300"
            title="Próxima Música"
          >
            <SkipForward className="w-5 h-5 stroke-[2.5px]" />
          </button>

          {source !== 'spotify' && (
            <button
              onClick={() => onSeek(0)}
              className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-all cursor-pointer active:scale-95"
              title="Reiniciar Música"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Dynamic customized safety level controller */}
        {source !== 'spotify' ? (
          <div className="flex items-center gap-2 bg-white/85 border-2 border-slate-200 rounded-2xl py-1.5 px-3 shadow-3xs w-full sm:w-auto">
            <button 
              onClick={() => onVolumeChange(volume === 0 ? 55 : 0)}
              className="text-slate-500 hover:text-orange-600 transition-colors"
            >
              {volume === 0 ? (
                <VolumeX className="w-4.5 h-4.5 text-red-500" />
              ) : (
                <Volume2 className="w-4.5 h-4.5 text-orange-500" />
              )}
            </button>
            
            <div className="flex items-center gap-1.5 flex-1 sm:w-28">
              <span className="text-xs select-none">💤</span>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                className="w-full flex-1 h-2 accent-orange-500 cursor-pointer bg-slate-100 rounded-lg"
              />
              <span className="text-xs select-none">🔊</span>
            </div>
            
            <span className="text-[10px] font-mono font-bold text-slate-400 shrink-0 w-6 text-right">
              {volume}%
            </span>
          </div>
        ) : (
          <div className="text-[10px] font-black text-slate-400 bg-white/40 border border-slate-200/50 py-1.5 px-3 rounded-xl flex items-center gap-1">
            <span>🔊</span> Use o controle do Spotify
          </div>
        )}

      </div>
    </div>
  );
};

export default PlayerControls;
