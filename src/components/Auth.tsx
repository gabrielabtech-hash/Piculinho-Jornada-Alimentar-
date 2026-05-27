import React, { useState, useEffect } from 'react';
import { ChildProfile, ThemeType } from '../types';
import { audioSynth } from '../audio';
import { 
  User, 
  Sparkles, 
  Wand2, 
  ShieldCheck, 
  Mail, 
  Lock, 
  ChevronRight, 
  ArrowLeft, 
  Heart,
  Baby,
  Smile,
  Gamepad2,
  BookmarkCheck
} from 'lucide-react';

interface AuthProps {
  onRegister: (profile: ChildProfile) => void;
  existingProfiles: ChildProfile[];
  onSelectExisting: (profile: ChildProfile) => void;
}

export default function Auth({ onRegister, existingProfiles, onSelectExisting }: AuthProps) {
  // Authentication states
  const [email, setEmail] = useState(() => localStorage.getItem('piculinho_user_email') || '');
  const [isEmailSubmitted, setIsEmailSubmitted] = useState(() => !!localStorage.getItem('piculinho_user_email'));
  const [magicCode, setMagicCode] = useState('');
  const [codeError, setCodeError] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('piculinho_user_email'));

  // Profiling states
  const [childName, setChildName] = useState('');
  const [ageYears, setAgeYears] = useState(2);
  const [ageMonths, setAgeMonths] = useState(0);
  const [favoriteTheme, setFavoriteTheme] = useState<ThemeType>('dinossauro');
  const [sensitivities, setSensitivities] = useState<string[]>([]);
  const [favoriteFoodsInput, setFavoriteFoodsInput] = useState('');

  // UI step: 'email' | 'code' | 'profiles' | 'create_profile'
  const [currentStep, setCurrentStep] = useState<'email' | 'code' | 'profiles' | 'create_profile'>('email');

  useEffect(() => {
    if (isLoggedIn) {
      // If logged in and there are existing profiles for this email, show profiles launcher
      const emailProfiles = existingProfiles.filter(p => !p.responsibleEmail || p.responsibleEmail.toLowerCase() === email.toLowerCase());
      if (emailProfiles.length > 0) {
        setCurrentStep('profiles');
      } else {
        setCurrentStep('create_profile');
      }
    } else {
      setCurrentStep('email');
    }
  }, [isLoggedIn, existingProfiles, email]);

  const sensitivityOptions = [
    { label: 'Texturas Úmidas / Papas', value: 'liso_umido' },
    { label: 'Crocantes / Secos dão medo', value: 'crocante_aversao' },
    { label: 'Alimentos de cor forte (ex: vermelho)', value: 'cores_rejeicao' },
    { label: 'Cheiro forte / Quente incomoda', value: 'temperatura_cheiro' },
    { label: 'Gag reflex fácil / Seletividade severa', value: 'rejeicao_texturas' },
  ];

  const themes: { value: ThemeType; label: string; icon: string; bg: string }[] = [
    { value: 'dinossauro', label: 'Dinossauro', icon: '🦕', bg: 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800' },
    { value: 'carrinho', label: 'Carrinhos', icon: '🚗', bg: 'bg-sky-100 hover:bg-sky-200 text-sky-800' },
    { value: 'princesa', label: 'Princesas', icon: '👑', bg: 'bg-pink-100 hover:bg-pink-200 text-pink-800' },
    { value: 'animal', label: 'Animais', icon: '🦊', bg: 'bg-green-100 hover:bg-green-200 text-green-800' },
    { value: 'espaco', label: 'Espaço Astro', icon: '🚀', bg: 'bg-violet-100 hover:bg-violet-200 text-violet-800' },
    { value: 'fazendinha', label: 'Fazendinha', icon: '🐥', bg: 'bg-amber-100 hover:bg-amber-200 text-amber-800' },
    { value: 'superheroi', label: 'Super-Heróis', icon: '⚡', bg: 'bg-red-100 hover:bg-red-200 text-red-800' },
    { value: 'monstrinho', label: 'Monstrinhos', icon: '👾', bg: 'bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-800' },
  ];

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    
    audioSynth.playCoin();
    setIsEmailSubmitted(true);
    setCurrentStep('code');
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate real confirmation pin 1234
    if (magicCode === '1234' || magicCode === '4321') {
      audioSynth.playPowerup();
      localStorage.setItem('piculinho_user_email', email);
      setIsLoggedIn(true);
      setCodeError('');
    } else {
      audioSynth.playRoar();
      setCodeError('Código incorreto! Digite o código mágico 1234 para testar.');
    }
  };

  const handleCreateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childName.trim()) return;

    audioSynth.playPowerup();
    
    const initialAdvs = favoriteFoodsInput ? favoriteFoodsInput.split(',').map(s => s.trim()).filter(Boolean) : ['Banana', 'Uva'];

    const newProfile: ChildProfile = {
      id: 'piculinho-' + Date.now(),
      name: childName.trim(),
      ageYears,
      ageMonths,
      sensorySensitivities: sensitivities.length > 0 ? sensitivities : ['Texturas moles'],
      acceptedFoods: initialAdvs,
      refusedFoods: ['Brócolis', 'Cenoura'],
      favoriteTheme: favoriteTheme,
      preferredSound: 'suave',
      favoriteReinforcers: ['Estrela Dourada', 'Moedas do Mestre'],
      points: 25,
      level: 1,
      responsibleEmail: email
    };

    onRegister(newProfile);
  };

  const handleSensitivityToggle = (val: string) => {
    audioSynth.playCoin();
    if (sensitivities.includes(val)) {
      setSensitivities(sensitivities.filter(item => item !== val));
    } else {
      setSensitivities([...sensitivities, val]);
    }
  };

  const handleDisconnect = () => {
    audioSynth.playJump();
    localStorage.removeItem('piculinho_user_email');
    setIsLoggedIn(false);
    setEmail('');
    setIsEmailSubmitted(false);
    setCurrentStep('email');
  };

  // Profiles of this user
  const emailProfiles = existingProfiles.filter(p => !p.responsibleEmail || p.responsibleEmail.toLowerCase() === email.toLowerCase());

  return (
    <div className="min-h-screen py-10 px-4 bg-[#FFF9F2] flex flex-col justify-center items-center font-sans">
      
      {/* Absolute Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-200/40 rounded-full blur-xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-36 h-36 bg-emerald-200/40 rounded-full blur-xl pointer-events-none" />

      <div className="max-w-md w-full bg-white rounded-[40px] shadow-xl overflow-hidden border-4 border-[#FFA07A] relative z-10 transition-all">
        
        {/* DUOLINGO KIDS STYLE HERO TOPPER */}
        <div className="p-8 bg-linear-to-b from-[#FFF4E6] to-white text-center pb-4 relative">
          <div className="inline-block bg-amber-100 text-amber-900 rounded-full px-4 py-1 text-xs font-black shadow-xs tracking-wider uppercase mb-3">
            ❤️ Método Livre de Pressão
          </div>
          <h2 className="text-4xl font-black text-[#FF6B6B] tracking-tight">piculinho</h2>
          <p className="text-gray-500 text-sm font-semibold mt-1">Sua jornada alimentar interativa, divertida & ABA</p>
        </div>

        <div className="px-8 pb-8">
          
          {/* STEP 1: EMAIL CAPTURE */}
          {currentStep === 'email' && (
            <form onSubmit={handleEmailSubmit} className="space-y-6">
              <div className="text-center">
                <p className="text-slate-600 font-bold text-sm">
                  Olá mamãe ou responsável! Digite seu melhor e-mail para conectar e manter o progresso salvo automaticamente.
                </p>
                <div className="mt-2 text-[11px] bg-rose-50 text-rose-700 font-extrabold rounded-xl py-1 px-3 inline-block">
                  Acesso contínuo sem senha para sua facilidade!
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-2">E-mail da Mãe / Responsável</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo@email.com"
                    className="w-full py-4 pl-12 pr-4 bg-[#FFF9F2] rounded-3xl border-3 border-stone-200 focus:outline-hidden focus:border-[#FFA07A] font-bold text-slate-800 transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-3xl bg-[#56B994] hover:bg-[#49a180] text-white font-black text-lg shadow-lg border-b-6 border-emerald-800 active:scale-95 transition-transform duration-100 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Receber Código Mágico</span>
                <ChevronRight className="w-5 h-5 text-emerald-100" />
              </button>
            </form>
          )}

          {/* STEP 2: ENTER CODE */}
          {currentStep === 'code' && (
            <form onSubmit={handleCodeSubmit} className="space-y-6">
              <div className="text-center">
                <div className="inline-flex w-12 h-12 rounded-full bg-orange-100 items-center justify-center text-orange-600 mb-2">
                  <Lock className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-black text-slate-800">Insira o Código Mágico</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Enviamos um código mágico de validação para <strong className="text-slate-700">{email}</strong>.
                </p>
                <div className="mt-2 text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl inline-block">
                  🔑 Ambiente de Teste: o código padrão é <strong className="font-extrabold">1234</strong>
                </div>
              </div>

              <div>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={magicCode}
                  onChange={(e) => setMagicCode(e.target.value)}
                  placeholder="Digite 1234"
                  className="w-full py-4 text-center tracking-widest text-2xl bg-[#FFF9F2] rounded-3xl border-3 border-stone-200 focus:outline-hidden focus:border-[#FFA07A] font-black text-slate-800"
                />
                {codeError && (
                  <p className="text-xs text-rose-500 font-black text-center mt-2 animate-bounce">
                    ⚠️ {codeError}
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => { audioSynth.playJump(); setCurrentStep('email'); }}
                  className="px-4 py-4 rounded-3xl bg-slate-100 hover:bg-slate-200 text-[#4A4A4A] font-bold text-xs"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  className="flex-1 py-4 rounded-3xl bg-[#56B994] hover:bg-[#49a180] text-white font-black text-lg shadow-lg border-b-6 border-emerald-800 active:scale-95 transition-transform duration-100 flex items-center justify-center gap-1 cursor-pointer"
                >
                  Confirmar e Entrar
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: PLAYERS LIST */}
          {currentStep === 'profiles' && (
            <div className="space-y-5">
              <p className="text-slate-600 font-extrabold text-sm text-center">
                Bem-vinda de volta! Escolha o perfil do seu pequeno explorador:
              </p>

              <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                {emailProfiles.map((p) => {
                  const associatedTheme = themes.find(t => t.value === p.favoriteTheme) || themes[0];
                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        audioSynth.playPowerup();
                        audioSynth.playSoftChirp(`Olá ${p.name}! Vamos brincar com o sapo e dinossauro!`);
                        onSelectExisting(p);
                      }}
                      className="w-full text-left p-4 rounded-3xl bg-orange-50/50 hover:bg-orange-100/70 border-3 border-orange-100 hover:border-orange-300 transition-all flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="text-4xl group-hover:scale-115 transition-transform inline-block">
                          {associatedTheme.icon}
                        </span>
                        <div>
                          <h4 className="font-black text-slate-800 text-lg">{p.name} 🎈</h4>
                          <p className="text-xs text-slate-500 font-extrabold">
                            {p.ageYears} {p.ageYears === 1 ? 'ano' : 'anos'} • Nível {p.level || Math.floor(p.points / 100) + 1} • {p.points} estrelas ⭐
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-black bg-white shadow-xs py-2 px-3 rounded-2xl text-rose-500 shrink-0">
                        Entrar ▶️
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-dashed border-stone-200 pt-4 flex gap-2">
                <button
                  onClick={() => { audioSynth.playCoin(); setCurrentStep('create_profile'); }}
                  className="flex-1 py-3.5 px-4 bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-sm rounded-3xl border-b-4 border-amber-600 text-center cursor-pointer shadow-md"
                >
                  ＋ Cadastrar Nova Criança
                </button>
                <button
                  onClick={handleDisconnect}
                  className="py-3.5 px-4 bg-slate-100 hover:bg-slate-200 text-gray-500 font-bold text-xs rounded-3xl"
                >
                  Sair da Conta
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: PROFILING OF NEW CHILD */}
          {currentStep === 'create_profile' && (
            <form onSubmit={handleCreateProfileSubmit} className="space-y-5">
              <div className="bg-orange-50/70 p-4 rounded-3xl border border-orange-100">
                <h3 className="font-black text-slate-800 text-sm flex items-center gap-1">
                  <Baby className="w-4 h-4 text-orange-500" />
                  <span>Configurando novo Perfil</span>
                </h3>
                <p className="text-[11px] text-gray-500 leading-tight">
                  Cadastre uma criança associada ao e-mail <strong className="text-slate-800">{email}</strong>.
                </p>
              </div>

              {/* Child Name */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">👧 Como seu filho(a) gosta de ser chamado?</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    required
                    maxLength={15}
                    value={childName}
                    onChange={(e) => setChildName(e.target.value)}
                    placeholder="Nome ou Apelido"
                    className="w-full py-3.5 pl-12 pr-4 bg-[#FFF9F2] rounded-3xl border-3 border-stone-100 focus:outline-hidden focus:border-[#FFA07A] font-bold text-slate-800 text-sm"
                  />
                </div>
              </div>

              {/* Age select with adaptive text info */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">🎂 Quantos anos ele(a) tem?</label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-[#FFF9F2] rounded-2xl border-2 border-stone-100 flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 font-bold mb-1">Anos</span>
                    <select
                      value={ageYears}
                      onChange={(e) => setAgeYears(Number(e.target.value))}
                      className="bg-transparent font-black text-slate-800 focus:outline-hidden text-lg"
                    >
                      {Array.from({ length: 9 }).map((_, i) => (
                        <option key={i} value={i + 2}>{i + 2} Anos</option>
                      ))}
                    </select>
                  </div>
                  <div className="p-3 bg-[#FFF9F2] rounded-2xl border-2 border-stone-100 flex flex-col items-center">
                    <span className="text-[10px] text-slate-500 font-bold mb-1">Meses adicionais</span>
                    <select
                      value={ageMonths}
                      onChange={(e) => setAgeMonths(Number(e.target.value))}
                      className="bg-transparent font-black text-slate-800 focus:outline-hidden text-lg"
                    >
                      {Array.from({ length: 12 }).map((_, i) => (
                        <option key={i} value={i}>{i} meses</option>
                      ))}
                    </select>
                  </div>
                </div>
                {/* Visual indicator of what profile adaption will take place */}
                <div className="mt-2 text-[10px] font-semibold text-orange-900 bg-orange-50 p-2.5 rounded-xl flex items-start gap-1">
                  <span>💡</span>
                  <span>
                    {ageYears <= 4 && "Modo Simplificado (2 a 4 anos): botões gigantescos, sons automáticos, estímulos baixos e foco total em voz!"}
                    {ageYears >= 5 && ageYears <= 7 && "Modo Missões Interativas (5 a 7 anos): metas estruturadas, desafios e mini-descobertas alimentares."}
                    {ageYears >= 8 && "Modo Autonomia Gamer (8 a 10 anos): foco na gamificação profunda, conquistas, álbum de adesivos e autoavaliação gradual."}
                  </span>
                </div>
              </div>

              {/* Themes grid */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1.5">🌈 Quem vai acompanhar a criança na mesa?</label>
                <div className="grid grid-cols-4 gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => {
                        audioSynth.playJump();
                        setFavoriteTheme(t.value);
                      }}
                      className={`p-2 flex flex-col items-center justify-center rounded-2xl border-2 text-center transition-all ${
                        favoriteTheme === t.value 
                          ? 'border-[#FFA07A] scale-105 bg-orange-50/60 shadow-xs' 
                          : 'bg-white border-stone-100 hover:border-gray-200'
                      }`}
                    >
                      <span className="text-3xl mb-1">{t.icon}</span>
                      <span className="text-[10px] font-black leading-none text-slate-700">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sensitivities */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1">🛡️ Alguma sensibilidade conhecida?</label>
                <p className="text-[9px] text-gray-400 mb-2 font-bold leading-none">Opcional. Isso direciona as receitas e dicas de exposição gradual.</p>
                <div className="flex flex-wrap gap-1.5">
                  {sensitivityOptions.map((opt) => {
                    const isSelected = sensitivities.includes(opt.label);
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSensitivityToggle(opt.label)}
                        className={`py-1.5 px-3 rounded-full text-[11px] font-bold transition-all ${
                          isSelected 
                            ? 'bg-[#FF6B6B] text-white shadow-xs' 
                            : 'bg-stone-50 border border-stone-200 text-slate-700'
                        }`}
                      >
                        {isSelected ? '✓ ' : '+ '} {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred starting foods */}
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-widest mb-1">🍎 Alimentos preferidos / seguros</label>
                <input
                  type="text"
                  value={favoriteFoodsInput}
                  onChange={(e) => setFavoriteFoodsInput(e.target.value)}
                  placeholder="Ex: Pão de queijo, Uva sem caroço, Batata frita, Melancia..."
                  className="w-full py-3 px-4 bg-[#FFF9F2] rounded-3xl border-3 border-stone-100 focus:outline-hidden focus:border-[#FFA07A] font-bold text-slate-800 text-xs"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                {emailProfiles.length > 0 && (
                  <button
                    type="button"
                    onClick={() => { audioSynth.playJump(); setCurrentStep('profiles'); }}
                    className="py-4 px-5 bg-slate-100 hover:bg-slate-200 text-gray-600 font-bold rounded-3xl text-xs"
                  >
                    Voltar
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-4 rounded-3xl bg-[#56B994] hover:bg-[#49a180] text-white font-black text-md shadow-lg border-b-6 border-emerald-800 active:scale-95 transition-transform text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Wand2 className="w-5 h-5 text-emerald-100 animate-pulse" />
                  <span>Pronto, vamos brincar!</span>
                </button>
              </div>
            </form>
          )}

        </div>

        {/* ABA SAFETY BANNER IN FOOTER */}
        <div className="p-4 bg-emerald-50 border-t-3 border-emerald-100 flex items-start gap-2.5">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <p className="text-[10px] text-emerald-800 leading-relaxed font-semibold">
            Criado por fonoaudiólogos e psicólogos infantis com foco regulatório. Nunca ofereça comida sob estresse ou insistência punitiva. A brincadeira vence a recusa.
          </p>
        </div>

      </div>
    </div>
  );
}
