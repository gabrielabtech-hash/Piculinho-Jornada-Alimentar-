import { ThemeType, ChildProfile, Activity, AcceptStep, FoodProgress, Recipe, Sticker } from './types';

export const THEME_STYLES: Record<ThemeType, {
  primary: string;
  secondary: string;
  bgGrad: string;
  textColor: string;
  accent: string;
  emoji: string;
  avatar: string;
  welcomeMessage: string;
  cheerSound: string;
}> = {
  dinossauro: {
    primary: 'bg-emerald-500 hover:bg-emerald-600',
    secondary: 'bg-amber-400 hover:bg-amber-500',
    bgGrad: 'from-emerald-100 via-teal-50 to-emerald-200',
    textColor: 'text-emerald-800',
    accent: 'border-emerald-400',
    emoji: '🦖',
    avatar: '🦖 Dino Dino',
    welcomeMessage: 'ROOOAR! O Dino quer brincar com você hoje!',
    cheerSound: 'dino',
  },
  carrinho: {
    primary: 'bg-sky-500 hover:bg-sky-600',
    secondary: 'bg-yellow-400 hover:bg-yellow-500',
    bgGrad: 'from-sky-100 via-blue-50 to-sky-200',
    textColor: 'text-sky-800',
    accent: 'border-sky-400',
    emoji: '🚗',
    avatar: '🚗 Carrinho Bibi',
    welcomeMessage: 'Bibi! Vamos acelerar rumo à saúde!',
    cheerSound: 'car',
  },
  princesa: {
    primary: 'bg-pink-400 hover:bg-pink-500',
    secondary: 'bg-purple-300 hover:bg-purple-400',
    bgGrad: 'from-pink-100 via-purple-50 to-pink-200',
    textColor: 'text-pink-800',
    accent: 'border-pink-300',
    emoji: '👑',
    avatar: '👑 Princesa Pipoca',
    welcomeMessage: 'Plim! Um dia mágico de descobertas alimentares!',
    cheerSound: 'sparkle',
  },
  animal: {
    primary: 'bg-green-500 hover:bg-green-600',
    secondary: 'bg-orange-400 hover:bg-orange-500',
    bgGrad: 'from-green-100 via-orange-50 to-green-200',
    textColor: 'text-green-800',
    accent: 'border-green-400',
    emoji: '🦊',
    avatar: '🦊 Gatinho Miau',
    welcomeMessage: 'Miau! Vamos lamber frutas com o gatinho?',
    cheerSound: 'miau',
  },
  espaco: {
    primary: 'bg-violet-500 hover:bg-violet-600',
    secondary: 'bg-teal-400 hover:bg-teal-500',
    bgGrad: 'from-violet-100 via-slate-50 to-indigo-200',
    textColor: 'text-violet-800',
    accent: 'border-violet-400',
    emoji: '🚀',
    avatar: '🚀 Foguete Pipo',
    welcomeMessage: '3, 2, 1... Decolar para o planeta dos sabores!',
    cheerSound: 'rocket',
  },
  fazendinha: {
    primary: 'bg-amber-600 hover:bg-amber-700',
    secondary: 'bg-yellow-400 hover:bg-yellow-500',
    bgGrad: 'from-amber-100 via-yellow-50 to-orange-200',
    textColor: 'text-amber-900',
    accent: 'border-amber-400',
    emoji: '🐥',
    avatar: '🐥 Pintinho Piu',
    welcomeMessage: 'Piu piu! A fazendinha do sabor está aberta!',
    cheerSound: 'farm',
  },
  superheroi: {
    primary: 'bg-red-500 hover:bg-red-600',
    secondary: 'bg-blue-400 hover:bg-blue-500',
    bgGrad: 'from-red-100 via-blue-50 to-yellow-100',
    textColor: 'text-red-800',
    accent: 'border-red-400',
    emoji: '⚡',
    avatar: '⚡ Super-Brócolis',
    welcomeMessage: 'Shazam! Força e super-poderes no seu prato!',
    cheerSound: 'super',
  },
  monstrinho: {
    primary: 'bg-fuchsia-500 hover:bg-fuchsia-600',
    secondary: 'bg-cyan-300 hover:bg-cyan-400',
    bgGrad: 'from-fuchsia-100 via-violet-50 to-fuchsia-200',
    textColor: 'text-fuchsia-800',
    accent: 'border-fuchsia-400',
    emoji: '👾',
    avatar: '👾 Monstrinho Comilão',
    welcomeMessage: 'Nham nham! Quero ver suas conquistas!',
    cheerSound: 'monster',
  }
};

export const INSTALLED_STICKERS: Sticker[] = [
  { id: '1', name: 'Super Estrela', emoji: '⭐', sound: 'coin', category: 'Divertido', unlockedAtPoints: 0 },
  { id: '2', name: 'Morango Alegre', emoji: '🍓', sound: 'powerup', category: 'Comida', unlockedAtPoints: 20 },
  { id: '3', name: 'Brócolis Herói', emoji: '🥦', sound: 'jump', category: 'Comida', unlockedAtPoints: 50 },
  { id: '4', name: 'Banana de Óculos', emoji: '🍌', sound: 'coin', category: 'Comida', unlockedAtPoints: 100 },
  { id: '5', name: 'Maçã Coração', emoji: '🍎', sound: 'sparkle', category: 'Comida', unlockedAtPoints: 150 },
  { id: '6', name: 'Cenourinha Fofa', emoji: '🥕', sound: 'cheer', category: 'Comida', unlockedAtPoints: 220 },
  { id: '7', name: 'Campeão do Toque', emoji: '🖐️', sound: 'powerup', category: 'Superação', unlockedAtPoints: 300 },
  { id: '8', name: 'Grande Lambedor', emoji: '👅', sound: 'sparkle', category: 'Superação', unlockedAtPoints: 400 },
  { id: '9', name: 'Prato Limpo', emoji: '🍽️', sound: 'trumpet', category: 'Superação', unlockedAtPoints: 500 },
  { id: '10', name: 'Super Dinossauro', emoji: '🦖', sound: 'roar', category: 'Amigos', unlockedAtPoints: 600 },
];

export const PROGRESS_STEPS: AcceptStep[] = [
  { level: 1, label: 'Olhar', description: 'Olhar para o alimento feliz por 5 segundos no prato.', icon: '👁️', happyPrompt: 'Uau! Seus olhos brilharam vendo isso!' },
  { level: 2, label: 'Tocar', description: 'Tocar no alimento com o dedo indicador ou a mãozinha.', icon: '🖐️', happyPrompt: 'Sensacional! Que dedinho corajoso!' },
  { level: 3, label: 'Aproximar', description: 'Trazer o alimento perto do rostinho ou bochecha.', icon: '👶', happyPrompt: 'Olha lá! Quase deu um beijinho nele!' },
  { level: 4, label: 'Cheirar', description: 'Esticar o narizinho e dar um cheirinho suave.', icon: '👃', happyPrompt: 'Hum... Que cheirinho curioso!' },
  { level: 5, label: 'Lamber', description: 'Encostar a linguinha de leve no alimento de forma lúdica.', icon: '👅', happyPrompt: 'Incrível! Sua linguinha deu um alô!' },
  { level: 6, label: 'Pequena Mordida', description: 'Dar uma mordidinha bem pequenininha e soltar no prato se quiser.', icon: '👄', happyPrompt: 'Fantástico! Mordidinha de formiga completada!' },
  { level: 7, label: 'Comer porção pequena', description: 'Engolir uma porção do tamanho de um grão de feijão.', icon: '🍇', happyPrompt: 'Que vitória enorme! Entrou na barriguinha!' },
  { level: 8, label: 'Refeição parcial', description: 'Comer 3 a 5 colheradas pequeninas do alimento.', icon: '🥣', happyPrompt: 'Espetacular! A sua barriguinha dançou de alegria!' },
  { level: 9, label: 'Refeição completa', description: 'Comer o alimento inteiro de forma voluntária e feliz.', icon: '🍽️', happyPrompt: 'CAMPEÃO! Você é o mestre dos super Sabores!' },
];

export const DEFAULT_CHILDRENS: ChildProfile[] = [
  {
    id: 'piculinho-default',
    name: 'Pipo',
    ageYears: 2,
    ageMonths: 4,
    sensorySensitivities: ['Texturas moles', 'Comidas vermelhas', 'Cheiro forte'],
    acceptedFoods: ['Banana', 'Biscoito Maizena', 'Pão de milho'],
    refusedFoods: ['Brócolis', 'Tomate', 'Maçã vermelha', 'Cenoura'],
    favoriteTheme: 'dinossauro',
    preferredSound: 'mario',
    favoriteReinforcers: ['Estrelas douradas', 'Adesivos de Dinossauro'],
    points: 40,
    level: 2
  }
];

export const DEFAULT_FOOD_PROGRESS: FoodProgress[] = [
  // 1) FRUTAS
  {
    id: 'food-strawberry',
    foodName: 'Morango Vermelhinho',
    category: 'frutas',
    imagePlaceholder: '🍓',
    currentLevel: 1,
    characteristics: ['doce', 'azedo', 'colorido'],
    narration: 'O morango é vermelhinho, suculento e super docinho!',
    history: [{ date: '2026-05-20', levelReached: 1, behaviorNote: 'Olhou sorrindo ao ver o morango fofinho.' }]
  },
  {
    id: 'food-banana',
    foodName: 'Banana em Rodelas',
    category: 'frutas',
    imagePlaceholder: '🍌',
    currentLevel: 2,
    characteristics: ['macio', 'doce'],
    narration: 'A banana é macia e docinha!',
    history: [{ date: '2026-05-21', levelReached: 2, behaviorNote: 'Tocou e brincou de empilhar rodelas.' }]
  },
  {
    id: 'food-watermelon',
    foodName: 'Melancia do Dinossauro',
    category: 'frutas',
    imagePlaceholder: '🍉',
    currentLevel: 0,
    characteristics: ['macio', 'doce', 'gelado', 'colorido'],
    narration: 'A melancia é vermelinha, fresca e super suculenta!',
    history: []
  },
  {
    id: 'food-grape',
    foodName: 'Uva sem Semente',
    category: 'frutas',
    imagePlaceholder: '🍇',
    currentLevel: 0,
    characteristics: ['macio', 'doce', 'colorido'],
    narration: 'A uva é docinha, lisinha e explode na boca!',
    history: []
  },
  {
    id: 'food-mango',
    foodName: 'Manga Doce em Cubos',
    category: 'frutas',
    imagePlaceholder: '🥭',
    currentLevel: 0,
    characteristics: ['macio', 'doce', 'colorido', 'cremoso'],
    narration: 'A manga é bem doce, macia e amarela como o sol!',
    history: []
  },
  {
    id: 'food-kiwi',
    foodName: 'Kiwi Verdinho',
    category: 'frutas',
    imagePlaceholder: '🥝',
    currentLevel: 0,
    characteristics: ['doce', 'azedo', 'colorido'],
    narration: 'O kiwi é verdinho, azedinho por fora e tem pintinhas fofas por dentro!',
    history: []
  },
  {
    id: 'food-apple',
    foodName: 'Maçã de Óculos',
    category: 'frutas',
    imagePlaceholder: '🍎',
    currentLevel: 1,
    characteristics: ['crocante', 'doce', 'colorido'],
    narration: 'A maçã é vermelha e faz croc-croc bem gostoso!',
    history: [{ date: '2026-05-22', levelReached: 1, behaviorNote: 'Olhou sem reclamar.' }]
  },

  // 2) VERDURAS
  {
    id: 'food-spinach',
    foodName: 'Espinafre do Hulk',
    category: 'verduras',
    imagePlaceholder: '🍃',
    currentLevel: 0,
    characteristics: ['macio', 'colorido'],
    narration: 'O espinafre cozido é bem macio e te dá super-força!',
    history: []
  },
  {
    id: 'food-lettuce',
    foodName: 'Alface da Lagarta',
    category: 'verduras',
    imagePlaceholder: '🥬',
    currentLevel: 0,
    characteristics: ['crocante', 'colorido'],
    narration: 'A alface verde faz nhec-nhec super crocante no dente!',
    history: []
  },
  {
    id: 'food-broccoli',
    foodName: 'Brócolis Mini-Árvore',
    category: 'verduras',
    imagePlaceholder: '🥦',
    currentLevel: 1,
    characteristics: ['crocante', 'colorido'],
    narration: 'O brócolis cozido é macio nas pontas e faz croc-croc no cabinho!',
    history: [{ date: '2026-05-20', levelReached: 1, behaviorNote: 'Olhou ao lado de um dinossauro.' }]
  },
  {
    id: 'food-couve',
    foodName: 'Couve Fininha',
    category: 'verduras',
    imagePlaceholder: '🥬',
    currentLevel: 0,
    characteristics: ['macio', 'colorido'],
    narration: 'A couve fatiada é bem macia e verdinha como a floresta!',
    history: []
  },

  // 3) LEGUMES
  {
    id: 'food-carrot',
    foodName: 'Cenourinha Fofa',
    category: 'legumes',
    imagePlaceholder: '🥕',
    currentLevel: 0,
    characteristics: ['crocante', 'doce', 'colorido'],
    narration: 'A cenoure faz croc-croc como o coelhinho!',
    history: []
  },
  {
    id: 'food-potato',
    foodName: 'Batata Cozida Nuvem',
    category: 'legumes',
    imagePlaceholder: '🥔',
    currentLevel: 0,
    characteristics: ['macio', 'cremoso'],
    narration: 'A batatinha fofinha derrete de forma super macia na boca!',
    history: []
  },
  {
    id: 'food-sweetpotato',
    foodName: 'Batata Doce Assada',
    category: 'legumes',
    imagePlaceholder: '🍠',
    currentLevel: 0,
    characteristics: ['macio', 'doce', 'cremoso'],
    narration: 'A batata doce é quentinha, macia e docinha por natureza!',
    history: []
  },
  {
    id: 'food-pumpkin',
    foodName: 'Abóbora Solar',
    category: 'legumes',
    imagePlaceholder: '🎃',
    currentLevel: 0,
    characteristics: ['macio', 'doce', 'cremoso', 'colorido'],
    narration: 'A abóbora cozida é de cor laranja brilhante, cremosa e adocicada!',
    history: []
  },
  {
    id: 'food-cucumber',
    foodName: 'Pepino Divertido',
    category: 'legumes',
    imagePlaceholder: '🥒',
    currentLevel: 0,
    characteristics: ['crocante', 'gelado', 'colorido'],
    narration: 'O pepino é verde, geladinho e crocante na medida certa!',
    history: []
  },
  {
    id: 'food-cherrytomato',
    foodName: 'Tomatinho Cereja',
    category: 'legumes',
    imagePlaceholder: '🍅',
    currentLevel: 0,
    characteristics: ['macio', 'doce', 'colorido'],
    narration: 'O tomatinho cereja redondo é docinho, vermelho e suculento!',
    history: []
  },

  // 4) CAFÉ DA MANHÃ
  {
    id: 'food-paoqueijo',
    foodName: 'Pão de Queijo Puff',
    category: 'cafe_da_manha',
    imagePlaceholder: '🧀',
    currentLevel: 0,
    characteristics: ['macio', 'quente', 'cremoso'],
    narration: 'O pão de queijo quentinho é fofinho por dentro como uma nuvem!',
    history: []
  },
  {
    id: 'food-tapioca',
    foodName: 'Tapioca Pintadinha',
    category: 'cafe_da_manha',
    imagePlaceholder: '🥞',
    currentLevel: 0,
    characteristics: ['macio', 'quente'],
    narration: 'A tapioca branquinha é quentinha, fofinha e muito gostosa!',
    history: []
  },
  {
    id: 'food-mingau',
    foodName: 'Mingau do Panda',
    category: 'cafe_da_manha',
    imagePlaceholder: '🥣',
    currentLevel: 0,
    characteristics: ['cremoso', 'doce', 'quente'],
    narration: 'O mingau morno é cremoso, docinho e acalma o estômago!',
    history: []
  },
  {
    id: 'food-egg',
    foodName: 'Ovos Mexidos Macios',
    category: 'cafe_da_manha',
    imagePlaceholder: '🍳',
    currentLevel: 0,
    characteristics: ['macio', 'quente', 'colorido'],
    narration: 'O ovinho mexido amarelo é bem quentinho, macio e fofinho!',
    history: []
  },

  // 5) ALMOÇO
  {
    id: 'food-arroz',
    foodName: 'Arroz Branquinho',
    category: 'almoco',
    imagePlaceholder: '🍚',
    currentLevel: 0,
    characteristics: ['macio', 'quente'],
    narration: 'O arroz branquinho é muito soltinho, quentinho e macio!',
    history: []
  },
  {
    id: 'food-feijao',
    foodName: 'Feijão Amigo',
    category: 'almoco',
    imagePlaceholder: '🫘',
    currentLevel: 0,
    characteristics: ['cremoso', 'quente'],
    narration: 'O feijão com caldinho morno dá forças de gigante!',
    history: []
  },
  {
    id: 'food-chicken',
    foodName: 'Franguinho Desfiado',
    category: 'almoco',
    imagePlaceholder: '🍗',
    currentLevel: 0,
    characteristics: ['macio', 'quente'],
    narration: 'O franguinho morno é desfiado e muito macio para comer!',
    history: []
  },
  {
    id: 'food-spaghetti',
    foodName: 'Macarrão Espaguete',
    category: 'almoco',
    imagePlaceholder: '🍝',
    currentLevel: 0,
    characteristics: ['macio', 'colorido', 'quente'],
    narration: 'O espaguete é um fio longo e escorregadio super engraçado!',
    history: []
  },
  {
    id: 'food-carne',
    foodName: 'Carne Moída Fofinha',
    category: 'almoco',
    imagePlaceholder: '🥩',
    currentLevel: 0,
    characteristics: ['macio', 'quente'],
    narration: 'A carne moída cozida é bem fácil de mastigar e tem cheirinho quentinho!',
    history: []
  },

  // 6) BEBIDAS
  {
    id: 'food-aguacoco',
    foodName: 'Água de Coco Geladinha',
    category: 'bebidas',
    imagePlaceholder: '🥥',
    currentLevel: 0,
    characteristics: ['gelado', 'doce'],
    narration: 'A água de coco natural é super doce, molhadinha e refrescante!',
    history: []
  },
  {
    id: 'food-suco-laranja',
    foodName: 'Suco de Laranja Sol',
    category: 'bebidas',
    imagePlaceholder: '🍊',
    currentLevel: 0,
    characteristics: ['gelado', 'doce', 'azedo', 'colorido'],
    narration: 'O suco de laranja é docinho, laranjinha e limpa sua boca com frescor!',
    history: []
  },
  {
    id: 'food-vitamina-morango',
    foodName: 'Vitamina Rosa de Morango',
    category: 'bebidas',
    imagePlaceholder: '🥤',
    currentLevel: 0,
    characteristics: ['gelado', 'doce', 'cremoso', 'colorido'],
    narration: 'A vitamina de morango é cremosa, rosa e bem geladinha!',
    history: []
  },

  // 7) JANTAR
  {
    id: 'food-soup',
    foodName: 'Sopinha de Mini-Letras',
    category: 'jantar',
    imagePlaceholder: '🍲',
    currentLevel: 0,
    characteristics: ['cremoso', 'quente'],
    narration: 'A sopinha morna de letrinhas conforta a barriga e é fácil de engolir!',
    history: []
  },
  {
    id: 'food-pure',
    foodName: 'Purê de Batata Lisa',
    category: 'jantar',
    imagePlaceholder: '🥔',
    currentLevel: 0,
    characteristics: ['cremoso', 'quente'],
    narration: 'O purê de batata é macio, quentinho e lisinho sem nenhum pedaço!',
    history: []
  },
  {
    id: 'food-polenta',
    foodName: 'Polenta Amarela Cremosa',
    category: 'jantar',
    imagePlaceholder: '🌽',
    currentLevel: 0,
    characteristics: ['cremoso', 'quente', 'colorido'],
    narration: 'A polenta cozida é amarelinha, morna e muito fofinha!',
    history: []
  },

  // 8) LANCHES
  {
    id: 'food-applechips',
    foodName: 'Chips de Maçã Crocante',
    category: 'lanches',
    imagePlaceholder: '🍎',
    currentLevel: 0,
    characteristics: ['crocante', 'doce'],
    narration: 'Os chips de maçã assados fazem croc-croc bem alto no dente!',
    history: []
  },
  {
    id: 'food-popcorn',
    foodName: 'Pipocas de Nuvem fofas',
    category: 'lanches',
    imagePlaceholder: '🍿',
    currentLevel: 0,
    characteristics: ['crocante', 'macio'],
    narration: 'A pipoca salgadinha é crocante por fora e macia como nuvem por dentro!',
    history: []
  },
  {
    id: 'food-polvilho',
    foodName: 'Biscoito de Polvilho Crocante',
    category: 'lanches',
    imagePlaceholder: '🥯',
    currentLevel: 0,
    characteristics: ['crocante'],
    narration: 'O biscoito de polvilho fofinho faz barulho de croc-croc na boca!',
    history: []
  },

  // 9) SOBREMESAS SAUDÁVEIS
  {
    id: 'food-bananasorvete',
    foodName: 'Sorvete Saudável de Banana',
    category: 'sobremesas',
    imagePlaceholder: '🍦',
    currentLevel: 3,
    characteristics: ['gelado', 'doce', 'cremoso'],
    narration: 'O sorvete caseiro de banana é geladinho e super cremoso!',
    history: [{ date: '2026-05-25', levelReached: 3, behaviorNote: 'Achou gelado e doce!' }]
  },
  {
    id: 'food-gelatinatreme',
    foodName: 'Gelatina Treme-Treme',
    category: 'sobremesas',
    imagePlaceholder: '🍮',
    currentLevel: 0,
    characteristics: ['gelado', 'doce', 'colorido'],
    narration: 'A gelatina balança na colher, é geladinha e derrete na boca!',
    history: []
  },
  {
    id: 'food-cremeabacate',
    foodName: 'Creme de Abacate Shrek',
    category: 'sobremesas',
    imagePlaceholder: '🥑',
    currentLevel: 0,
    characteristics: ['gelado', 'doce', 'colorido', 'cremoso'],
    narration: 'O creme de abacate é verdinho, docinho e desliza no dente!',
    history: []
  }
];

export const DEFAULT_VBMAPP_ACTIVITIES: Activity[] = [
  // COGNITIVAS / BRINCADEIRAS
  {
    id: 'act-1',
    title: 'Pareamento Dinossauro-Comida',
    description: 'Coloque um pedacinho de brócolis ao lado de um brinquedo verde.',
    category: 'pareamento',
    difficulty: 'iniciante',
    instructionsForMothers: 'Aproveite o interesse restrito (dinossauro verde) para parear formas e cores semelhantes. Peça para a criança: "Coloca igual!" misturando alimentos e objetos coloridos.',
    rewardPoints: 15,
  },
  {
    id: 'act-2',
    title: 'Imitação de Mordida Lúdica',
    description: 'Imite uma formiga fofa mordendo um pedacinho invisível no ar.',
    category: 'imitacao',
    difficulty: 'iniciante',
    instructionsForMothers: 'Exagere nos movimentos faciais, fazendo barulho de "crac" ou "munch". Sem encostar o alimento real, treine a imitação pura de mastigar e sorrir.',
    rewardPoints: 20,
  },
  {
    id: 'act-3',
    title: 'Pedir com o Olhar (Mando)',
    description: 'Criança aponta ou olha para o adesivo de fruta preferido para escolher o alimento.',
    category: 'mando',
    difficulty: 'intermediario',
    instructionsForMothers: 'Não adivinhe de imediato. Deixe as opções visualmente acessíveis e espere o contato visual de 2 segundos ou o gesto de apontar para reforçar imediatamente.',
    rewardPoints: 25,
  },
  {
    id: 'act-4',
    title: 'Tato Lúdico de Alimentos',
    description: 'Diga o nome do alimento ("Banana!") ao ver uma foto fofa com óculos.',
    category: 'tato',
    difficulty: 'intermediario',
    instructionsForMothers: 'Aponte para o alimento no livro ou aplicativo e ensine a rotulagem de forma divertida, sem exigir perfeição na fala. Bata palmas suaves quando ela responder ou balbuciar.',
    rewardPoints: 25,
  },
  {
    id: 'act-5',
    title: 'Seguindo a Ordem do Trenzinho',
    description: 'Coloque a rodela de banana no vagão azul sob instrução de voz.',
    category: 'instrucao',
    difficulty: 'avancado',
    instructionsForMothers: 'Instrua de forma simples: "Poe na casinha do Dino". Use ajudas físicas leves no cotovelo do bebê (prompting) e retire gradualmente (fading).',
    rewardPoints: 30,
  },
  {
    id: 'act-6',
    title: 'O Beijo da Cenoura Misteriosa',
    description: 'Levar a cenoura para dar um beijo rápido no nariz do monstrinho.',
    category: 'tolerancia',
    difficulty: 'intermediario',
    instructionsForMothers: 'Esta atividade reduz a aversão tátil facial. O alimento é apenas um personagem "beijando" o narizinho ou a bochecha do seu pequeno de forma engraçada e risonha.',
    rewardPoints: 35,
  }
];

export const DEFAULT_RECIPES: Recipe[] = [
  // 1) CROCANTES
  {
    id: 'rec-nuggets',
    title: 'Nuggets Crocantes do Super-Herói',
    description: 'Nuggets com frango real empanado em farelo de aveia dourado. Dá super-poderes e faz croc!',
    textureType: 'crocante',
    hiddenVeggie: false,
    prepTimeMinutes: 20,
    difficulty: 'facil',
    category: 'crocante',
    ingredients: [
      '300g de peito de frango picadinho',
      '1/2 dente de alho raladinho',
      '1 xícara de farelo de aveia fino',
      '1 colher de sopa de azeite',
      '1 pitadinha de sal'
    ],
    steps: [
      'Bata o frango com o alho e o sal no processador até virar uma massinha fofa.',
      'Molde em segredo formatos divertidos, como estrelas e dinossauros!',
      'Gire os formatos no farelo de aveia para criar a armadura de herói.',
      'Pincele azeite e asse na Airfryer por 12 minutos a 180°C até dourar e fazer croc.'
    ],
    sensoryTips: 'Crianças que preferem pacotes industriais crocantes aceitam muito bem este nugget. A crocância dá previsibilidade tátil ao mastigar.',
    substitutions: ['Adicione sementes de gergelim trituradas junto da aveia para crocância extra.']
  },
  {
    id: 'rec-chipsabobrinha',
    title: 'Chips de Abobrinha da Estrela Cadente',
    description: 'Fininho e ultra seco, ideal para quem adora batata frita de saquinho no formato chips.',
    textureType: 'crocante',
    hiddenVeggie: false,
    prepTimeMinutes: 25,
    difficulty: 'divertido',
    category: 'crocante',
    ingredients: [
      '1 abobrinha cortada em rodelas bem fininhas',
      '1 colher de chá de amido de milho',
      '1 colher de sopa de azeite de oliva',
      'Sal suave'
    ],
    steps: [
      'Seque as rodelas de abobrinha com papel toalha até perderem toda a umidade.',
      'Polvilhe o amido de milho para formar uma fina capa invisível protetora.',
      'Asse em assadeira sem sobrepor as rodelas a 150°C por 18 minutos.',
      'Deixe descansar na grade por 3 minutos para atingir a crocância dos sonhos.'
    ],
    sensoryTips: 'Reduz a recusa sensorial por legumes úmidos através da transformação em textura 100% seca e estaladiça.',
    substitutions: ['Pode fazer com cenoura, batata doce ou inhame de forma idêntica.']
  },
  {
    id: 'rec-couveflor',
    title: 'Pipocas de Couve-Flor Croc',
    description: 'Mini buquês de couve-flor assados com casquinha de milho para comer com a mão.',
    textureType: 'crocante',
    hiddenVeggie: false,
    prepTimeMinutes: 20,
    difficulty: 'facil',
    category: 'crocante',
    ingredients: [
      '1/2 couve-flor cortada em floretes minúsculos (tamanho pipoca)',
      '2 colheres de sopa de flocos de milho triturados',
      '1 colher de sopa de azeite de oliva',
      'Uma pitada leve de sal'
    ],
    steps: [
      'Cozinhe a couve-flor no vapor por apenas 3 minutos (deve continuar firme).',
      'Misture o azeite, o sal e passe as pipoquinhas nos flocos de milho triturados.',
      'Asse no forno bem quente (200°C) por 10 minutos até dourar as pontinhas.',
      'Sirva em um baldinho divertido de pipoca!'
    ],
    sensoryTips: 'Visualmente parece pipoca, o que reduz as barreiras de coragem inicial da criança. A textura externa crocante disfarça a maciez do legume.',
    substitutions: ['Pode acrescentar queijo parmesão ralado fininho para salgar naturalmente.']
  },

  // 2) PASTOSAS
  {
    id: 'rec-danoninho',
    title: 'Danoninho do Dino (Inhame e Morango)',
    description: 'Creme aveludado cor-de-rosa, super nutritivo, sem açúcar e sem leite. O inhame desaparece!',
    textureType: 'pastosa',
    hiddenVeggie: true,
    prepTimeMinutes: 15,
    difficulty: 'facil',
    category: 'pastosa',
    ingredients: [
      '2 inhames médios cozidos e quentes',
      '1 xícara de morangos maduros e limpos',
      '1 banana bem madura',
      '1 colher de sopa de mel ou melaço de cana'
    ],
    steps: [
      'Bata no liquidificador ou mixer potente o inhame cozido ainda quentinho com os morangos.',
      'Adicione a banana madura e o mel até formar uma textura bem lisa e brilhante.',
      'Coloque em potinhos e leve à geladeira por 1 hora.',
      'Desenhe carinhas alegres nos potinhos!'
    ],
    sensoryTips: 'Ideal para crianças que adoram comer petit suisse mas rejeitam frutas in natura. A textura é uniforme, sem pedacinhos de sementes.',
    substitutions: ['Use amoras ou framboesas para mudar o tom do rosa para roxo se a cor preferida for roxa.']
  },
  {
    id: 'rec-purecenoura',
    title: 'Purê de Cenoura Solar Aveludado',
    description: 'Creme puramente liso e brilhante, ideal para crianças que rejeitam fiapos e casquinhas.',
    textureType: 'lisa',
    hiddenVeggie: false,
    prepTimeMinutes: 15,
    difficulty: 'facil',
    category: 'pastosa',
    ingredients: [
      '2 cenouras grandes cozidas até desmanchar',
      '1 batata média também macia',
      '1 colher de sobremesa de manteiga ghee',
      'Sal a gosto'
    ],
    steps: [
      'Bata a cenoura fatiada quente e a batata no mixer ou liquidificador.',
      'Passe o purê por uma peneira fina de metal para reter qualquer fiapinho.',
      'Incorpore a manteiga ghee e uma pitadinha de sal misturando com colher de pau.',
      'Deixe a criança desenhar com o purê usando uma colher de brinquedo.'
    ],
    sensoryTips: '100% livre de grumos ou texturas não identificadas. Facilita o engolir suave sem provocar reflexos gengivais ou gag reflex.',
    substitutions: ['Pode substituir por mandioquinha ou milho batido peneirado.']
  },
  {
    id: 'rec-hummuspink',
    title: 'Hummus Rosa de Princesa',
    description: 'Pasta nutritiva cor-de-rosa brilhante feita de grão-de-bico com beterraba secreta.',
    textureType: 'pastosa',
    hiddenVeggie: true,
    prepTimeMinutes: 10,
    difficulty: 'medio',
    category: 'pastosa',
    ingredients: [
      '1 xícara de grão-de-bico cozido sem pele',
      '1/2 beterraba pequena cozida para dar o tom rosa',
      '1 colher de sopa de azeite de oliva',
      'Gotinhas sutis de limão'
    ],
    steps: [
      'Bata o grão-de-bico cozido, a beterraba, o azeite e o limão até virar uma pasta uniforme.',
      'Decore com folhinhas de hortelã representando florestas.',
      'Use biscoitos redondos ou chips crocantes para a criança mergulhar e provar se divertindo.'
    ],
    sensoryTips: 'Brincar de fazer desenhos usando a colher incentiva a exploração táctil de alimentos pastosos.',
    substitutions: ['Substitua a beterraba por abóbora para obter um hummus cor de laranja fluorescente.']
  },

  // 3) LÍQUIDAS
  {
    id: 'rec-vitaminaturbo',
    title: 'Super Vitamina Turbo de Banana',
    description: 'Líquido sedoso e docinho enriquecido com aveia micronizada para um lanche rápido.',
    textureType: 'suave',
    hiddenVeggie: false,
    prepTimeMinutes: 5,
    difficulty: 'facil',
    category: 'liquida',
    ingredients: [
      '1 banana nanica bem madura',
      '1 xícara de leite (da sua preferência)',
      '1 colher de sopa de farelo de aveia fino',
      'Um fiozinho de mel'
    ],
    steps: [
      'Coloque todos os ingredientes no liquidificador.',
      'Ligue no modo turbo por 2 minutos para homogeneizar tudo completamente.',
      'Sirva em um copo com canudo colorido da cor preferida da criança!'
    ],
    sensoryTips: 'O uso de canudo de silicone largo incentiva a força oral e é altamente aceito por crianças no espectro.',
    substitutions: ['Adicione 1 morango para colorir de rosa claro e brincar de "Vitamina de Unicórnio".']
  },
  {
    id: 'rec-chocoshakeAbacate',
    title: 'Chocoshake Secreto do Monstrinho',
    description: 'Parece milk-shake de chocolate super denso, mas leva abacate macio e nutritivo!',
    textureType: 'lisa',
    hiddenVeggie: true,
    prepTimeMinutes: 10,
    difficulty: 'facil',
    category: 'liquida',
    ingredients: [
      '1/2 abacate madurinho gelado',
      '1 xícara de leite de coco ou amêndoas',
      '2 colheres de sopa de cacau de boa qualidade',
      '2 colheres de sopa de mel'
    ],
    steps: [
      'Corte o abacate em pedaços.',
      'Bata tudo muito bem de forma que vire um creme sedoso que escorre do canudo.',
      'Descreva como o creme especial de chocolate do "Monstrinho Comilão"!'
    ],
    sensoryTips: 'A gordura saudável do abacate reveste o paladar diminuindo hipersensibilidade de sabores fortes.',
    substitutions: ['Para crianças intolerantes, pode fazer com leite de vaca comum ou iogurte natural sem gordura.']
  },
  {
    id: 'rec-sucosol',
    title: 'Suco de Sol Laranja Geladíssimo',
    description: 'Suco refrescante de cor amarela-alaranjada radiante misturando frutas e cenoura fofa.',
    textureType: 'suave',
    hiddenVeggie: true,
    prepTimeMinutes: 10,
    difficulty: 'facil',
    category: 'liquida',
    ingredients: [
      'Suco de 2 laranjas espremidas',
      '1/2 cenoura ralada fininha',
      '1/2 manga doce em cubos',
      'Pedrinhas de gelo'
    ],
    steps: [
      'Bata tudo no liquidificador com as gotas de laranja.',
      'Passe pela peneira fina para extrair qualquer pedaço de fibra da cenoura.',
      'Adicione o gelinho se preferirem bebidas frias e refrescantes!'
    ],
    sensoryTips: 'Estimula o paladar ácido-doce suave de forma gradual sem irritar receptores sensoriais.',
    substitutions: ['Pode acrescentar pedaços de hortelã se a criança gostar do aroma refrescante.']
  },

  // 4) DOCES SAUDÁVEIS
  {
    id: 'rec-sorvetemagico',
    title: 'Sorvete Mágico de 1 Ingrediente',
    description: 'Apenas banana madura congelada vira um sorvete espesso de máquina de shopping!',
    textureType: 'lisa',
    hiddenVeggie: false,
    prepTimeMinutes: 5,
    difficulty: 'medio',
    category: 'doce_saudavel',
    ingredients: [
      '2 bananas bem maduras descascadas, fatiadas e congeladas por 6 horas'
    ],
    steps: [
      'Coloque as fatias de banana congeladas no processador ou liquidificador potente.',
      'No começo ficará farelado, mas continue batendo até que mude de forma mágica para creme!',
      'Sirva imediatamente em uma casquinha de biscoito crocante ou pote lúdico.'
    ],
    sensoryTips: 'Crianças autistas adoram a temperatura gelada que anestesia sutilmente as papilas gustativas, facilitando a aceitação do alimento.',
    substitutions: ['Bata 1 colher de cacau junto se quiser transformar no clássico sorvete de chocolate.']
  },
  {
    id: 'rec-gelatinauva',
    title: 'Gelatina de Uva 100% Fruta',
    description: 'Gelatina natural sem aditivos químicos, corantes artificiais ou açúcar refinado.',
    textureType: 'suave',
    hiddenVeggie: false,
    prepTimeMinutes: 10,
    difficulty: 'facil',
    category: 'doce_saudavel',
    ingredients: [
      '500ml de suco de uva integral 100%',
      '1 envelope de gelatina em pó sem sabor (12g)',
      '3 colheres de sopa de água morna'
    ],
    steps: [
      'Hidrate e derreta a gelatina sem sabor na água morna conforme o pacotinho.',
      'Misture muito bem no suco de uva integral.',
      'Verta em moldes de bichinhos divertidos e gatinhos.',
      'Gelifique na geladeira por 3 horas até ficar firme e engraçada de balançar.'
    ],
    sensoryTips: 'A textura elástica da gelatina estimula a mastigação reflexa de forma prazerosa e sem sustos.',
    substitutions: ['Substitua por suco de manga filtrado para obter uma gelatina amarela-solar.']
  },

  // 5) PROTEICAS
  {
    id: 'rec-muffincarne',
    title: 'Muffins de Carne Secreta com Abóbora',
    description: 'Bolinhos salgados fáceis de segurar com abóbora escondida que deixa a carne macia.',
    textureType: 'solida',
    hiddenVeggie: true,
    prepTimeMinutes: 25,
    difficulty: 'divertido',
    category: 'proteica',
    ingredients: [
      '200g de carne moída de patinho',
      '1/2 xícara de purê liso de abóbora',
      '1 ovo caipira pequeno',
      '1 colher de chá de farelo de trigo',
      'Pitadinha de orégano seco'
    ],
    steps: [
      'Em uma tigela grande, amasse a carne, o purê de abóbora solar, o ovo de galinha e o farelo.',
      'Verta a mistura em forminhas de silicone coloridas.',
      'Asse por 18 minutos a 180°C até que fiquem firmes por fora e úmidos por dentro.',
      'Deixe a criança colocar uma bandeira de papel do Dino em cima do bolinho.'
    ],
    sensoryTips: 'O purê de abóbora misturado impede que a carne fique seca e difícil de engolir, eliminando recusa por cansaço de mastigar.',
    substitutions: ['Use abobrinha ralada super fininha no lugar da abóbora se preferir textura oculta neutra.']
  },
  {
    id: 'rec-omeletesensorial',
    title: 'Omelete de Nuvem Macia',
    description: 'Omelete batida na batedeira ou garfo até virar um travesseirinho aerado amarelo.',
    textureType: 'suave',
    hiddenVeggie: false,
    prepTimeMinutes: 10,
    difficulty: 'facil',
    category: 'proteica',
    ingredients: [
      '2 ovos frescos',
      '1 colher de sopa de ricota cremosa',
      'Uma pitadinha leve de sal',
      '1 colher de chá de manteiga ghee'
    ],
    steps: [
      'Separe as claras e bata em neve até virar espuma firme.',
      'Misture as gemas batidas e a ricota cremosa suavemente.',
      'Aqueça a frigideira untada e cozinhe em fogo ultra baixo tampado por 5 minutos.',
      'Dobre ao meio e sinta como ela é macia como um travesseiro de boneca!'
    ],
    sensoryTips: 'Reduz o cheiro forte de enxofre do ovo (que causa recusa olfativa) e altera o toque para algo aerado e flutuante.',
    substitutions: ['Pode pincelar um pingo de molho de tomate por cima se a cor vermelha for um reforçador aceito.']
  },

  // 6) CAFÉ DA MANHÃ
  {
    id: 'rec-panquecacafedamanha',
    title: 'Panqueca Verde do Hulk (ou Shrek)',
    description: 'Panqueca doce e fofinha colorida naturalmente com folhas frescas de espinafre.',
    textureType: 'suave',
    hiddenVeggie: true,
    prepTimeMinutes: 15,
    difficulty: 'divertido',
    category: 'cafe_da_manha',
    ingredients: [
      '1 ovo caipira',
      '1 xícara de aveia em flocos triturados',
      '1 banana bem madura',
      '4 folhinhas de espinafre cru limpinho'
    ],
    steps: [
      'Bata todos os ingredientes no liquidificador até virar uma calda verde cintilante.',
      'Aqueça uma frigideira antiaderente untada e despeje colheradas pequenas.',
      'Desta forma, cozinhe por 2 minutos de cada lado.',
      'Use moldes circulares para fazer discos que parecem moedinhas mágicas de duendes verdes.'
    ],
    sensoryTips: 'A doçura da banana mascara o sabor de ferro do espinafre, enquanto a cor verde vibrante é associada à energia lúdica.',
    substitutions: ['Pode trocar por beterraba crua ralada para colorir a panqueca de rosa princesa ou roxo profundo.']
  },
  {
    id: 'rec-barquinhomamao',
    title: 'Barquinhos de Mamão com Iogurte',
    description: 'A metade do mamão papaia vira um barquinho pirata carregando iogurte liso.',
    textureType: 'suave',
    hiddenVeggie: false,
    prepTimeMinutes: 5,
    difficulty: 'facil',
    category: 'cafe_da_manha',
    ingredients: [
      '1/2 mamão papaia sem nenhuma semente',
      '3 colheres de sopa de iogurte natural cremoso',
      '3 mirtilos ou uvas passas pretas'
    ],
    steps: [
      'Limpe muito bem a cavidade do mamão.',
      'Preencha a cavidade com o iogurte branquinho.',
      'Coloque mirtilos simulando marinheiros viajantes!',
      'Convide a criança a brincar de "tirar a areia do barquinho" colherada por colherada.'
    ],
    sensoryTips: 'A brincadeira de colherar no próprio mamão incentiva a aproximação e uso autônomo de talheres sem pressão alimentar.',
    substitutions: ['Pode fazer na casquinha de melão amarelo se mamão for rejeitado.']
  },

  // 7) DIVERTIDAS
  {
    id: 'rec-trenzinho',
    title: 'Trenzinho de Espaguete Divertido',
    description: 'O macarrão solto vira os trilhos de um trenzinho fofo cujas rodas são rodelas de cenoura.',
    textureType: 'suave',
    hiddenVeggie: false,
    prepTimeMinutes: 20,
    difficulty: 'medio',
    category: 'divertida',
    ingredients: [
      '1 xícara de macarrão espaguete cozido solto',
      '2 rodelas finas de cenoura cozida',
      '2 tomatinhos cereja cortados ao meio',
      '1 raminho de salsinha ou coentro'
    ],
    steps: [
      'Cozinhe o espaguete de forma que fique macio e maleável.',
      'No prato, monte linhas curvas de macarrão representando os trilhos.',
      'Faça vagões com pedacinhos de queijo e coloque tomates de roda.',
      'Diga "Piuiiiii! O trem da saúde está passando pela montanha do sabor!"'
    ],
    sensoryTips: 'Ao transformar o prato de janta em um brinquedo de montar tridimensional (trenzinho), o medo do alimento (neofobia) diminui drasticamente.',
    substitutions: ['Use penne ou fusilli como vagões se preferirem formatos menores de massa.']
  },
  {
    id: 'rec-espetinhoarcoiris',
    title: 'Espetinhos do Arco-Íris sem Ponta',
    description: 'Fileiras de frutas coloridas dispostas em canudinhos de silicone seguros e fáceis de pegar.',
    textureType: 'colorida',
    hiddenVeggie: false,
    prepTimeMinutes: 10,
    difficulty: 'divertido',
    category: 'divertida',
    ingredients: [
      '1 morango cortado ao meio',
      '2 rodelas de banana',
      '2 uvas sem sementes cortadas ao meio',
      '2 cubos pequenos de manga amarela',
      '1 canudo largo de silicone ou palito infantil plástico sem ponta'
    ],
    steps: [
      'Perfure as frutas no canudinho em ordem de cores: vermelho, amarelo, branco, roxo.',
      'Chame a criança de "Mestre Pintor do Arco-Íris".',
      'Peça para ela apontar ou cheirar cada cor contida no espeto de silicone.'
    ],
    sensoryTips: 'Brincar com as gradações de cores das frutas auxilia no processamento visual e as torna familiares.',
    substitutions: ['Utilize pequenos pedaços de melancia e kiwi para enriquecer com tons vermelhos e verdes.']
  },

  // 8) SENSORIAIS
  {
    id: 'rec-gelofruta',
    title: 'Pedrinhas de Gelo Sensorial',
    description: 'Cubos de água de coco gelados com frutinhas dentro para a criança chupar ou esfregar na pele em dias quentes.',
    textureType: 'solida',
    hiddenVeggie: false,
    prepTimeMinutes: 10,
    difficulty: 'medio',
    category: 'sensorial',
    ingredients: [
      '1 xícara de suco de maçã caseiro ou água de coco',
      'Pedacinhos micros de morangos, folhas de hortelã ou blueberries'
    ],
    steps: [
      'Coloque os mini pedacinhos de frutas nas cavidades da forma de gelo.',
      'Preencha com água de coco.',
      'Leve ao congelador até endurecer.',
      'Deixe a criança explorar de forma livre: tocando, chupando, deslizando as pedras na mesa preta e vendo derreter.'
    ],
    sensoryTips: 'Anestesia suavemente o paladar através do gelo, acalmando o sistema sensorial gustativo excitável e oferecendo estímulos lúdicos de tato primários.',
    substitutions: ['Use suco de melancia pura sem coar para obter gelos de cor vermelha vibrante e perfumada.']
  }
];
