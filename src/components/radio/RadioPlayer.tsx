import React, { useState, useEffect, useRef } from 'react';
import SongCard, { Song } from './SongCard';
import PlayerControls from './PlayerControls';
import { Tv, Music, AlertCircle, Sparkles, Volume2, Headphones } from 'lucide-react';

// Custom typescript declaration for safe window API binding
declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: any;
  }
}

export const songs: Song[] = [
  {
    id: 2,
    title: "Patati Patatá - Comer Comer",
    videoId: "fLFacU8tKT0",
    spotifyId: "2e6E726T96K7A8N8w80p89",
    coverUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=300&q=80",
    artist: "Patati Patatá",
    color: "from-amber-400 to-orange-500"
  },
  {
    id: 5,
    title: "Palavra Cantada - Sopa do Neném",
    videoId: "x5Dm5FcvIOw",
    spotifyId: "6aJvO2R0nIdpS7eU9wCOeD",
    coverUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?w=300&q=80",
    artist: "Palavra Cantada",
    color: "from-purple-400 to-indigo-600"
  },
  {
    id: 3,
    title: "Super Mario Bros Theme",
    videoId: "NTa6Xbzfq1U",
    spotifyId: "1Z6F5b8vS8eX6E7624ih7A",
    coverUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&q=80",
    artist: "Koji Kondo",
    color: "from-red-400 to-rose-600"
  },
  {
    id: 4,
    title: "Instrumental Música Clássica Infantil",
    videoId: "_mVW8tgGY_w",
    spotifyId: "5byApv1Op98XpZz9I8y8y8",
    coverUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=300&q=80",
    artist: "Baby Classical",
    color: "from-emerald-400 to-teal-600"
  }
];

interface RadioPlayerProps {
  onBgmStop?: () => void; // Stops global system arcade sound synth BGM
}

export default function RadioPlayer({ onBgmStop }: RadioPlayerProps) {
  // Safe load of last values from localStorage
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(() => {
    const saved = localStorage.getItem('radio_last_song_index_v2');
    return saved ? Math.min(Number(saved), songs.length - 1) : 0;
  });

  const [musicSource, setMusicSource] = useState<'youtube' | 'spotify'>(() => {
    const saved = localStorage.getItem('radio_last_source_v2');
    return (saved as 'youtube' | 'spotify') || 'youtube';
  });

  const [volume, setVolume] = useState<number>(() => {
    const saved = localStorage.getItem('radio_last_volume_v2');
    return saved ? Number(saved) : 60;
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    const saved = localStorage.getItem('radio_last_state_v2');
    return saved === 'true';
  });

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [showVideoPane, setShowVideoPane] = useState<boolean>(false);
  const [playerErrorMsg, setPlayerErrorMsg] = useState<string | null>(null);

  // Ready states indicators
  const [isYoutubeApiLoaded, setIsYoutubeApiLoaded] = useState<boolean>(false);
  const [isPlayerReady, setIsPlayerReady] = useState<boolean>(false);

  // Refs
  const ytPlayerRef = useRef<any>(null);
  const containerId = 'youtube-iframe-embed-radio-v2';
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);

  const activeSong = songs[currentSongIndex];

  // Persists states safely inside localStorage
  useEffect(() => {
    localStorage.setItem('radio_last_song_index_v2', currentSongIndex.toString());
  }, [currentSongIndex]);

  useEffect(() => {
    localStorage.setItem('radio_last_source_v2', musicSource);
    // Pause state to avoid overlapping audios
    if (musicSource === 'spotify') {
      setIsPlaying(false);
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch (e) {}
      }
    }
  }, [musicSource]);

  useEffect(() => {
    localStorage.setItem('radio_last_volume_v2', volume.toString());
    if (ytPlayerRef.current && isPlayerReady) {
      try {
        ytPlayerRef.current.setVolume(volume);
      } catch (e) {}
    }
  }, [volume, isPlayerReady]);

  useEffect(() => {
    localStorage.setItem('radio_last_state_v2', isPlaying.toString());
  }, [isPlaying]);

  // Handle global auto loading for YouTube scripts API
  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setIsYoutubeApiLoaded(true);
      return;
    }

    // Insert tag script
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    if (firstScriptTag && firstScriptTag.parentNode) {
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    } else {
      document.body.appendChild(tag);
    }

    window.onYouTubeIframeAPIReady = () => {
      setIsYoutubeApiLoaded(true);
    };

    const intervalCheck = setInterval(() => {
      if (window.YT && window.YT.Player) {
        setIsYoutubeApiLoaded(true);
        clearInterval(intervalCheck);
      }
    }, 1000);

    return () => clearInterval(intervalCheck);
  }, []);

  // Initialize YT Player safely.
  // We destroy previous players before spawning news to avoid dual background threads
  useEffect(() => {
    if (!isYoutubeApiLoaded || musicSource !== 'youtube') return;

    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.destroy();
      } catch (err) {
        console.warn('Destroy old player reference error', err);
      }
      ytPlayerRef.current = null;
      setIsPlayerReady(false);
    }

    setPlayerErrorMsg(null);

    try {
      ytPlayerRef.current = new window.YT.Player(containerId, {
        videoId: activeSong.videoId,
        height: '100%',
        width: '100%',
        playerVars: {
          autoplay: isPlaying ? 1 : 0,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          iv_load_policy: 3,
          cc_load_policy: 0,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            setIsPlayerReady(true);
            event.target.setVolume(volume);
            if (isPlaying) {
              event.target.playVideo();
            }
          },
          onStateChange: (event: any) => {
            const state = event.data;
            if (state === 1) { // PLAYING
              setIsPlaying(true);
              setPlayerErrorMsg(null);
              if (onBgmStop) onBgmStop();
            } else if (state === 2) { // PAUSED
              setIsPlaying(false);
            } else if (state === 0) { // ENDED
              setIsPlaying(false);
              handleNextSong(); // auto-advance
            }
          },
          onError: (event: any) => {
            console.error('YouTube video playback failed code:', event.data);
            setPlayerErrorMsg('Música YouTube indisponível no momento. Chaveando temporariamente para o Spotify...');
            setIsPlaying(false);
            
            // Auto play fallback immediately to Spotify stream block to guarantee song playback!
            setTimeout(() => {
              setMusicSource('spotify');
              setPlayerErrorMsg(null);
            }, 3500);
          }
        },
      });
    } catch (e) {
      console.error('Instancing YT Player failure:', e);
      setPlayerErrorMsg('Falha ao processar rádio móvel. Recarregando player...');
    }

    return () => {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    };
  }, [isYoutubeApiLoaded, currentSongIndex, musicSource]);

  // Polling tracker to feed progressbar
  useEffect(() => {
    if (isPlaying && ytPlayerRef.current && isPlayerReady && musicSource === 'youtube') {
      progressTimerRef.current = setInterval(() => {
        try {
          const current = ytPlayerRef.current.getCurrentTime();
          const total = ytPlayerRef.current.getDuration();
          if (current !== undefined) setCurrentTime(current);
          if (total !== undefined && total > 0) setDuration(total);
        } catch (e) {}
      }, 500);
    } else {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    }

    return () => {
      if (progressTimerRef.current) {
        clearInterval(progressTimerRef.current);
      }
    };
  }, [isPlaying, isPlayerReady, musicSource, currentSongIndex]);

  // Action methods handlers
  const handlePlayPauseToggle = () => {
    if (onBgmStop) onBgmStop();

    if (musicSource === 'spotify') {
      // Direct notification alert (friendly child style)
      alert("Para escutar no Spotify, clique no grande botão Play verde no widget de transmissão logo abaixo!");
      return;
    }

    if (!ytPlayerRef.current || !isPlayerReady) {
      setIsPlaying(true);
      return;
    }

    try {
      if (isPlaying) {
        ytPlayerRef.current.pauseVideo();
        setIsPlaying(false);
      } else {
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
      }
    } catch (e) {
      setPlayerErrorMsg('Inconsistência identificada. Chaveando player...');
    }
  };

  const handleNextSong = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    // When manually skipping, trigger play immediately
    setTimeout(() => {
      setIsPlaying(true);
    }, 100);
  };

  const handlePreviousSong = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setTimeout(() => {
      setIsPlaying(true);
    }, 100);
  };

  const handleSeek = (newSecs: number) => {
    if (ytPlayerRef.current && isPlayerReady && musicSource === 'youtube') {
      try {
        ytPlayerRef.current.seekTo(newSecs);
        setCurrentTime(newSecs);
      } catch (e) {}
    }
  };

  const handleSelectSong = (index: number) => {
    if (onBgmStop) onBgmStop();
    setCurrentTime(0);
    setDuration(0);
    setCurrentSongIndex(index);
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      
      {/* HEADER BAR CONSOLE SHADED DYNAMIC */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-gradient-to-r from-orange-100 to-amber-50 p-4 rounded-3xl border-3 border-orange-200 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-orange-400 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-xs">
            📻
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-slate-800 flex items-center gap-1">
              Rádio Cantigas Ativa <Sparkles className="w-3.5 h-3.5 text-orange-500 fill-orange-400 animate-pulse" />
            </h4>
            <p className="text-[10px] text-gray-500 font-bold">Músicas originais e divertidas em tempo real</p>
          </div>
        </div>

        {/* Selection toggles */}
        <div className="flex bg-slate-200/80 p-1 rounded-2xl border-2 border-slate-300 shadow-3xs gap-1 shrink-0">
          <button
            onClick={() => setMusicSource('youtube')}
            className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1 ${
              musicSource === 'youtube'
                ? 'bg-red-500 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100/50'
            }`}
          >
            📺 YouTube
          </button>
          <button
            onClick={() => setMusicSource('spotify')}
            className={`cursor-pointer px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1 ${
              musicSource === 'spotify'
                ? 'bg-[#1DB954] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100/50'
            }`}
          >
            🟢 Spotify
          </button>
        </div>
      </div>

      {playerErrorMsg && (
        <div className="bg-red-50 border-2 border-red-200 text-red-900 rounded-2xl p-4 text-xs font-bold leading-normal flex gap-2.5 items-start animate-bounce">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <div>
            <p className="font-extrabold">Aviso da Rádio</p>
            <p className="font-bold opacity-90 mt-0.5">{playerErrorMsg}</p>
          </div>
        </div>
      )}

      {/* RENDER ACTIVE STREAMER BOARD CONTAINER */}
      {musicSource === 'youtube' && (
        <div className="flex flex-col gap-3">
          {/* TV MOCKUP */}
          <div className="relative w-full rounded-[36px] bg-slate-900 border-8 border-slate-700 shadow-md overflow-hidden flex flex-col aspect-video sm:max-h-76 select-none group">
            
            {/* The actual video tag container */}
            <div className={`w-full h-full ${showVideoPane ? 'opacity-100' : 'absolute pointer-events-none opacity-0'}`}>
              <div id={containerId} className="w-full h-full"></div>
            </div>

            {/* Simulated radio console cover when sensory is on */}
            {!showVideoPane && (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-indigo-950 flex flex-col items-center justify-center text-center p-6 text-white overflow-hidden">
                
                {/* Background ambient album blur */}
                <div className="absolute -inset-10 opacity-15 overflow-hidden">
                  <img 
                    src={activeSong.coverUrl} 
                    alt="bg-blur" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover blur-md scale-105 animate-[spin_50s_linear_infinite]" 
                  />
                </div>

                {/* Disc core elements */}
                <div className="relative mb-3">
                  <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-slate-950 border-6 border-slate-700 shadow-xl flex items-center justify-center p-1 relative ${
                    isPlaying ? 'animate-[spin_6s_linear_infinite]' : ''
                  }`}>
                    <div className="absolute inset-2 border-2 border-dashed border-slate-800 rounded-full opacity-60"></div>
                    <div className="absolute inset-6 border border-slate-900 rounded-full opacity-80"></div>
                    
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-slate-950">
                      <img 
                        src={activeSong.coverUrl} 
                        alt="Core disc" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="absolute w-3.5 h-3.5 bg-slate-900 rounded-full border-2 border-white/20"></div>
                  </div>

                  {/* Mechanical stylus playback arm */}
                  <div className={`absolute top-0 -right-2 w-14 h-16 origin-top-right transition-transform duration-500 pointer-events-none ${
                    isPlaying ? 'rotate-[15deg]' : 'rotate-[35deg]'
                  }`}>
                    <span className="block w-2.5 h-2.5 rounded-full bg-orange-400 absolute top-0 right-0 border-2 border-slate-600"></span>
                    <span className="block w-1.5 h-16 bg-slate-300 absolute top-2 right-1.5 rounded-full scale-y-105 rotate-12"></span>
                    <span className="block w-3.5 h-5 bg-orange-500 absolute bottom-0 left-0.5 rounded-xs"></span>
                  </div>
                </div>

                <div className="relative z-10 max-w-sm">
                  <span className="text-[10px] bg-red-500 text-white font-black uppercase tracking-wider px-2 px-2.5 py-0.5 rounded-md">
                    Tocando Áudio Clássico 🎵
                  </span>
                  <h3 className="font-extrabold text-base sm:text-lg text-amber-100 line-clamp-1 mt-1.5 drop-shadow-sm leading-tight">
                    {activeSong.title}
                  </h3>
                  <p className="text-stone-300 text-xs font-bold leading-normal mt-0.5">
                    {activeSong.artist}
                  </p>
                </div>

              </div>
            )}

            {/* Floating equalizer */}
            {isPlaying && (
              <div className="absolute bottom-3 left-4 flex gap-1 items-end z-10 bg-slate-950/60 p-2.5 rounded-xl border border-white/10 shadow-3xs">
                <span className="w-2 h-4 bg-orange-500 rounded-sm animate-[bounce_1s_infinite_200ms]"></span>
                <span className="w-2 h-6 bg-amber-400 rounded-sm animate-[bounce_1.2s_infinite_400ms]"></span>
                <span className="w-2 h-3 bg-red-400 rounded-sm animate-[bounce_0.8s_infinite_100ms]"></span>
                <span className="w-2 h-5 bg-yellow-400 rounded-sm animate-[bounce_1.1s_infinite_300ms]"></span>
              </div>
            )}

            {/* Video pane controls */}
            <button
              onClick={() => setShowVideoPane(!showVideoPane)}
              className="absolute top-3 right-3 cursor-pointer z-20 shadow-md bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-orange-200 text-slate-800 text-[10px] font-black py-1.5 px-3 rounded-full flex items-center gap-1 transition-all active:scale-95"
            >
              {showVideoPane ? (
                <>
                  <Music className="w-3.5 h-3.5 text-red-500" />
                  <span>Brincar Sem Vídeo 🔒</span>
                </>
              ) : (
                <>
                  <Tv className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                  <span>Assistir Desenho 📺</span>
                </>
              )}
            </button>
          </div>
          
          <p className="text-[10px] text-slate-450 font-semibold text-center px-4">
            💡 Dica: Se quiser acalmar a criança ou evitar muita tela, use o modo <strong>Brincar Sem Vídeo</strong> para tocar apenas a música da Rádio!
          </p>
        </div>
      )}

      {/* SPOTIFY SOURCE CONTAINER */}
      {musicSource === 'spotify' && (
        <div className="w-full bg-[#191414] rounded-[28px] p-3.5 border-4 border-[#1DB954] shadow-xs flex flex-col gap-3 select-none">
          <div className="flex justify-between items-center px-1.5">
            <span className="text-[10px] text-emerald-400 font-black uppercase tracking-wider flex items-center gap-1">
              <Headphones className="w-3.5 h-3.5" />
              <span>Transmissão Oficial Spotify</span>
            </span>
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
          </div>

          <div className="w-full h-[80px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
            <iframe
              src={`https://open.spotify.com/embed/track/${activeSong.spotifyId}`}
              width="100%"
              height="80"
              frameBorder="0"
              allowFullScreen={false}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="rounded-2xl"
            ></iframe>
          </div>
        </div>
      )}

      {/* CONTROLS AREA BUTTONS/SLIDERS */}
      <PlayerControls
        isPlaying={isPlaying}
        onPlayPauseToggle={handlePlayPauseToggle}
        onNext={handleNextSong}
        onPrevious={handlePreviousSong}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        onVolumeChange={setVolume}
        source={musicSource}
      />

      {/* GRID DE MÚSICAS */}
      <div className="flex flex-col gap-2 pt-1">
        <span className="text-[10px] uppercase font-black text-slate-400 tracking-wider">
          Selecione a Cantiga para Ouvir:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {songs.map((song, idx) => (
            <SongCard
              key={song.id}
              song={song}
              isActive={currentSongIndex === idx}
              isPlaying={isPlaying}
              source={musicSource}
              onSelect={() => handleSelectSong(idx)}
            />
          ))}
        </div>
      </div>

    </div>
  );
}
