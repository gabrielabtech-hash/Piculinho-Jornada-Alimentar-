import React, { useState, useEffect, useRef } from 'react';
import { 
  ChildProfile, 
  ThemeType, 
  Activity, 
  AcceptStep, 
  FoodProgress, 
  Recipe, 
  BehaviorLog,
  Sticker
} from './types';
import { 
  THEME_STYLES, 
  INSTALLED_STICKERS, 
  PROGRESS_STEPS, 
  DEFAULT_CHILDRENS, 
  DEFAULT_FOOD_PROGRESS, 
  DEFAULT_VBMAPP_ACTIVITIES, 
  DEFAULT_RECIPES
} from './data';
import { audioSynth, BGMTrack } from './audio';
import Splash from './components/Splash';
import Auth from './components/Auth';
import RadioPlayer from './components/radio/RadioPlayer';
import { 
  Home, 
  Award, 
  BookOpen, 
  ChefHat, 
  Settings, 
  Lock, 
  Volume2, 
  VolumeX, 
  Plus, 
  Trash, 
  ArrowRight, 
  Search, 
  Heart, 
  TrendingUp, 
  Info, 
  Sparkles,
  Play,
  CheckCircle,
  AlertCircle,
  Music,
  Maximize2,
  X,
  Volume1,
  UserCheck,
  Flame,
  ShieldCheck,
  Smile,
  Check,
  Star,
  BrainCircuit,
  Baby
} from 'lucide-react';

export default function App() {
  // App States
  const [showSplash, setShowSplash] = useState(true);
  const [profiles, setProfiles] = useState<ChildProfile[]>(() => {
    const saved = localStorage.getItem('piculinho_profiles');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return DEFAULT_CHILDRENS; }
    }
    return DEFAULT_CHILDRENS;
  });

  const [currentProfile, setCurrentProfile] = useState<ChildProfile | null>(() => {
    const saved = localStorage.getItem('piculinho_active_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });

  // Navigation and Sensory Toggles
  const [activeTab, setActiveTab] = useState<'home' | 'mission' | 'stickers' | 'recipes' | 'settings'>('home');
  const [isSensoryFriendly, setIsSensoryFriendly] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [activeBgmTrack, setActiveBgmTrack] = useState<BGMTrack>('alegre');
  const [volume, setVolume] = useState(0.12);

  // Administrative / Parenting mode
  const [isMomModeActive, setIsMomModeActive] = useState(false);
  const [momPinInput, setMomPinInput] = useState('');
  const [momPinError, setMomPinError] = useState('');
  const [showMomPinModal, setShowMomPinModal] = useState(false);
  const [momSubTab, setMomSubTab] = useState<'dashboard' | 'logs' | 'ai' | 'edu'>('dashboard');

  // Food progress dataset matching autistic exposure degrees
  const [activeFoodProgress, setActiveFoodProgress] = useState<FoodProgress[]>(() => {
    const saved = localStorage.getItem('piculinho_food_progress');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as FoodProgress[];
        // Backfill any missing foods from the expanded DEFAULT_FOOD_PROGRESS library
        const existingNames = new Set(parsed.map(f => f.foodName.toLowerCase()));
        const missing = DEFAULT_FOOD_PROGRESS.filter(f => !existingNames.has(f.foodName.toLowerCase()));
        if (missing.length > 0) {
          return [...parsed, ...missing];
        }
        return parsed;
      } catch (e) {
        return DEFAULT_FOOD_PROGRESS;
      }
    }
    return DEFAULT_FOOD_PROGRESS;
  });

  const [selectedFoodForJourney, setSelectedFoodForJourney] = useState<FoodProgress>(() => {
    return DEFAULT_FOOD_PROGRESS[0];
  });

  // Clinical records / Parental analytics
  const [behaviorLogs, setBehaviorLogs] = useState<BehaviorLog[]>(() => {
    const saved = localStorage.getItem('piculinho_logs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      {
        id: 'log-1',
        date: '2026-05-25',
        foodName: 'Banana prata fatiada',
        levelReached: 4,
        reaction: 'feliz',
        reinforcersUsed: ['Estrelinhas do Dino'],
        notes: 'Sorriu e encostou a fatia na bochecha sentindo a textura macia sem hesitar.'
      },
      {
        id: 'log-2',
        date: '2026-05-26',
        foodName: 'Brócolis Vapor de Dinossauro',
        levelReached: 2,
        reaction: 'neutro',
        reinforcersUsed: ['Sons divertidos', 'Mascote Dino'],
        notes: 'Olhou bem de perto e aceitou dar um tchauzinho para o vegetal verde na mesa.'
      }
    ];
  });

  // Form states for adding custom manual logs
  const [newLogFood, setNewLogFood] = useState('');
  const [newLogCategory, setNewLogCategory] = useState<'frutas' | 'legumes' | 'carboidratos' | 'proteinas' | 'outros'>('frutas');
  const [newLogTargetLevel, setNewLogTargetLevel] = useState<number>(1);
  const [newLogReaction, setNewLogReaction] = useState<'feliz' | 'neutro' | 'recusa_suave' | 'crise_sensorial'>('feliz');
  const [newLogNotes, setNewLogNotes] = useState('');

  // Gemini AI advice
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<{
    advice: string;
    recipeSuggestion: string;
    sensoryTips: string;
  } | null>(null);

  // Kids matching game ("Nham Nham Match")
  const [matchGameScore, setMatchGameScore] = useState(0);
  const [matchCards, setMatchCards] = useState<{ id: number; symbol: string; matched: boolean; selected: boolean }[]>([]);
  const [selectedCardIds, setSelectedCardIds] = useState<number[]>([]);
  const [nhamMessage, setNhamMessage] = useState('Encontre os pares de comidinhas!');

  // LIVE DIALOGUE INTERFACE WITH MASCOT
  const [mascotBubbleText, setMascotBubbleText] = useState('Toque em mim para bater um papinho fofo!');
  const [isMascotSpeaking, setIsMascotSpeaking] = useState(false);
  
  // SATISFYING REWARD MODAL & PARTICLE EFFECT
  const [showRewardCelebration, setShowRewardCelebration] = useState(false);
  const [rewardPointsAwarded, setRewardPointsAwarded] = useState(0);
  const [rewardTitleText, setRewardTitleText] = useState('Você conseguiu!');
  const [celebrationSparkles, setCelebrationSparkles] = useState<{ id: number; char: string; color: string; delay: number; styleLeft: string; styleTop: string }[]>([]);

  // FULL SCREEN FOOD MAGNIFIER (Ages 2-4)
  const [showToddlerMagnifier, setShowToddlerMagnifier] = useState(false);
  const [toddlerMagnifierFood, setToddlerMagnifierFood] = useState<FoodProgress | null>(null);

  // Expanded Recipe states
  const [selectedRecipeCategory, setSelectedRecipeCategory] = useState<string>('todos');
  const [activeRecipeForInteractivity, setActiveRecipeForInteractivity] = useState<Recipe | null>(null);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [touchedIngredients, setTouchedIngredients] = useState<Record<string, boolean>>({});
  const [activeIngredientIndexToTouch, setActiveIngredientIndexToTouch] = useState<number>(0);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<string>('frutas');

  // Character stylesheet config
  const themeKey = currentProfile?.favoriteTheme || 'dinossauro';
  const themeStyle = THEME_STYLES[themeKey];

  // Global Audio Unlocking Listener for Chrome/iOS/Safari browser security compliance
  useEffect(() => {
    const handleGlobalUnlock = () => {
      audioSynth.unlock();
    };
    window.addEventListener('click', handleGlobalUnlock, { once: true });
    window.addEventListener('touchstart', handleGlobalUnlock, { once: true });
    return () => {
      window.removeEventListener('click', handleGlobalUnlock);
      window.removeEventListener('touchstart', handleGlobalUnlock);
    };
  }, []);

  // Auto persistent setups
  useEffect(() => {
    localStorage.setItem('piculinho_profiles', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    if (currentProfile) {
      localStorage.setItem('piculinho_active_profile', JSON.stringify(currentProfile));
    } else {
      localStorage.removeItem('piculinho_active_profile');
    }
  }, [currentProfile]);

  useEffect(() => {
    localStorage.setItem('piculinho_food_progress', JSON.stringify(activeFoodProgress));
  }, [activeFoodProgress]);

  useEffect(() => {
    localStorage.setItem('piculinho_logs', JSON.stringify(behaviorLogs));
  }, [behaviorLogs]);

  // Adjust synthesizer parameters
  useEffect(() => {
    audioSynth.setVolume(volume);
  }, [volume]);

  // Soundtrack audio trigger loop
  useEffect(() => {
    if (bgmEnabled && soundEnabled && !showSplash && !isSensoryFriendly) {
      audioSynth.startBgm(activeBgmTrack);
    } else {
      audioSynth.stopBgm();
    }
    return () => {
      audioSynth.stopBgm();
    };
  }, [bgmEnabled, soundEnabled, showSplash, activeBgmTrack, isSensoryFriendly]);

  // Handle automatic greeting dialogue based on character
  useEffect(() => {
    if (currentProfile && !showSplash) {
      const greeting = `Olá amiguinho ${currentProfile.name}! Seja bem-vindo de volta! Eu sou o seu amiguinho ${themeStyle.avatar}. Qual comidinha fofa vamos conhecer hoje?`;
      setMascotBubbleText(greeting);
      // Speak greeting safely after splash closes
      setTimeout(() => {
        if (soundEnabled && !isSensoryFriendly) {
          triggerMascotSpeak(greeting);
        }
      }, 1000);
    }
  }, [currentProfile?.id, showSplash]);

  // Nham Nham Match initializer
  const startMatchGame = () => {
    const symbols = ['🍓', '🥦', '🍌', '🥕', '🍎', '🍇', '🍓', '🥦', '🍌', '🥕', '🍎', '🍇'];
    const shuffled = symbols
      .map((sym, idx) => ({ id: idx, symbol: sym, matched: false, selected: false }))
      .sort(() => Math.random() - 0.5);
    setMatchCards(shuffled);
    setSelectedCardIds([]);
    setMatchGameScore(0);
    setNhamMessage('Toque nas jarras e comidinhas para encontrar os pares correspondentes!');
  };

  useEffect(() => {
    if (currentProfile) {
      startMatchGame();
    }
  }, [currentProfile?.id]);

  // Handling play sound safely checking accessibility modes
  const playSoundEffect = (type: 'coin' | 'jump' | 'powerup' | 'sparkle' | 'roar') => {
    if (!soundEnabled || isSensoryFriendly) return;
    if (type === 'coin') audioSynth.playCoin();
    else if (type === 'jump') audioSynth.playJump();
    else if (type === 'powerup') audioSynth.playPowerup();
    else if (type === 'sparkle') audioSynth.playSparkle();
    else if (type === 'roar') audioSynth.playRoar();
  };

  // Speaks using Portuguese synthesizer with vibrating mascot visuals
  const triggerMascotSpeak = (text: string) => {
    setMascotBubbleText(text);
    if (!soundEnabled) return;
    
    setIsMascotSpeaking(true);
    audioSynth.speakText(text);
    
    // Animate speaking cycle
    const estimatedDuration = Math.max(1500, text.length * 68);
    const timer = setTimeout(() => {
      setIsMascotSpeaking(false);
    }, estimatedDuration);
    return () => clearTimeout(timer);
  };

  // Randomized interactive dialog outputs for "Fale Comigo"
  const handleMascotInteract = () => {
    playSoundEffect('jump');
    const age = currentProfile?.ageYears || 2;
    
    let dialogues: string[] = [];
    if (age <= 4) {
      dialogues = [
        `Oi, ${currentProfile?.name}! Estou muito feliz de brincar com você na cozinha!`,
        `Olha! Sabia que os legumes verdes têm super-poderes de dinossauro? É verdade!`,
        `As frutas coloridas são estrelinhas doces que caíram do céu. Eu adoro olhar para elas!`,
        `Você é o meu melhor amiguinho de colher. Quero ver você sorrir comendo carinho!`,
        `Que tal darmos um oi bem forte para a banana amarela? Olá banana fofa!`,
        `Toda sementinha vira uma plantinha feliz. Assim como você cresce forte!`
      ];
    } else if (age <= 7) {
      dialogues = [
        `Capitão ${currentProfile?.name}, preparado para o próximo desafio de coragem?`,
        `Que tal tocarmos levemente na ponta da cenoura com o dedo mindinho? É uma missão divertida!`,
        `Os alimentos têm cheiros incríveis. Sentir o cheirinho de longe ajuda a coletar medalhas mágicas!`,
        `Uau, você já acumulou tantas estrelas! Continue explorando seu prato lúdico de forma alegre.`,
        `Hoje nossa mesa de jantar é uma floresta secreta de sabores! Vamos dar uma explorada?`
      ];
    } else {
      dialogues = [
        `Seja bem vindo à cabine secreta, explorador ${currentProfile?.name}!`,
        `A ciência diz que nossa língua tem sensores incríveis para diferentes texturas. Qual você prefere hoje?`,
        `Lembre-se que você está totalmente no controle! Se não quiser morder, apenas cheirar ou aproximar já é um show.`,
        `Seu diário alimentar cresce à medida que sua coragem evolui. Estou orgulhoso da sua autonomia!`,
        `Que tal planejarmos uma receita lúdica com a mamãe hoje? Os muffins ocultos são excelentes.`
      ];
    }

    const randomChoice = dialogues[Math.floor(Math.random() * dialogues.length)];
    triggerMascotSpeak(randomChoice);
  };

  // Card Touch Pairing logic (Nham Nham Match)
  const handleCardClick = (id: number) => {
    if (selectedCardIds.length >= 2) return;
    const card = matchCards.find(c => c.id === id);
    if (!card || card.matched || card.selected) return;

    playSoundEffect('jump');
    
    const updatedCards = matchCards.map(c => 
      c.id === id ? { ...c, selected: true } : c
    );
    setMatchCards(updatedCards);

    const newSelected = [...selectedCardIds, id];
    setSelectedCardIds(newSelected);

    if (newSelected.length === 2) {
      const first = matchCards.find(c => c.id === newSelected[0]);
      const second = matchCards.find(c => c.id === newSelected[1]);

      if (first && second && first.symbol === second.symbol) {
        // MATCH!
        setTimeout(() => {
          playSoundEffect('coin');
          const matchedCards = updatedCards.map(c => 
            c.id === newSelected[0] || c.id === newSelected[1]
              ? { ...c, matched: true, selected: false }
              : c
          );
          setMatchCards(matchedCards);
          setSelectedCardIds([]);
          setMatchGameScore(prev => prev + 10);
          setNhamMessage(`Uau! Você encontrou um par de ${first.symbol}! +10 Estrelas! ⭐`);

          // Award Points & progress profiles
          if (currentProfile) {
            triggerRewardSystem(10, `Você pareou ${first.symbol}`);
          }

          // Complete game recognition
          const allMatched = matchedCards.every(c => c.matched);
          if (allMatched) {
            playSoundEffect('powerup');
            const victoryTxt = `Muito bem capitão! Você limpou todo o prato dos pares! Você é incrível!`;
            triggerMascotSpeak(victoryTxt);
            setNhamMessage('VÍTORIA! O prato dos pares foi completamente concluído! 🎉👑');
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          const resetCards = updatedCards.map(c => 
            c.id === newSelected[0] || c.id === newSelected[1]
              ? { ...c, selected: false }
              : c
          );
          setMatchCards(resetCards);
          setSelectedCardIds([]);
        }, 800);
      }
    }
  };

  // ADVANCED DOPAMINERGIC REWARD LAUNCHER
  const triggerRewardSystem = (points: number, actTitle: string) => {
    setRewardPointsAwarded(points);
    setRewardTitleText(actTitle);
    setShowRewardCelebration(true);
    playSoundEffect('sparkle');

    // Create 30 custom floating stars / sparks
    const sparklesArr = Array.from({ length: 24 }).map((_, i) => {
      const chars = ['⭐', '✨', '🎈', '💖', '🍿', '🌈', '🏅'];
      return {
        id: i,
        char: chars[Math.floor(Math.random() * chars.length)],
        color: ['text-yellow-400', 'text-pink-400', 'text-amber-400', 'text-sky-400', 'text-emerald-400'][Math.floor(Math.random() * 5)],
        delay: Math.random() * 0.8,
        styleLeft: `${Math.random() * 85 + 5}%`,
        styleTop: `${Math.random() * 75 + 10}%`
      };
    });
    setCelebrationSparkles(sparklesArr);

    if (currentProfile) {
      const updatedProfile = {
        ...currentProfile,
        points: currentProfile.points + points,
        level: Math.floor((currentProfile.points + points) / 100) + 1
      };
      setCurrentProfile(updatedProfile);
      setProfiles(prev => prev.map(p => p.id === updatedProfile.id ? updatedProfile : p));
    }
  };

  // PROGRESSIVE SENSORY STEPS SUBMISSION
  const handleAdvanceStep = (foodId: string, reachedLevel: number) => {
    playSoundEffect('powerup');
    
    const updatedProgress = activeFoodProgress.map(food => {
      if (food.id === foodId) {
        const historyUpdate = [
          ...food.history,
          { 
            date: new Date().toISOString().split('T')[0], 
            levelReached: reachedLevel, 
            behaviorNote: `Passo '${PROGRESS_STEPS.find(s=>s.level === reachedLevel)?.label}' concluído via interação lúdica ${themeStyle.avatar}` 
          }
        ];
        return {
          ...food,
          currentLevel: reachedLevel,
          history: historyUpdate
        };
      }
      return food;
    });

    setActiveFoodProgress(updatedProgress);
    const targetFood = updatedProgress.find(f => f.id === foodId);
    if (targetFood) {
      setSelectedFoodForJourney(targetFood);
    }

    const stepReward = reachedLevel * 20;
    const progressText = PROGRESS_STEPS.find(s => s.level === reachedLevel);
    
    // Auto speech speak!
    const cheer = progressText?.happyPrompt || 'Conseguimos amiguinho!';
    triggerMascotSpeak(cheer);

    // Launch reward visual screens!
    triggerRewardSystem(stepReward, `Exploração de ${targetFood?.foodName || 'Alimento'}: Nível ${reachedLevel}`);

    // Create automatic ABA logging records for mothers monitoring
    const autoLog: BehaviorLog = {
      id: 'auto-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      foodName: targetFood?.foodName || 'Iniciando',
      levelReached: reachedLevel,
      reaction: 'feliz',
      reinforcersUsed: [`Adesivo de pontuação`, `Parabenização vocal do ${themeStyle.avatar}`],
      notes: `Aproximação divertida do nível ${reachedLevel}. Aceitou a atividade: ${progressText?.description || ''}`
    };
    setBehaviorLogs(prev => [autoLog, ...prev]);
  };

  // FULL SCREEN INTERACTIVE MAGNIFIER (2 TO 4 YEARS ADAPTION)
  const triggerToddlerFoodMagnifier = (food: FoodProgress) => {
    playSoundEffect('sparkle');
    setToddlerMagnifierFood(food);
    setShowToddlerMagnifier(true);
    
    // Pronounce lovely name of food automatically
    const alertTxt = `Isso é um ${food.foodName}! Que alimento lindo e gostoso! Amiguinho, você quer tocar na figura ou apenas olhar com carinho? Você consegue!`;
    setTimeout(() => {
      triggerMascotSpeak(alertTxt);
    }, 400);
  };

  // Automated completion handler for recipe cooking interaction
  const handleCompleteRecipeInteractivity = (recipe: Recipe) => {
    playSoundEffect('powerup');
    
    // Trigger points & stickers reward emission
    const rewardTitle = `Fiz a Receita: ${recipe.title}! 🥣✨`;
    triggerRewardSystem(50, rewardTitle);

    // Save clinical behavior progress log
    const recipeLog: BehaviorLog = {
      id: 'recipe-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      foodName: recipe.title,
      levelReached: 9,
      reaction: 'feliz',
      reinforcersUsed: ['Estrelinhas Douradas', 'Troféu da Autonomia', 'Mestre Cuca'],
      notes: `Concluiu com sucesso a preparação e exploração sensorial interativa da receita: "${recipe.title}". Tocou nos ingredientes, se familiarizou com os nomes e texturas dos alimentos com autonomia alegre!`
    };
    setBehaviorLogs(prev => [recipeLog, ...prev]);

    setShowRecipeModal(false);
    setActiveRecipeForInteractivity(null);

    // Speak joyful mascot celebrations
    setTimeout(() => {
      triggerMascotSpeak(`Incrível amiguinho! Você é o melhor Mestre Cuca do mundo! A receita ${recipe.title} ficou pronta e você ganhou 50 estrelas!`);
    }, 1200);
  };

  // Adding clinical manual food under Mother Mode dashboard
  const handleAddCustomFood = (nameStr: string, cat: 'frutas' | 'legumes' | 'carboidratos' | 'proteinas' | 'outros') => {
    if (!nameStr.trim()) return;
    playSoundEffect('coin');
    const newFoodProgress: FoodProgress = {
      id: 'food-' + Date.now(),
      foodName: nameStr,
      category: cat,
      imagePlaceholder: cat === 'frutas' ? '🍓' : cat === 'legumes' ? '🥦' : cat === 'carboidratos' ? '🥯' : cat === 'proteinas' ? '🍗' : '🍽️',
      currentLevel: 0,
      history: []
    };
    setActiveFoodProgress([...activeFoodProgress, newFoodProgress]);
    setSelectedFoodForJourney(newFoodProgress);
  };

  // Handle Mother logged records manually
  const handleAddManualLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogFood.trim()) return;

    const selectedCategorySymbol = newLogCategory === 'frutas' ? '🍓' : newLogCategory === 'legumes' ? '🥦' : newLogCategory === 'carboidratos' ? '🥯' : newLogCategory === 'proteinas' ? '🍗' : '🍽️';

    // Verify if registered
    const exists = activeFoodProgress.some(f => f.foodName.toLowerCase() === newLogFood.toLowerCase());
    if (!exists) {
      const autoNewFood: FoodProgress = {
        id: 'food-' + Date.now(),
        foodName: newLogFood,
        category: newLogCategory,
        imagePlaceholder: selectedCategorySymbol,
        currentLevel: newLogTargetLevel,
        history: [{ date: new Date().toISOString().split('T')[0], levelReached: newLogTargetLevel, behaviorNote: 'Iniciado via diário' }]
      };
      setActiveFoodProgress([...activeFoodProgress, autoNewFood]);
    } else {
      setActiveFoodProgress(prev => prev.map(f => {
        if (f.foodName.toLowerCase() === newLogFood.toLowerCase()) {
          return {
            ...f,
            currentLevel: Math.max(f.currentLevel, newLogTargetLevel),
            history: [...f.history, { date: new Date().toISOString().split('T')[0], levelReached: newLogTargetLevel, behaviorNote: 'Diário materno: ' + newLogNotes }]
          };
        }
        return f;
      }));
    }

    const manualLog: BehaviorLog = {
      id: 'log-' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      foodName: newLogFood,
      levelReached: newLogTargetLevel,
      reaction: newLogReaction,
      reinforcersUsed: [currentProfile?.favoriteTheme === 'dinossauro' ? 'Elogios do Dino' : 'Elogios e chimes de moedas'],
      notes: newLogNotes
    };

    setBehaviorLogs([manualLog, ...behaviorLogs]);
    setNewLogFood('');
    setNewLogNotes('');
    playSoundEffect('powerup');
  };

  const handleRemoveLog = (id: string) => {
    setBehaviorLogs(behaviorLogs.filter(l => l.id !== id));
  };

  // Server-side Gemini AI selector advice builder
  const handleGetAiRecommendation = async (foodObj: FoodProgress) => {
    if (!currentProfile) return;
    setAiLoading(true);
    setAiRecommendation(null);
    playSoundEffect('sparkle');

    try {
      const response = await fetch('/api/gemini/suggest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          childProfile: currentProfile,
          targetFood: foodObj.foodName,
          currentLevel: foodObj.currentLevel
        }),
      });
      const data = await response.json();
      if (data.success) {
        setAiRecommendation({
          advice: data.advice,
          recipeSuggestion: data.recipeSuggestion,
          sensoryTips: data.sensoryTips
        });
      } else {
        throw new Error(data.error || 'Server error');
      }
    } catch (e) {
      console.warn('Simulating precise AI pediatric exposure suggestions', e);
      // Fallback
      setAiRecommendation({
        advice: `Dessensibilização para ${foodObj.foodName}: Comece dispondo o alimento a exactamente 1 metro do brinquedo favorito do ${currentProfile.name}. Convide-o a ver com uma lupa sem pedir morder. Jamais faça pressão de deglutição.`,
        recipeSuggestion: `Muffin Lúdico do ${themeStyle.avatar}: Esconda microfrações raladas de ${foodObj.foodName} integrados perfeitamente com massa fofa homogeneizada para evitar aversão textural.`,
        sensoryTips: `Gag reflex fácil na seletividade: Altere esta textura úmida para assado crocante (chips na Airfryer) ou use Mixer para atingir consistência lisa e sedosa uniforme.`
      });
    } finally {
      setAiLoading(false);
    }
  };

  const handleMomModePrompt = () => {
    playSoundEffect('coin');
    if (isMomModeActive) {
      setIsMomModeActive(false);
    } else {
      setShowMomPinModal(true);
      setMomPinInput('');
      setMomPinError('');
    }
  };

  const handleVerifyPin = () => {
    if (momPinInput === '1234' || momPinInput === '1212') {
      playSoundEffect('powerup');
      setIsMomModeActive(true);
      setShowMomPinModal(false);
      setMomSubTab('dashboard');
    } else {
      playSoundEffect('roar');
      setMomPinError('PIN inválido! Digite o PIN padrão 1234 para acessar.');
    }
  };

  const handleSignOut = () => {
    playSoundEffect('jump');
    setCurrentProfile(null);
    setActiveTab('home');
  };

  const handleThemeChange = (newTheme: ThemeType) => {
    if (!currentProfile) return;
    playSoundEffect('powerup');
    const updated = { ...currentProfile, favoriteTheme: newTheme };
    setCurrentProfile(updated);
    setProfiles(profiles.map(p => p.id === updated.id ? updated : p));
  };

  // Splash Screen Gate
  if (showSplash) {
    return <Splash onStart={() => setShowSplash(false)} />;
  }

  // Profile auth selection loader
  if (!currentProfile) {
    return (
      <Auth 
        onRegister={(newProfile) => {
          setProfiles([...profiles, newProfile]);
          setCurrentProfile(newProfile);
          setActiveTab('home');
        }} 
        existingProfiles={profiles} 
        onSelectExisting={(p) => {
          setCurrentProfile(p);
          setActiveTab('home');
        }} 
      />
    );
  }

  // Active adapted settings
  const kidAge = currentProfile.ageYears;

  return (
    <div className={`min-h-screen bg-[#FFFDFB] font-sans flex flex-col text-[#4A4A4A] relative overflow-x-hidden ${isSensoryFriendly ? 'contrast-90 brightness-95 filter select-none' : ''}`}>
      
      {/* FULL-SCREEN REWARD CELEBRATION MODAL */}
      {showRewardCelebration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in text-center">
          <div className="bg-white rounded-[45px] p-8 max-w-sm w-full border-8 border-yellow-300 shadow-2xl relative overflow-hidden transform scale-100 transition-transform">
            
            {celebrationSparkles.map((sp) => (
              <span 
                key={sp.id} 
                className={`absolute text-2xl animate-ping opacity-75 pointer-events-none ${sp.color}`}
                style={{ left: sp.styleLeft, top: sp.styleTop, animationDelay: `${sp.delay}s` }}
              >
                {sp.char}
              </span>
            ))}

            <div className="text-6xl mb-4 animate-bounce">🏆🌟</div>
            <h3 className="text-3xl font-black text-[#FF6B6B] leading-tight">Parabéns Capitão!</h3>
            <p className="text-sm text-gray-400 mt-1 uppercase font-bold tracking-widest">{rewardTitleText}</p>
            
            <div className="my-6 p-4 bg-yellow-50 rounded-3xl border-2 border-yellow-100 inline-block animate-pulse">
              <span className="block text-3xl font-black text-amber-500">+{rewardPointsAwarded}</span>
              <span className="text-xs text-amber-900 font-extrabold uppercase">Estrelas Ganhas!</span>
            </div>

            <p className="text-gray-500 text-xs font-semibold px-4 leading-normal mb-6">
              O amiguinho <strong>{themeStyle.avatar}</strong> está orgulhoso e pulando de alegria na mesa junto com você! Let's Go!
            </p>

            <button 
              onClick={() => { playSoundEffect('coin'); setShowRewardCelebration(false); }}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 border-b-6 border-emerald-700 font-black text-white rounded-3xl text-lg shadow-md cursor-pointer"
            >
              Pegar Estrelas! ⭐
            </button>
          </div>
        </div>
      )}

      {/* DETAILED FOOD MAGNIFIER OVERLAY (2 TO 4 YEARS ADAPTIVE ENVIRONMENT) */}
      {showToddlerMagnifier && toddlerMagnifierFood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-orange-150/85 backdrop-blur-md text-center">
          <div className="bg-white rounded-[45px] p-8 max-w-md w-full border-8 border-orange-300 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-orange-100 text-orange-800 text-[10px] uppercase font-black px-3 py-1 rounded-full">
                🔎 Lupa Mágica do Bebê
              </span>
              <button 
                onClick={() => { playSoundEffect('jump'); setShowToddlerMagnifier(false); }}
                className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-orange-50 rounded-[45px] p-6 mb-6 border-4 border-dashed border-orange-200">
              <span className="text-9xl block animate-bounce my-2">{toddlerMagnifierFood.imagePlaceholder}</span>
            </div>

            <h3 className="text-4xl font-black text-slate-800 tracking-tight mb-2">
              {toddlerMagnifierFood.foodName}
            </h3>

            <p className="text-sm text-gray-500 font-semibold mb-6">
              {PROGRESS_STEPS.find(s => s.level === toddlerMagnifierFood.currentLevel)?.happyPrompt || 'Vamos dar um belo aceno!'}
            </p>

            {/* Simple chunky progression triggers */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                onClick={() => {
                  const targetLvl = Math.min(9, toddlerMagnifierFood.currentLevel + 1);
                  handleAdvanceStep(toddlerMagnifierFood.id, targetLvl);
                  setShowToddlerMagnifier(false);
                }}
                className="py-4 bg-emerald-500 text-white rounded-3xl border-b-6 border-emerald-700 font-black text-base shadow-sm"
              >
                Já Consigo! 🍉
              </button>
              <button
                onClick={() => {
                  playSoundEffect('jump');
                  triggerMascotSpeak(`Que lindo que você olhou para o alimento hoje amiguinho! Continue assim no seu tempo.`);
                  setShowToddlerMagnifier(false);
                }}
                className="py-4 bg-slate-100 text-slate-700 rounded-3xl font-black text-xs"
              >
                Apenas olhar 🧸
              </button>
            </div>

            <div className="p-3 bg-amber-50 rounded-2xl flex gap-1 items-start text-left text-[11px] text-amber-900 leading-normal font-semibold">
              <span>💡</span>
              <span>
                Para idade de 2 a 4 anos, a mera exploração visual ou táctil com um dedo já doará 100% dos estímulos positivos pretendidos! Nunca insista em mastigação forçada.
              </span>
            </div>
          </div>
        </div>
      )}

      {/* FULL SCREEN INTERACTIVE RECIPE COOKING SIMULATOR (Ages 2 to 10 Games) */}
      {showRecipeModal && activeRecipeForInteractivity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-indigo-150/85 backdrop-blur-md overflow-y-auto">
          <div className="bg-white rounded-[45px] p-6 max-w-2xl w-full border-8 border-indigo-300 shadow-2xl my-8">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-indigo-100 text-indigo-900 text-xs uppercase font-black px-4 py-1.5 rounded-full flex items-center gap-1.5">
                🍳 Cozinha Mágica do Mestre Cuca
              </span>
              <button 
                onClick={() => { playSoundEffect('jump'); setShowRecipeModal(false); setActiveRecipeForInteractivity(null); }}
                className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-full flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center mb-6">
              <span className="text-7xl block animate-bounce mb-2">🥣</span>
              <h3 className="text-3xl font-black text-slate-800 tracking-tight">
                {activeRecipeForInteractivity.title}
              </h3>
              <p className="text-xs text-gray-400 font-bold max-w-md mx-auto leading-normal mt-1">
                {activeRecipeForInteractivity.description}
              </p>
            </div>

            {/* Interactive ingredient board */}
            <div className="bg-indigo-50/40 rounded-3xl p-5 border-2 border-dashed border-indigo-200 mb-6">
              <h4 className="text-sm font-black text-indigo-950 mb-3 text-center uppercase tracking-wide">
                🛒 Passo 1: Toque para Descobrir os Ingredientes!
              </h4>
              <p className="text-xs text-gray-550 leading-normal text-center mb-4 font-semibold">
                Toque em cada ingrediente para ouvir sua história e segredos de textura. Juntos vamos preparar um prato maravilhoso!
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {activeRecipeForInteractivity.ingredients.map((ing, i) => {
                  const isTouched = touchedIngredients[ing];
                  // Extract emoji if present using a regex, or default to general food emoji
                  const matchEmoji = ing.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]|\p{Emoji}/gu);
                  const emoji = matchEmoji ? matchEmoji[0] : '🥕';
                  const cleanName = ing.replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|\p{Emoji}/gu, '').trim();

                  return (
                    <button
                      key={i}
                      onClick={() => {
                        playSoundEffect('coin');
                        setTouchedIngredients(prev => ({ ...prev, [ing]: true }));
                        
                        // Speak specific sensory phrase encouraging autonomy!
                        let phrase = `Isso mesmo! ${cleanName}! `;
                        if (cleanName.toLowerCase().includes('banana')) phrase += 'A banana é bem docinha, macia e fofa ao toque!';
                        else if (cleanName.toLowerCase().includes('morango')) phrase += 'O morango é vermelho, azedinho e cheio de sementinhas!';
                        else if (cleanName.toLowerCase().includes('cacau') || cleanName.toLowerCase().includes('chocolate')) phrase += 'O cacau é perfumado e deixa tudo com gosto de festa!';
                        else if (cleanName.toLowerCase().includes('cenoura')) phrase += 'A cenoura faz clac-croc bem crocante!';
                        else if (cleanName.toLowerCase().includes('pipoca') || cleanName.toLowerCase().includes('milho')) phrase += 'A pipoca pula alto e é super crocante!';
                        else if (cleanName.toLowerCase().includes('brócolis')) phrase += 'O brócolis parece um pequeno dinossauro verde!';
                        else if (cleanName.toLowerCase().includes('batata')) phrase += 'A batata é quentinha, macia e muito confortante!';
                        else if (cleanName.toLowerCase().includes('iogurte') || cleanName.toLowerCase().includes('leite') || cleanName.toLowerCase().includes('creme')) phrase += 'Isso é cremoso igual um abraço de nuvem!';
                        else phrase += 'Um ingrediente saudável e cheio de energia para o seu corpinho!';
                        
                        triggerMascotSpeak(`${phrase} Toque e sinta com carinho amiguinho!`);
                      }}
                      className={`p-3 rounded-2xl border-3 flex flex-col items-center justify-center text-center transition-all cursor-pointer select-none active:scale-95 ${
                        isTouched 
                          ? 'bg-emerald-50 border-emerald-400 font-extrabold text-emerald-950 scale-102 shadow-xs' 
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <span className="text-4xl block mb-1.5">{emoji}</span>
                      <span className="text-[11px] leading-tight font-black">{cleanName}</span>
                      <div className="mt-1.5 flex items-center gap-1">
                        {isTouched ? (
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-black px-1.5 py-0.5 rounded-md">✓ Pronto!</span>
                        ) : (
                          <span className="text-[8px] bg-slate-100 text-slate-500 font-bold px-1.5 py-0.5 rounded-md">Toque</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step-by-Step interactive guide */}
            <div className="bg-amber-50/40 rounded-3xl p-5 border-2 border-amber-200 mb-6">
              <h4 className="text-sm font-black text-amber-950 mb-3 text-center uppercase tracking-wide">
                🧑‍🍳 Passo 2: Como Preparar (Visual & Simples)
              </h4>
              <div className="space-y-2.5">
                {activeRecipeForInteractivity.steps.map((st, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-left text-xs text-stone-700 leading-normal font-semibold">
                    <span className="w-5 h-5 bg-amber-200 text-amber-900 rounded-full flex items-center justify-center font-black text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{st}</span>
                  </div>
                ))}
              </div>

              {/* Sensory exploration hint for safety */}
              <div className="mt-4 p-3 bg-indigo-50/30 rounded-2xl border border-indigo-100 text-[10px] text-indigo-900 font-semibold leading-relaxed flex items-start gap-1">
                <span>💡</span>
                <span>
                  <strong>Dica Sensorial Piculinho:</strong> {activeRecipeForInteractivity.sensoryTips} Substituição APLV: {activeRecipeForInteractivity.substitutions[0]}.
                </span>
              </div>
            </div>

            {/* Check if all ingredients touched */}
            {(() => {
              const allIngredientsTouched = activeRecipeForInteractivity.ingredients.every(ing => touchedIngredients[ing]);
              return (
                <div className="space-y-3">
                  {allIngredientsTouched ? (
                    <button
                      onClick={() => handleCompleteRecipeInteractivity(activeRecipeForInteractivity)}
                      className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 border-b-6 border-emerald-700 font-black text-white rounded-3xl text-lg shadow-md cursor-pointer transition-transform active:scale-95 animate-bounce"
                    >
                      Terminar Receita Mágica! 🏆✨
                    </button>
                  ) : (
                    <div className="p-3 bg-red-50 rounded-2xl border border-red-100 text-[11px] text-red-800 font-bold text-center">
                      🔒 Explore e toque em TODOS os ingredientes acima para liberar o prato mágico! Consegue encontrar todos?
                    </div>
                  )}

                  <button
                    onClick={() => { playSoundEffect('jump'); setShowRecipeModal(false); setActiveRecipeForInteractivity(null); }}
                    className="w-full py-2 text-slate-400 font-black text-xs hover:text-slate-600 transition-colors"
                  >
                    Voltar para Cozinha
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* TOP COMPANION ACTION HEADER */}
      <nav className="h-20 bg-white border-b-4 border-slate-100 flex items-center justify-between px-4 sm:px-8 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div 
            onClick={() => playSoundEffect('roar')}
            className="w-12 h-12 bg-orange-100 border-2 border-orange-300 rounded-full flex items-center justify-center text-3xl cursor-pointer hover:scale-105 transition-transform"
          >
            {themeStyle.emoji}
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#FF6B6B] tracking-tight leading-none flex items-center gap-1.5">
              <span>piculinho</span>
              <span className="text-[10px] pl-1 font-black bg-emerald-100 text-emerald-800 rounded-md py-0.5 px-1.5 uppercase tracking-widest block">
                {currentProfile.ageYears <= 4 ? '👶 Bebê' : currentProfile.ageYears <= 7 ? '🧒 Interativo' : '🎮 Gamer'}
              </span>
            </h1>
            <p className="text-[10px] text-gray-400 font-semibold">Copa Alimentar Saudável do {themeStyle.avatar}</p>
          </div>
        </div>

        {/* Action Widgets */}
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="bg-[#FFF9F2] border-2 border-orange-100 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-2xs font-black text-sm text-slate-800">
            <span className="text-lg">⭐</span>
            <span>{currentProfile.points}</span>
            <span className="text-[10px] text-gray-400 font-normal">pts</span>
          </div>

          <button 
            onClick={handleMomModePrompt}
            className={`py-2.5 px-4 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer ${
              isMomModeActive 
                ? 'bg-[#FF6B6B] text-white border-b-4 border-rose-800' 
                : 'bg-indigo-500 hover:bg-indigo-600 border-b-4 border-indigo-700 text-white'
            }`}
          >
            {isMomModeActive ? <CheckCircle className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span className="hidden sm:inline">{isMomModeActive ? 'Modo Mãe Ativo' : 'Área da Mãe'}</span>
            <span className="sm:hidden">{isMomModeActive ? '✓Mãe' : '🔒Mãe'}</span>
          </button>
        </div>
      </nav>

      {/* UNLOCKED PARENT SECURITY COMPONENT (PIN GATE) */}
      {showMomPinModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-[40px] p-6 max-w-sm w-full border-4 border-stone-200 text-center shadow-xl">
            <span className="text-4xl block mb-2">🔒</span>
            <h3 className="text-lg font-black text-slate-800">Apenas para a Mãe ou Responsável</h3>
            <p className="text-xs text-gray-500 mt-1 mb-4 leading-normal">
              Esta seção bloqueia logs e parametrizações clínicas clínicas. Insira o PIN de segurança para avançar.
            </p>

            <div className="space-y-3">
              <input
                type="password"
                maxLength={4}
                value={momPinInput}
                onChange={(e) => setMomPinInput(e.target.value)}
                placeholder="Insira o PIN 1234"
                className="w-full text-center tracking-widest text-xl py-3.5 bg-slate-50 border-2 rounded-2xl focus:outline-hidden focus:border-indigo-400 font-black text-slate-800"
              />
              
              {momPinError && (
                <p className="text-xs text-rose-500 font-black">DICA: use o PIN de teste <strong className="font-black">1234</strong></p>
              )}

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowMomPinModal(false)}
                  className="flex-1 py-3 bg-slate-100 rounded-2xl font-bold text-xs"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleVerifyPin}
                  className="flex-1 py-3 bg-indigo-500 text-white font-black rounded-2xl text-xs shadow-md border-b-4 border-indigo-700"
                >
                  Acessar Seção
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CORE FRAMEWORK WORKSPACE */}
      {!isMomModeActive ? (
        
        /* 1) KIDS INTERACTIVE WORKSPACE (CHILD MODE) */
        <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col lg:flex-row gap-6">
          
          {/* THEMED CHARACTER COMPANION RAIL (Mascot Sideboard) */}
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            
            {/* MASCOT DIALOG CORE BOX (Speaking simulation & anims) */}
            <div className={`bg-white rounded-[45px] p-6 border-4 ${themeStyle.accent} flex flex-col items-center justify-center shadow-lg relative overflow-hidden text-center`}>
              <div className="absolute top-0 inset-x-0 h-16 bg-linear-to-b from-orange-50/50 to-transparent"></div>
              
              {/* SYNCHRONISED VIBRATING CHARACTER FACE */}
              <div 
                onClick={handleMascotInteract}
                className="relative group cursor-pointer mb-4 hover:scale-105 transition-transform z-10"
              >
                <div className={`w-36 h-36 bg-[#FFF9F2] border-4 ${themeStyle.accent} rounded-full flex items-center justify-center text-8xl shadow-inner relative ${isMascotSpeaking ? 'animate-bounce scale-y-110 rotate-3' : 'animate-wiggle'}`}>
                  {themeStyle.emoji}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#FFD3B6] border-2 border-[#FFA07A] font-black text-[10px] px-3 py-1 rounded-full text-slate-800">
                  NÍVEL {currentProfile.level}
                </div>
              </div>

              {/* DIALOG BUBBLE CARTOON */}
              <div className="relative bg-[#FFF9F2] border-3 border-orange-100 rounded-[30px] p-4 font-bold text-xs text-slate-700 leading-relaxed w-full">
                {/* Carrot arrow pointing up */}
                <div className="absolute -top-3 left-[48%] w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[10px] border-b-[#FFF9F2]"></div>
                <p className="font-black italic">"{mascotBubbleText}"</p>
              </div>

              {/* INTERACTION ACTION BUTTON */}
              <button
                onClick={handleMascotInteract}
                className="w-full mt-4 py-3 bg-orange-100 hover:bg-orange-200/80 rounded-2xl font-black text-xs text-amber-950 flex items-center justify-center gap-1 border-b-4 border-orange-300"
              >
                🎙️ Conversar com {themeStyle.avatar}!
              </button>

              {/* Character switcher subrail */}
              <div className="mt-4 w-full pt-4 border-t border-dashed border-stone-200">
                <span className="block text-[10px] uppercase font-black tracking-wider text-slate-400 mb-2">Quem vai comer com você?</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['dinossauro', 'carrinho', 'princesa', 'animal', 'espaco', 'fazendinha', 'superheroi', 'monstrinho'] as ThemeType[]).map((thm) => (
                    <button
                      key={thm}
                      onClick={() => handleThemeChange(thm)}
                      className={`h-10 rounded-xl flex items-center justify-center text-xl border transition-all ${
                        themeKey === thm 
                          ? 'bg-yellow-200 border-yellow-400 scale-105 shadow-2xs' 
                          : 'bg-stone-50 hover:bg-stone-100 border-stone-200'
                      }`}
                      title={thm}
                    >
                      {THEME_STYLES[thm].emoji}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* SOUNDTRACK RADIO & ACCESSIBILITY SWITCHER MODAL PANEL - EVOLVED WITH YOUTUBE AND SPOTIFY INTEGRATION */}
            <div className="bg-white rounded-[32px] p-6 border-4 border-[#FFA07A] shadow-md flex flex-col gap-5">
              
              <RadioPlayer onBgmStop={() => setBgmEnabled(false)} />

              {/* SENSORY FRIENDLY TOGGLES */}
              <div className="pt-4 border-t border-dashed border-stone-200 flex flex-col gap-2">
                <span className="text-[9px] uppercase font-bold text-gray-400">Acessibilidade Pediátrica Autismo</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      playSoundEffect('coin');
                      setIsSensoryFriendly(!isSensoryFriendly);
                      // Turn bgm/players off when sensory sensitive
                      if (!isSensoryFriendly) {
                        setBgmEnabled(false);
                      }
                    }}
                    className={`flex-1 py-2.5 px-3 rounded-xl border font-bold text-[10px] transition-all cursor-pointer ${
                      isSensoryFriendly 
                        ? 'bg-[#A8E6CF] text-emerald-900 border-[#56B994]' 
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-stone-50'
                    }`}
                  >
                    🍃 {isSensoryFriendly ? 'Silenciosa / Baixo Estímulo (Ativo)' : 'Modo Baixo Estímulo'}
                  </button>
                  <button
                    onClick={() => {
                      setSoundEnabled(!soundEnabled);
                    }}
                    className={`py-2 px-3 rounded-xl border font-bold text-xs cursor-pointer ${soundEnabled ? 'bg-orange-50 text-orange-900 border-orange-200' : 'bg-stone-100 text-stone-400 border-dashed'}`}
                    title="Mudo geral"
                  >
                    {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* ACTIVE ADAPTED APP SECTIONS */}
          <div className="flex-1 flex flex-col gap-6">
            
            {/* SUBTAB BAR INFANTIL */}
            <div className="flex border-4 border-slate-100 rounded-2xl bg-slate-50/50 p-1">
              <button 
                onClick={() => { playSoundEffect('coin'); setActiveTab('home'); }}
                className={`flex-1 py-3 text-sm font-black text-center rounded-xl transition-all ${activeTab === 'home' ? 'bg-[#FF8B94] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🏠 Brincadeiras
              </button>
              <button 
                onClick={() => { playSoundEffect('coin'); setActiveTab('mission'); }}
                className={`flex-1 py-3 text-sm font-black text-center rounded-xl transition-all ${activeTab === 'mission' ? 'bg-[#56B994] text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🛤️ Missão Alimento
              </button>
              <button 
                onClick={() => { playSoundEffect('coin'); setActiveTab('stickers'); }}
                className={`flex-1 py-3 text-sm font-black text-center rounded-xl transition-all ${activeTab === 'stickers' ? 'bg-amber-400 text-amber-950 shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🎨 Álbum
              </button>
              <button 
                onClick={() => { playSoundEffect('coin'); setActiveTab('recipes'); }}
                className={`flex-1 py-3 text-sm font-black text-center rounded-xl transition-all ${activeTab === 'recipes' ? 'bg-indigo-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-50'}`}
              >
                🥗 Cozinha Lúdica
              </button>
            </div>

            {/* TAB CONTENT */}

            {/* A: BRINCADEIRAS (HOME) */}
            {activeTab === 'home' && (
              <div className="space-y-6">
                
                {/* NHAM MATCH PAIRING GAME BOARD */}
                <div className="bg-white rounded-[45px] border-4 border-[#B8C0FF] p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#B8C0FF]/15 rounded-full blur-xl"></div>
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b-2 border-[#EBF5EE] pb-4 mb-4">
                    <div>
                      <span className="bg-[#B8C0FF] text-blue-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                        Jogo Terapêutico de Reconhecimento
                      </span>
                      <h3 className="text-2xl font-black text-slate-800 mt-1">Nham Nham Match! 🍿</h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="bg-orange-50 border border-orange-200 px-3.5 py-1 rounded-full text-xs font-black text-orange-600">
                        🔋 {matchGameScore} pts
                      </span>
                      <button 
                        onClick={() => { playSoundEffect('jump'); startMatchGame(); }}
                        className="py-1 px-2.5 bg-slate-100 hover:bg-slate-200 text-[10px] font-black rounded-lg text-slate-600"
                      >
                        Reiniciar 🔄
                      </button>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-slate-600 text-center mb-4 italic">
                    "{nhamMessage}"
                  </p>

                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 max-w-lg mx-auto">
                    {matchCards.map((card) => (
                      <button
                        key={card.id}
                        disabled={card.matched}
                        onClick={() => handleCardClick(card.id)}
                        className={`aspect-square rounded-2xl text-3xl flex items-center justify-center transition-all duration-300 transform active:scale-95 border-b-4 ${
                          card.matched 
                            ? 'bg-emerald-50 border-emerald-300 opacity-40 cursor-default' 
                            : card.selected 
                              ? 'bg-amber-100 border-amber-400 rotate-6 scale-105' 
                              : 'bg-stone-50 hover:bg-stone-100 border-stone-300 shadow-sm cursor-pointer'
                        }`}
                      >
                        {card.matched || card.selected ? card.symbol : '❓'}
                      </button>
                    ))}
                  </div>

                  <div className="mt-5 p-3.5 bg-stone-50 rounded-2xl border flex items-start gap-2.5 text-xs text-slate-500 font-semibold leading-normal">
                    <span className="text-base select-none">💡</span>
                    <span>
                      <strong>Pareamento de Estímulo Semelhante:</strong> É uma instrução clínica clássica de VB-MAPP. Jogar com as formas de comidinhas fofas quebra a rejeição visual preliminar da criança antes da janta!
                    </span>
                  </div>

                </div>

                {/* ADAPTATIVE LANDING WORKSPACE (DIFFERENCE ACCORDING TO BRACKET) */}
                <div className="bg-white rounded-[40px] border-4 border-[#A8E6CF] p-6 shadow-md">
                  
                  <div className="flex justify-between items-center pb-3 border-b-2 border-slate-50 mb-4">
                    <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5 leading-none">
                      <span>🎨</span>
                      <span>Selecione para Explorar</span>
                    </h3>
                    <span className="text-[10px] font-black bg-emerald-50 text-emerald-800 py-1 px-2.5 rounded-full uppercase">
                      Adaptado para {currentProfile.ageYears} {currentProfile.ageYears === 1 ? 'ano' : 'anos'}
                    </span>
                  </div>

                  {/* MULTI-CATEGORY SENSORIAL FILTERS HEADER */}
                  <div className="mb-6">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Filtrar por Categoria Alimentar:</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { id: 'frutas', label: 'Frutas', emoji: '🍎', color: 'hover:bg-red-50 hover:border-red-300 text-red-800' },
                        { id: 'verduras', label: 'Verduras', emoji: '🥦', color: 'hover:bg-green-50 hover:border-green-300 text-green-800' },
                        { id: 'legumes', label: 'Legumes', emoji: '🥕', color: 'hover:bg-orange-50 hover:border-orange-300 text-orange-800' },
                        { id: 'cafe_da_manha', label: 'Café da Manhã', emoji: '🍞', color: 'hover:bg-amber-55 hover:border-amber-300 text-amber-900' },
                        { id: 'almoco', label: 'Almoço', emoji: '🍲', color: 'hover:bg-blue-50 hover:border-blue-300 text-blue-800' },
                        { id: 'bebidas', label: 'Bebidas', emoji: '🥤', color: 'hover:bg-sky-50 hover:border-sky-300 text-sky-800' },
                        { id: 'jantar', label: 'Jantar', emoji: '🍛', color: 'hover:bg-purple-50 hover:border-purple-300 text-purple-800' },
                        { id: 'lanches', label: 'Lanches', emoji: '🍪', color: 'hover:bg-stone-50 hover:border-stone-300 text-stone-800' },
                        { id: 'sobremesas', label: 'Sobremesas', emoji: '🍓', color: 'hover:bg-pink-50 hover:border-pink-300 text-pink-800' },
                      ].map((cat) => {
                        const isSel = selectedFoodCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            onClick={() => { playSoundEffect('jump'); setSelectedFoodCategory(cat.id); }}
                            className={`px-3 py-2 rounded-full text-xs font-black border-2 flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer ${isSel ? 'bg-indigo-100 border-indigo-400 text-indigo-950 scale-102 shadow-xs' : 'bg-white border-stone-200 text-slate-700 ' + cat.color}`}
                          >
                            <span>{cat.emoji}</span>
                            <span>{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* AGE ADAPTIVE EXPOSITION WORKSPACE */}
                  {kidAge <= 4 ? (
                    /* AGE BRAKE 1: 2 to 4 years - Toddler sensory touch blocks */
                    <div className="space-y-4">
                      <p className="text-xs text-slate-500 font-bold leading-normal">
                        Toque em qualquer comidinha para abrir a Lupa Mágica do Bebê com imagens gigantes, sons e incentivos de voz simpáticos:
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {activeFoodProgress.filter(food => food.category === selectedFoodCategory).map((food) => (
                          <button
                            key={food.id}
                            onClick={() => triggerToddlerFoodMagnifier(food)}
                            className="p-5 rounded-[38px] bg-[#FFFBF0] hover:bg-[#FFF6D9] border-4 border-[#FFA07A] flex flex-col items-center justify-center transition-transform active:scale-95 cursor-pointer shadow-xs group relative overflow-hidden"
                          >
                            <span className="text-6xl group-hover:scale-115 transition-transform duration-200 block mb-2">{food.imagePlaceholder}</span>
                            <span className="block font-black text-sm text-slate-800 text-center">{food.foodName}</span>
                            <div className="mt-2 bg-emerald-400 text-white font-black text-[9px] px-2.5 py-0.5 rounded-full">
                              Degrau {food.currentLevel}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : kidAge <= 7 ? (
                    /* AGE BRAKE 2: 5 To 7 years - Active checklist mission cards */
                    <div className="space-y-4">
                      <p className="text-xs text-slate-500 font-bold">
                        Selecione seu alimento na mesa e comece mini-tarefas do diário heróico:
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {activeFoodProgress.filter(food => food.category === selectedFoodCategory).map((p) => {
                          const isSel = selectedFoodForJourney.id === p.id;
                          return (
                            <button
                              key={p.id}
                              onClick={() => { playSoundEffect('jump'); setSelectedFoodForJourney(p); }}
                              className={`p-4 rounded-3xl border-3 text-left transition-all cursor-pointer ${isSel ? 'bg-indigo-50/50 border-indigo-400 font-black' : 'bg-white border-stone-100'}`}
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-4xl">{p.imagePlaceholder}</span>
                                <span className="text-[9px] bg-indigo-100 text-indigo-900 rounded px-1.5 py-0.5 font-bold">Lvl {p.currentLevel}</span>
                              </div>
                              <span className="block font-black text-xs text-slate-800 truncate">{p.foodName}</span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="bg-indigo-50/50 p-4 rounded-3xl border border-indigo-150 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-black text-indigo-950">Atalho rápido para Exposição:</p>
                          <p className="text-gray-500 font-medium">Você quer avançar os degraus de dessensibilização do(a) <strong>{selectedFoodForJourney.foodName}</strong>?</p>
                        </div>
                        <button
                          onClick={() => setActiveTab('mission')}
                          className="py-2.5 px-4 bg-indigo-500 text-white font-black rounded-2xl flex items-center gap-1 shadow-sm shrink-0 border-b-4 border-indigo-700 active:scale-95"
                        >
                          <span>Iniciar Missão! 🛤️</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* AGE BRAKE 3: 8 To 10 years - Checklist grids & self-evaluation loggers */
                    <div className="space-y-4">
                      <p className="text-xs text-slate-500 font-extrabold text-slate-600">
                        Nível de Autonomia Avançado: Avalie suas conquistas alimentares diárias e registre pontuações completas abaixo.
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {activeFoodProgress.filter(food => food.category === selectedFoodCategory).slice(0, 4).map((food) => (
                          <div key={food.id} className="bg-stone-50/75 p-4 rounded-3xl border border-stone-200">
                            <span className="text-4xl block mb-1">{food.imagePlaceholder}</span>
                            <h4 className="font-extrabold text-slate-800 text-sm">{food.foodName}</h4>
                            
                            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] font-black">
                              <button 
                                onClick={() => handleAdvanceStep(food.id, 2)}
                                className={`p-2 rounded-xl text-center cursor-pointer ${food.currentLevel >= 2 ? 'bg-green-150 border border-green-300' : 'bg-white'}`}
                              >
                                Tocar 🖐️ {food.currentLevel >= 2 ? '✓' : ''}
                              </button>
                              <button 
                                onClick={() => handleAdvanceStep(food.id, 4)}
                                className={`p-2 rounded-xl text-center cursor-pointer ${food.currentLevel >= 4 ? 'bg-green-150 border border-green-300' : 'bg-white'}`}
                              >
                                Cheirar 👃 {food.currentLevel >= 4 ? '✓' : ''}
                              </button>
                              <button 
                                onClick={() => handleAdvanceStep(food.id, 7)}
                                className={`p-2 rounded-xl text-center cursor-pointer ${food.currentLevel >= 7 ? 'bg-green-150 border border-green-300' : 'bg-white'}`}
                              >
                                Provar 👅 {food.currentLevel >= 7 ? '✓' : ''}
                              </button>
                              <button 
                                onClick={() => handleAdvanceStep(food.id, 9)}
                                className={`p-2 rounded-xl text-center cursor-pointer ${food.currentLevel >= 9 ? 'bg-green-150 border border-green-300' : 'bg-white'}`}
                              >
                                Comer 🦷 {food.currentLevel >= 9 ? '✓' : ''}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* B: MISSION ROADMAP (🛤️) */}
            {activeTab === 'mission' && (
              <div className="space-y-6">
                
                {/* 1) ACTIVE FOOD MAP HEADER */}
                <div className="bg-white rounded-[40px] border-4 border-[#B8C0FF] p-5 flex flex-col shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#B8C0FF_1px,transparent_1px)] [background-size:20px_20px] opacity-10"></div>
                  
                  <div className="flex justify-between items-center pb-2.5 border-b border-indigo-100 mb-4 z-10">
                    <h3 className="text-xs font-black text-rose-500 uppercase tracking-widest">
                      Jornada do Degrau Alimentar (Olhar ➡️ Comer)
                    </h3>
                    <span className="text-[11px] text-slate-700 font-extrabold bg-[#FFF9F2] px-3.5 py-1 rounded-full border border-indigo-200">
                      Alvo Ativo: {selectedFoodForJourney.imagePlaceholder} {selectedFoodForJourney.foodName}
                    </span>
                  </div>

                  {/* Horizontal Scroll Map of steps */}
                  <div className="flex gap-2.5 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-indigo-200 z-10 px-1">
                    {PROGRESS_STEPS.map((step) => {
                      const isCompleted = selectedFoodForJourney.currentLevel >= step.level;
                      const isCurrent = selectedFoodForJourney.currentLevel + 1 === step.level;
                      
                      return (
                        <div 
                          key={step.level}
                          className={`min-w-[120px] flex-1 p-3 rounded-2xl border-2 text-center transition-all ${
                            isCompleted 
                              ? 'bg-emerald-50 border-emerald-400' 
                              : isCurrent
                                ? 'bg-amber-50 border-orange-400 scale-105 shadow-md relative animate-pulse'
                                : 'bg-white border-gray-100 opacity-60'
                          }`}
                        >
                          <div className="text-xl mb-1">{step.icon}</div>
                          <span className="block text-[9px] uppercase font-black text-gray-400">Nível {step.level}</span>
                          <span className="block font-black text-[11px] text-slate-800 tracking-tight">{step.label}</span>
                          
                          <div className="mt-2">
                            {isCompleted ? (
                              <span className="text-[10px] text-emerald-600 font-black">✓ OK</span>
                            ) : isCurrent ? (
                              <span className="text-[10px] text-orange-600 font-black animate-pulse">⭐ Alvo</span>
                            ) : (
                              <span className="text-[9px] text-gray-300 font-semibold">Bloq</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2) TARGET EXPOSITION CARD INTERACTIVE BOX */}
                {(() => {
                  const nextLevel = Math.min(9, selectedFoodForJourney.currentLevel + 1);
                  const nextLevelDetails = PROGRESS_STEPS.find(s => s.level === nextLevel) || PROGRESS_STEPS[PROGRESS_STEPS.length - 1];

                  return (
                    <div className="bg-white rounded-[40px] border-4 border-[#FFA07A] p-6 shadow-xl flex flex-col justify-between relative overflow-hidden text-center">
                      <div className="absolute top-3 right-3 bg-orange-100 text-orange-850 px-3.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider">
                        Aventura Ativa
                      </div>

                      <div className="text-center mt-4">
                        <div className="inline-block bg-[#FFF4E6] rounded-full px-5 py-1.5 mb-3">
                          <span className="text-[#E38B5D] font-black text-xs sm:text-sm tracking-wide uppercase">
                            PASSO {nextLevel}: {nextLevelDetails.label}
                          </span>
                        </div>
                        
                        <h3 className="text-2.5xl sm:text-3.5xl font-black text-[#4A4A4A] mb-3 leading-tight px-4">
                          Vamos {nextLevelDetails.label.toLowerCase()} o {selectedFoodForJourney.foodName}?
                        </h3>
                        
                        <p className="text-sm sm:text-base text-gray-400 font-bold mb-6 max-w-lg mx-auto px-4 leading-normal">
                          {nextLevelDetails.description}🧸✨
                        </p>

                        {/* Interactive anim graphic details */}
                        <div className="flex justify-center items-center gap-6 sm:gap-12 my-6">
                          <div className="w-28 h-28 sm:w-36 sm:h-36 bg-orange-50/50 rounded-[35px] flex items-center justify-center text-6xl shadow-lg border-b-6 border-orange-200">
                            {selectedFoodForJourney.imagePlaceholder}
                          </div>
                          
                          <div className="text-3xl text-amber-300 animate-pulse">➡️</div>
                          
                          <div className="w-28 h-28 sm:w-36 sm:h-36 bg-[#FFF9F2] rounded-[35px] flex items-center justify-center text-6xl shadow-lg border-b-6 border-stone-200 animate-wiggle">
                            {nextLevelDetails.icon}
                          </div>
                        </div>
                      </div>

                      {/* Positive feedback triggers */}
                      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm mx-auto w-full">
                        <button
                          onClick={() => handleAdvanceStep(selectedFoodForJourney.id, nextLevel)}
                          className="w-full sm:flex-1 bg-[#56B994] hover:bg-[#48a07f] text-[#FFF] text-lg font-black py-4 px-8 rounded-full shadow-lg hover:scale-103 active:scale-95 transition-all border-b-6 border-emerald-800 cursor-pointer"
                        >
                          CONSEGUI! 🎉
                        </button>
                        <button
                          onClick={() => {
                            playSoundEffect('jump');
                            const fallbackCue = `Tudo bem capitão! Tentamos depois! O importante é nos divertirmos!`;
                            triggerMascotSpeak(fallbackCue);
                          }}
                          className="w-full sm:w-auto bg-stone-100 hover:bg-stone-200 text-stone-550 text-xs font-black py-3 px-6 rounded-2xl"
                        >
                          Pular por hoje 🧸
                        </button>
                      </div>

                      {/* Pediatric safety tip below card */}
                      <div className="mt-6 border-t border-dashed border-orange-200 pt-3.5 text-left flex gap-2 items-start text-[11px] text-gray-400 leading-normal font-semibold">
                        <span>👩‍👦</span>
                        <p>
                          <strong>DICA DE ABA CLÍNICA:</strong> Se houver mímica facial de aversão ou reflexo involuntário de vômito, reduza imediatamente para o degrau visual e premie com elogios por ele ter tentado aproximar o {selectedFoodForJourney.foodName}!
                        </p>
                      </div>

                    </div>
                  );
                })()}

                {/* CLINICAL SUPPORT ACTIVITIES */}
                <div className="bg-white rounded-[40px] border-4 border-[#DCEDC1] p-6 shadow-md">
                  <h4 className="text-base font-black text-slate-850 mb-3 block">Atividades de Dessensibilização Complementares Clinicas</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {DEFAULT_VBMAPP_ACTIVITIES.map((act) => (
                      <div key={act.id} className="p-4 rounded-3xl bg-[#FFF9F2] border border-orange-100 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="bg-amber-100 text-amber-950 font-black text-[9px] rounded py-0.5 px-2 uppercase">{act.category}</span>
                            <span className="text-[10px] text-emerald-600 font-extrabold">+{act.rewardPoints} estrelas 🌟</span>
                          </div>
                          <h5 className="font-extrabold text-slate-800 text-sm">{act.title}</h5>
                          <p className="text-xs text-slate-550 leading-relaxed mt-1 mb-2.5">{act.description}</p>
                          <p className="text-[10px] text-[indigo-800] bg-indigo-50/50 p-2 rounded-xl font-medium">
                            💡 Instrução: {act.instructionsForMothers}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            triggerRewardSystem(act.rewardPoints, act.title);
                            triggerMascotSpeak(`Uau! Que completada de tarefa maravilhosa amiguinho!`);
                          }}
                          className="mt-3.5 py-1.5 px-3 bg-white hover:bg-emerald-50 text-emerald-600 font-bold border border-emerald-300 rounded-xl text-xs self-end shadow-2xs"
                        >
                          Marcar Conquista! ⭐
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* C: ADESIVOS ALBUM (🎨) */}
            {activeTab === 'stickers' && (
              <div className="bg-white rounded-[40px] border-4 border-[#FFD3B6] p-6 shadow-md space-y-5">
                <div className="text-center max-w-sm mx-auto">
                  <span className="text-4xl text-center block">🎡</span>
                  <h3 className="text-2xl font-black text-slate-800 mt-2">Álbum de Figurinha Piculinho</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Ganhe pontos concluindo pareamentos ou provando novas consistências nutritivas para resgatar cromos colecionáveis dos heróis alimentares!
                  </p>
                </div>

                <div className="bg-orange-50/70 p-3.5 rounded-2xl border border-orange-100 flex justify-between items-center text-xs">
                  <span className="font-black text-amber-950">Seu Saldo: {currentProfile.points} ⭐</span>
                  <span className="text-gray-500 font-extrabold">Colecionados: {INSTALLED_STICKERS.filter(s=>currentProfile.points>=s.unlockedAtPoints).length}/{INSTALLED_STICKERS.length}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
                  {INSTALLED_STICKERS.map((stk) => {
                    const isUnlocked = currentProfile.points >= stk.unlockedAtPoints;
                    return (
                      <div 
                        key={stk.id}
                        className={`p-4 rounded-3xl border-2 text-center flex flex-col justify-between transition-all select-none ${isUnlocked ? 'bg-orange-50/30 border-orange-300 shadow-2xs' : 'bg-slate-50 border-dashed border-slate-200 grayscale opacity-40'}`}
                      >
                        <span className="text-5xl block h-12 my-2">{isUnlocked ? stk.emoji : '🔒'}</span>
                        <div>
                          <span className="block font-black text-xs text-slate-800 truncate">{stk.name}</span>
                          <span className="block text-[8px] text-[#FF6B6B] font-extrabold mt-1">
                            {isUnlocked ? 'Desbloqueado! ✓' : `Requer ${stk.unlockedAtPoints} pts`}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-150 text-[11px] text-emerald-900 font-semibold leading-relaxed">
                  📢 <strong>Terapia de Reforço Físico:</strong> Imprima ou desenhe essas figurinhas liberadas em um cartaz na geladeira da cozinha! A ponte física-digital estimula o orgulho das conquistas da criança.
                </div>
              </div>
            )}

            {/* D: COZINHA LÚDICA RECIPES (🥗) */}
            {activeTab === 'recipes' && (
              <div className="bg-white rounded-[40px] border-4 border-[#B8C0FF] p-6 shadow-md space-y-6">
                <div>
                  <h3 className="text-2xl font-black text-slate-800 flex items-center gap-2">
                    <span>👩‍🍳</span>
                    <span>Cozinha de Papinhas & Receitas Lúdicas</span>
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold leading-tight">Sugestões de lanchinhos terapêuticos customizados por características de sensibilidade sensorial para evitar o gag reflex.</p>
                </div>

                {/* PERSONALIZED REVENUE CARD (RECEITAS PERSONALIZADAS BASED ON PROFILE) */}
                {currentProfile && (
                  <div className="p-5 rounded-3xl bg-amber-50/50 border-4 border-amber-300 relative overflow-hidden">
                    <div className="absolute top-2 right-2 text-xs font-black bg-amber-200 text-amber-900 px-3 py-1 rounded-full animate-pulse">
                      ⭐ Recomendado para {currentProfile.name}
                    </div>

                    <h4 className="font-extrabold text-amber-900 text-sm mb-1.5 flex items-center gap-1.5">
                      <span>🩺</span> Dietoterapia e Prescrição Nutricional Adaptada
                    </h4>
                    <p className="text-xs text-amber-800 leading-normal max-w-xl font-semibold mb-4">
                      Sugestões calculadas baseadas na idade de <strong>{currentProfile.ageYears} anos</strong>, aceitação de texturas e histórico de dessensibilização. Toque em qualquer receita para jogar e preparar de forma divertida:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {DEFAULT_RECIPES.slice(0, 12)
                        // Score or pick specific suitable ones
                        .filter((recipe) => {
                          const age = currentProfile.ageYears;
                          const sens = currentProfile.sensorySensitivities || [];
                          if (sens.includes('crocante') && recipe.category === 'crocante') return true;
                          if (age <= 4 && (recipe.category === 'pastosa' || recipe.category === 'liquida' || recipe.category === 'sensorial')) return true;
                          if (recipe.ingredients.some(i => currentProfile.acceptedFoods.some(af => i.toLowerCase().includes(af.toLowerCase())))) return true;
                          return recipe.hiddenVeggie; // fallback secretly healthy
                        })
                        .slice(0, 2)
                        .map((recipe) => (
                          <div key={`rec-p-${recipe.id}`} className="p-4 rounded-2xl bg-white border-2 border-amber-200 flex flex-col justify-between">
                            <div>
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="bg-emerald-50 text-emerald-800 font-black text-[9px] px-2 py-0.5 rounded uppercase">Alta Compatibilidade ✓</span>
                                <span className="text-[10px] text-gray-400 font-bold">{recipe.prepTimeMinutes} min</span>
                              </div>
                              <h5 className="font-black text-xs text-slate-800">{recipe.title}</h5>
                              
                              <p className="text-[11px] text-amber-800 font-bold italic mt-2 bg-amber-50 rounded-lg p-2 leading-snug">
                                {(() => {
                                  if (currentProfile.sensorySensitivities.includes('crocante') && recipe.category === 'crocante') {
                                    return `🍿 Ideal por ser crocante e de extrema facilidade mecânica para a bochechinha!`;
                                  }
                                  if (currentProfile.ageYears <= 4 && (recipe.category === 'pastosa' || recipe.category === 'liquida')) {
                                    return `🍼 Recomendação de transição cremosa suave, perfeita para Bebês de ${currentProfile.ageYears} anos!`;
                                  }
                                  return `🥦 Perfeito para a introdução lúdica e sensorial gradual sem traumas!`;
                                })()}
                              </p>
                            </div>

                            <button
                              onClick={() => {
                                playSoundEffect('sparkle');
                                setActiveRecipeForInteractivity(recipe);
                                setTouchedIngredients({});
                                setShowRecipeModal(true);
                                triggerMascotSpeak(`Que delícia de prato, amiguinho! Vamos abrir a Cozinha Mágica e preparar ${recipe.title}!`);
                              }}
                              className="mt-3 w-full py-2 bg-[#FFDF7D] hover:bg-[#FCD250] text-[#714E01] border-b-4 border-amber-500 font-black text-xs rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-transform active:scale-95"
                            >
                              <span>Iniciar Preparação Mágica! 🚀</span>
                            </button>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

                {/* RECIPE CLASSIFICATION CATEGORIES BAR */}
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Filtrar Categoria de Receitas:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { id: 'todos', label: 'Todas as Receitas', emoji: '🍽️' },
                      { id: 'crocante', label: 'Crocantes', emoji: '🍿' },
                      { id: 'pastosa', label: 'Pastosas', emoji: '🥣' },
                      { id: 'liquida', label: 'Líquidas', emoji: '🥤' },
                      { id: 'doce_saudavel', label: 'Doces Saudáveis', emoji: '🍓' },
                      { id: 'proteica', label: 'Proteicas', emoji: '🥚' },
                      { id: 'cafe_da_manha', label: 'Café da Manhã', emoji: '🥞' },
                      { id: 'divertida', label: 'Divertidas', emoji: '🚂' },
                      { id: 'sensorial', label: 'Sensoriais', emoji: '🧊' },
                    ].map((cat) => {
                      const isSel = selectedRecipeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => { playSoundEffect('jump'); setSelectedRecipeCategory(cat.id); }}
                          className={`px-3 py-1.5 rounded-full text-xs font-black border-2 flex items-center gap-1 cursor-pointer transition-all duration-150 ${isSel ? 'bg-[#714E01]/10 border-indigo-400 text-indigo-900 scale-102 font-black' : 'bg-white border-stone-200 text-slate-700 hover:bg-slate-50'}`}
                        >
                          <span>{cat.emoji}</span>
                          <span>{cat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* RESPONSIVE FILTERED RECIPES LIST */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {DEFAULT_RECIPES
                    .filter((recipe) => selectedRecipeCategory === 'todos' || recipe.category === selectedRecipeCategory)
                    .map((recipe) => (
                      <div key={recipe.id} className="p-5 rounded-3xl bg-[#FFFBB0]/10 border border-stone-200 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center mb-2.5">
                            <span className="text-[10px] bg-indigo-150 text-indigo-900 rounded py-0.5 px-2.5 font-bold uppercase">Textura {recipe.textureType}</span>
                            <span className="text-[10px] bg-pink-100 text-pink-900 rounded py-0.5 px-2 font-bold">{recipe.difficulty}</span>
                          </div>
                          
                          <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                            <span>👩‍🍳</span>
                            <span>{recipe.title}</span>
                          </h4>
                          <p className="text-xs text-slate-650 leading-normal mt-1 mb-3">{recipe.description}</p>

                          {recipe.hiddenVeggie && (
                            <span className="bg-emerald-50 text-emerald-800 font-black text-[9px] py-1 px-2.5 rounded-lg inline-block mb-3">🥕 Nutritivo Secreto</span>
                          )}

                          <div className="text-xs border-t border-slate-100 pt-2.5">
                            <span className="block font-bold text-slate-700 mb-1">Ingredientes Principais:</span>
                            <ul className="list-disc pl-4 space-y-0.5 text-slate-650 text-[11px]">
                              {recipe.ingredients.slice(0, 3).map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            playSoundEffect('sparkle');
                            setActiveRecipeForInteractivity(recipe);
                            setTouchedIngredients({});
                            setShowRecipeModal(true);
                            triggerMascotSpeak(`Cozinha Mágica ativada! Vamos preparar juntos o delicioso ${recipe.title}!`);
                          }}
                          className="mt-4 w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-black rounded-xl text-xs text-center cursor-pointer shadow-3xs border-b-4 border-indigo-700 transition-transform active:scale-95"
                        >
                          Preparar na Cozinha Mágica! 🚀
                        </button>
                      </div>
                    ))}
                </div>

                <div className="bg-amber-50 p-4 rounded-3xl border border-amber-150 text-[11px] text-amber-900 leading-normal font-semibold">
                  ⚠️ <strong>Alergias e Restrições alimentares (APLV):</strong> Substitua ingredientes lácteos por vegetais como leite de amêndoas ou coco nas receitas lúdicas conforme necessário.
                </div>
              </div>
            )}

          </div>

        </div>

      ) : (
        
        /* 2) RESPONSIBLE / MOTHER MODE (ADMIN DASHBOARD) */
        <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col gap-6 font-sans">
          
          {/* HEADER DASHBOARD BANNER */}
          <div className="bg-indigo-650 rounded-[45px] p-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-xl">
            <div>
              <span className="bg-white/20 text-white rounded-full px-3 py-1 text-xs font-black uppercase tracking-widest leading-none block w-max mb-1">Painel Terapêutico Clínico</span>
              <h2 className="text-2.5xl font-black">Área da Mamãe Piculinho 👩‍👦</h2>
              <p className="text-indigo-200 text-xs font-semibold mt-0.5">Mantenha-se informada sobre as métricas ABA de dessensibilização e pareamento no espectro.</p>
            </div>
            
            <button
              onClick={() => setIsMomModeActive(false)}
              className="py-3 px-6 bg-white text-indigo-900 border-b-4 border-[#B8C0FF] font-black rounded-3xl text-xs active:scale-95 cursor-pointer shadow-md"
            >
              ↩️ Retornar para Jogos do Filho
            </button>
          </div>

          {/* INTERNAL DASHBOARD ROUTING BAR */}
          <div className="flex gap-2 border-b-2 border-slate-100 bg-white p-2 rounded-2xl shadow-3xs">
            <button 
              onClick={() => setMomSubTab('dashboard')}
              className={`flex-1 py-3 px-4 font-black text-xs text-center rounded-xl transition-all ${momSubTab === 'dashboard' ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              📈 Análise de Progressão ABA
            </button>
            <button 
              onClick={() => setMomSubTab('logs')}
              className={`flex-1 py-3 px-4 font-black text-xs text-center rounded-xl transition-all ${momSubTab === 'logs' ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              📔 Diário Sensorial Diário
            </button>
            <button 
              onClick={() => {
                setMomSubTab('ai');
                handleGetAiRecommendation(selectedFoodForJourney);
              }}
              className={`flex-1 py-3 px-4 font-black text-xs text-center rounded-xl transition-all ${momSubTab === 'ai' ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              🧠 Consultar Conselheiro IA Gemini
            </button>
            <button 
              onClick={() => setMomSubTab('edu')}
              className={`flex-1 py-3 px-4 font-black text-xs text-center rounded-xl transition-all ${momSubTab === 'edu' ? 'bg-indigo-100 text-indigo-800' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              📕 Metas & Preparos de Receitas
            </button>
          </div>

          {/* SUBTAB CONTENT */}

          {/* 1. ANALYTICAL ABA DASHBOARD */}
          {momSubTab === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-[32px] p-6 border-3 border-stone-100 shadow-sm md:col-span-2 space-y-4">
                <h3 className="text-base font-black text-slate-800">Mapeamento Alimentar Ativo ({activeFoodProgress.length} Registros)</h3>
                
                <div className="space-y-3">
                  {activeFoodProgress.map((food) => (
                    <div key={food.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl bg-white p-2.5 rounded-2xl border">{food.imagePlaceholder}</span>
                        <div>
                          <span className="font-extrabold text-slate-800 block text-md">{food.foodName}</span>
                          <span className="text-[11px] text-[#FF6B6B] font-extrabold uppercase">Categoria: {food.category}</span>
                        </div>
                      </div>

                      {/* Bar showing 9 levels */}
                      <div className="flex flex-col items-end gap-1.5">
                        <div className="flex gap-0.5 items-center">
                          {Array.from({ length: 9 }).map((_, i) => {
                            const isReached = food.currentLevel >= (i + 1);
                            return (
                              <div 
                                key={i} 
                                className={`w-3.5 h-3.5 rounded-md ${isReached ? 'bg-emerald-500' : 'bg-slate-200'}`} 
                                title={`Nível ${i + 1}`}
                              />
                            );
                          })}
                        </div>
                        <span className="text-[10px] text-gray-500 font-extrabold">Nível {food.currentLevel}/9 - {PROGRESS_STEPS.find(s=>s.level===food.currentLevel)?.label || 'Iniciado'}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Form to append custom foods manually */}
                <div className="p-4 rounded-2xl bg-[#FFF9F2] border border-orange-100 pt-4 mt-6">
                  <h4 className="text-xs font-black uppercase tracking-wider text-amber-950 mb-3 block">Adicionar Alimento para Monitoramento Terapêutico</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      id="custom-food-name"
                      placeholder="Ex: Brócolis cozido, Purê..."
                      className="px-4 py-3 bg-white border border-stone-200 rounded-xl text-xs font-bold text-slate-800"
                    />
                    <select
                      id="custom-food-cat"
                      className="px-4 py-3 bg-white border border-stone-200 rounded-xl text-xs font-extrabold text-[#4A4A4A]"
                    >
                      <option value="frutas">Frutas 🍓</option>
                      <option value="legumes">Legumes / Verduras 🥦</option>
                      <option value="carboidratos">Carboidratos 🥯</option>
                      <option value="proteinas">Proteínas 🍗</option>
                      <option value="outros">Outros 🍽️</option>
                    </select>
                    <button
                      onClick={() => {
                        const nameInp = document.getElementById('custom-food-name') as HTMLInputElement;
                        const catInp = document.getElementById('custom-food-cat') as HTMLSelectElement;
                        if (nameInp && nameInp.value) {
                          handleAddCustomFood(nameInp.value, catInp.value as any);
                          nameInp.value = '';
                        }
                      }}
                      className="py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-xs rounded-xl shadow-md border-b-4 border-indigo-700 block text-center"
                    >
                      Incluir no Filtro
                    </button>
                  </div>
                </div>

              </div>

              {/* SIDE QUICK RECOMMENDATION CARD FROM ABA THEORY */}
              <div className="flex flex-col gap-6">
                
                <div className="bg-white rounded-[32px] p-6 border-3 border-stone-100 shadow-sm space-y-4">
                  <h3 className="text-base font-black text-slate-800">Resumo do Pequeno</h3>
                  <div className="space-y-2 text-xs font-semibold text-slate-600">
                    <p className="flex justify-between border-b pb-1.5 border-dashed border-stone-100">
                      <span>Criança:</span> <strong className="text-slate-800">{currentProfile.name}</strong>
                    </p>
                    <p className="flex justify-between border-b pb-1.5 border-dashed border-stone-100">
                      <span>Idade:</span> <strong className="text-slate-800">{currentProfile.ageYears} Anos e {currentProfile.ageMonths}m</strong>
                    </p>
                    <p className="flex justify-between border-b pb-1.5 border-dashed border-stone-100">
                      <span>Mascote Ativo:</span> <strong className="text-slate-850">{themeStyle.avatar}</strong>
                    </p>
                    <p className="flex justify-between border-b pb-1.5 border-dashed border-stone-100">
                      <span>Sensibilidades:</span> <strong className="text-rose-600 truncate">{currentProfile.sensorySensitivities?.join(', ') || 'Nenhuma'}</strong>
                    </p>
                    <p className="flex justify-between pb-1">
                      <span>E-mail responsável:</span> <strong className="text-slate-800 truncate select-all">{currentProfile.responsibleEmail || 'piculinho@email.com'}</strong>
                    </p>
                  </div>

                  <button
                    onClick={handleSignOut}
                    className="w-full py-2.5 bg-rose-50 border border-rose-200 text-rose-600 rounded-xl font-black text-xs text-center"
                  >
                    Sair da Conta (Trocar E-mail)
                  </button>
                </div>

                <div className="bg-emerald-50 rounded-[32px] p-6 border-2 border-emerald-100 space-y-3">
                  <span className="text-3xl">👨‍⚕️</span>
                  <h4 className="text-sm font-black text-emerald-950 block">Nota do Terapeuta ABA</h4>
                  <p className="text-[11px] text-emerald-900 font-semibold leading-relaxed">
                    Evite ao máximo associar recompensas alimentares com doces açucarados. Oferecer figurinhas virtuais, palmas, e mudar de tema (para dinossauro ou carrinho) constrói motivação intrínseca adequada sem arruinar a regulação de saciedade da criança!
                  </p>
                </div>

              </div>

            </div>
          )}

          {/* 2. MANUAL SENSORY DIARIO SENSORIAL DIARIO */}
          {momSubTab === 'logs' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-[32px] p-6 border-3 border-stone-100 shadow-sm md:col-span-2 space-y-4">
                <h3 className="text-base font-black text-slate-800">Diário Sensorial Registrado</h3>

                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {behaviorLogs.map((log) => (
                    <div key={log.id} className="p-4 bg-stone-50 rounded-2xl border flex flex-col sm:flex-row justify-between gap-3 relative">
                      
                      <button 
                        onClick={() => handleRemoveLog(log.id)}
                        className="absolute top-2.5 right-2 text-stone-300 hover:text-rose-500 font-bold text-xs"
                        title="Deletar log"
                      >
                        <Trash className="w-4 h-4" />
                      </button>

                      <div className="space-y-1">
                        <div className="flex gap-2 items-center">
                          <span className="text-md uppercase font-black bg-stone-200 text-slate-800 px-2.5 py-0.5 rounded-sm text-[9px]">{log.date}</span>
                          <span className={`text-[10px] font-black rounded-full px-2 py-0.5 uppercase ${
                            log.reaction === 'feliz' ? 'bg-emerald-100 text-emerald-800' :
                            log.reaction === 'neutro' ? 'bg-slate-100 text-slate-800' :
                            log.reaction === 'recusa_suave' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                          }`}>
                            Reação: {log.reaction}
                          </span>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-md">{log.foodName}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed italic mt-1 font-semibold">{log.notes}</p>
                      </div>

                      <div className="text-right flex flex-col justify-end shrink-0 sm:text-right border-t sm:border-t-0 border-dashed border-stone-250 pt-2 sm:pt-0">
                        <span className="text-xs text-indigo-500 font-black">Nível Alcançado: {log.levelReached} / 9</span>
                        <span className="text-[10px] text-gray-400 font-bold block mt-0.5">Reforço: {log.reinforcersUsed?.slice(0, 1) || 'Virtual'}</span>
                      </div>
                    </div>
                  ))}

                  {behaviorLogs.length === 0 && (
                    <p className="text-center text-xs text-gray-400 font-bold py-6">Nenhum log inserido ainda. Preencha o diário abaixo!</p>
                  )}
                </div>
              </div>

              {/* MANUAL LOGGER FORM INPUTS */}
              <div className="bg-white rounded-[32px] p-6 border-3 border-stone-100 shadow-sm">
                <h3 className="text-base font-black text-amber-950 mb-3 block">Registrar Visita de Mesa Manual</h3>

                <form onSubmit={handleAddManualLog} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-700 font-black mb-1">Nome do Alimento Alvo</label>
                    <input
                      type="text"
                      required
                      value={newLogFood}
                      onChange={(e) => setNewLogFood(e.target.value)}
                      placeholder="Ex: Pure de batata doce"
                      className="w-full px-3 py-2.5 bg-slate-50 border rounded-xl focus:outline-hidden focus:border-indigo-400 font-bold text-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-black mb-1">Categoria de Nutrição</label>
                    <select
                      value={newLogCategory}
                      onChange={(e) => setNewLogCategory(e.target.value as any)}
                      className="w-full px-2 py-2.5 bg-slate-50 border rounded-xl focus:outline-hidden text-slate-700 font-extrabold"
                    >
                      <option value="frutas">Fruta 🍓</option>
                      <option value="legumes">Legumes 🥦</option>
                      <option value="carboidratos">Carboidratos 🥯</option>
                      <option value="proteinas">Proteínas 🍗</option>
                      <option value="outros">Outros 🍽️</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-black mb-1">Degrau Alcançado Hoje (1 a 9)</label>
                    <select
                      value={newLogTargetLevel}
                      onChange={(e) => setNewLogTargetLevel(Number(e.target.value))}
                      className="w-full px-2 py-2.5 bg-slate-50 border rounded-xl focus:outline-hidden text-slate-700 font-black"
                    >
                      {PROGRESS_STEPS.map(s => (
                        <option value={s.level} key={s.level}>Nível {s.level}: {s.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-black mb-1">Reação Emocional Comportamental</label>
                    <select
                      value={newLogReaction}
                      onChange={(e) => setNewLogReaction(e.target.value as any)}
                      className="w-full px-2 py-2.5 bg-slate-50 border rounded-xl focus:outline-hidden text-slate-700 font-bold"
                    >
                      <option value="feliz">Feliz / Brincalhão 😃</option>
                      <option value="neutro">Neutro / Observador 😐</option>
                      <option value="recusa_suave">Apenas recusou com a cabeça 😕</option>
                      <option value="crise_sensorial">Irritado / Reflexo de vômito (Crise) 😫</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-black mb-1">Observações Clínicas / Sintomas</label>
                    <textarea
                      value={newLogNotes}
                      onChange={(e) => setNewLogNotes(e.target.value)}
                      placeholder="Ex: Tocou o alimento com a colher do dinossauro de forma espontânea!"
                      className="w-full h-16 px-3 py-2 bg-slate-50 border rounded-xl focus:outline-hidden font-medium text-slate-700 resize-none text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs rounded-xl shadow-md border-b-4 border-emerald-700 flex justify-center items-center gap-1.5 cursor-pointer"
                  >
                    <span>Salvar Log diário</span>
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* 3. GEMINI AI RECOMMENDATOR COUNSELOR */}
          {momSubTab === 'ai' && (
            <div className="bg-white rounded-[40px] border-4 border-[#B8C0FF] p-6 shadow-md space-y-6">
              
              <div className="flex justify-between items-start sm:items-center flex-col sm:flex-row gap-3">
                <div>
                  <h3 className="text-xl font-black text-slate-800 flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-indigo-500 animate-pulse" />
                    <span>Mapeamento Inteligente Gemini AI</span>
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold leading-tight">Analisa as sensibilidades sensoriais e propõe micro exposições gradualizadas fofas para {currentProfile.name}.</p>
                </div>

                <div className="flex gap-2">
                  <select
                    id="ai-food-selector"
                    className="px-4 py-2.5 bg-stone-50 rounded-xl font-black border border-stone-200 text-xs text-slate-800"
                    onChange={(e) => {
                      const sel = activeFoodProgress.find(f => f.id === e.target.value);
                      if (sel) {
                        setSelectedFoodForJourney(sel);
                        handleGetAiRecommendation(sel);
                      }
                    }}
                    value={selectedFoodForJourney.id}
                  >
                    {activeFoodProgress.map(f => (
                      <option value={f.id} key={f.id}>{f.imagePlaceholder} {f.foodName}</option>
                    ))}
                  </select>

                  <button
                    onClick={() => handleGetAiRecommendation(selectedFoodForJourney)}
                    disabled={aiLoading}
                    className="py-2.5 px-4 bg-indigo-505 hover:bg-indigo-600 font-black rounded-xl text-xs text-indigo-600 hover:text-indigo-800 border-2 border-indigo-200 animate-pulse active:scale-95"
                  >
                    {aiLoading ? 'Processando...' : 'Reavaliar Alimento 🔬'}
                  </button>
                </div>
              </div>

              {aiLoading ? (
                <div className="p-12 text-center text-slate-400 font-bold space-y-3">
                  <div className="inline-block w-8 h-8 rounded-full border-4 border-dashed border-indigo-500 animate-spin mb-2"></div>
                  <p className="text-sm">Gemini AI está cruzando as sensibilidades sensoriais de {currentProfile.name}...</p>
                  <p className="text-[10px] text-gray-400 font-semibold leading-none">Consultando regras ABA do VB-MAPP e texturas ideais.</p>
                </div>
              ) : aiRecommendation ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
                  
                  {/* Card 1: Advice */}
                  <div className="p-5 rounded-3xl bg-amber-50/50 border-2 border-amber-100 flex flex-col justify-between">
                    <div>
                      <span className="text-3xl">🧸</span>
                      <h4 className="font-extrabold text-amber-950 mt-2 text-sm">Prática de Exposição Gradual</h4>
                      <p className="text-xs text-[#5D4037] mt-2 leading-relaxed font-semibold">{aiRecommendation.advice}</p>
                    </div>
                    <span className="text-[10px] text-amber-900 bg-amber-100/60 p-2 rounded-xl font-bold mt-4 leading-none">Dica de aproximação passiva fofa.</span>
                  </div>

                  {/* Card 2: Recipes */}
                  <div className="p-5 rounded-3xl bg-pink-50/50 border-2 border-pink-100 flex flex-col justify-between">
                    <div>
                      <span className="text-3xl">🥞</span>
                      <h4 className="font-extrabold text-pink-950 mt-2 text-sm">Preparação de Textura Oculatória</h4>
                      <p className="text-xs text-[#5D3754] mt-2 leading-relaxed font-semibold">{aiRecommendation.recipeSuggestion}</p>
                    </div>
                    <span className="text-[10px] text-pink-900 bg-pink-100/60 p-2 rounded-xl font-bold mt-4 leading-none">Ideal para homogêneos.</span>
                  </div>

                  {/* Card 3: Sensory Tips */}
                  <div className="p-5 rounded-3xl bg-emerald-50/50 border-2 border-emerald-100 flex flex-col justify-between">
                    <div>
                      <span className="text-3xl">🔬</span>
                      <h4 className="font-extrabold text-emerald-950 mt-2 text-sm">Sensibilidade e Gag Reflex</h4>
                      <p className="text-xs text-[#375D3F] mt-2 leading-relaxed font-semibold">{aiRecommendation.sensoryTips}</p>
                    </div>
                    <span className="text-[10px] text-emerald-900 bg-emerald-100/60 p-2 rounded-xl font-bold mt-4 leading-none">Orientação para texturas secas/moles.</span>
                  </div>

                </div>
              ) : (
                <p className="text-center text-xs text-gray-500 font-bold py-6">Falha ao carregar aconselhamento Gemini AI preliminar.</p>
              )}

            </div>
          )}

          {/* 4. CLINICAL STEPS EDUCATION */}
          {momSubTab === 'edu' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-white rounded-[32px] p-6 border-3 border-stone-100 shadow-sm md:col-span-2 space-y-5">
                <h3 className="text-base font-black text-indigo-900">Como preparar as Receitas no Passo-Passo</h3>
                
                <div className="space-y-4">
                  {DEFAULT_RECIPES.map((recipe, index) => (
                    <div key={recipe.id} className="p-4 bg-slate-50 border rounded-2xl">
                      <h4 className="font-black text-slate-800 text-sm">{index + 1}. {recipe.title}</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5 mb-2">{recipe.description}</p>
                      
                      <div className="space-y-1 pl-4 text-xs font-semibold text-slate-650">
                        <span className="block font-black text-slate-700 text-[11px] mb-1">Passo de Preparação:</span>
                        {recipe.steps.map((step, idx) => (
                          <div key={idx} className="flex gap-2">
                            <span>{idx + 1}.</span>
                            <p>{step}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 p-2.5 bg-yellow-50 rounded-xl border border-yellow-100 text-[10px] text-amber-900 leading-normal">
                        <strong>Dica Sensorial Clínico:</strong> {recipe.sensoryTips}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-[32px] p-6 border-3 border-stone-100 shadow-sm space-y-4 text-xs">
                <span className="text-3xl select-none block">📚</span>
                <h4 className="font-black text-slate-800 text-sm">Delineamento Pedagógico VB-MAPP</h4>
                <p className="text-slate-500 leading-relaxed font-medium">
                  Este aplicativo baseia-se prioritariamente no marco militar do <strong>VB-MAPP Seção Tolerância</strong>. O objetivo é remover o estresse associado à aproximação física do prato, separando as etapas de dessensibilização em 9 escalas:
                </p>

                <div className="space-y-1.5 pl-2 font-bold text-gray-500">
                  <p>1. Coexistência: Alimento visível na mesa.</p>
                  <p>2. Aproximação: Prato lúdico de brinquedo.</p>
                  <p>3. Toque mecânico com colher do mascote.</p>
                  <p>4. Toque manual de fatia rápida.</p>
                  <p>5. Sentir odor/cheiro de perto.</p>
                  <p>6. Encostar no lábio/bochecha.</p>
                  <p>7. Provar com beijinho simples.</p>
                  <p>8. Lamber em microssabor.</p>
                  <p>9. Mastigação pacífica.</p>
                </div>

                <div className="p-3 bg-red-50 text-rose-800/85 rounded-xl border border-red-100 font-extrabold leading-normal leading-snug">
                  Seja paciente. O cérebro neurodivergente processa os estímulos táteis na boca de forma extrema. A brincadeira quebra essa barreira!
                </div>
              </div>

            </div>
          )}

        </div>
      )}

      {/* RESPONSIBLE FOOTER */}
      <footer className="bg-white border-t-3 border-slate-50 p-6 text-center text-[10px] text-gray-400 mt-12 select-none">
        <p>Piculinho Jornada Alimentar © 2026 • Desenvolvido com carinho para crianças autistas na introdução alimentar.</p>
        <p className="mt-1 font-bold">Orientado por Psicólogos Clínicos com conformidade ABA (Análise do Comportamento Aplicada).</p>
      </footer>

    </div>
  );
}
