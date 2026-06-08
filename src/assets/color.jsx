import { 
  Utensils, Home, Car, ShoppingCart, Gift, 
  TrendingUp, TrendingDown, DollarSign, 
  BarChart2, ArrowUp, FileText, 
  Briefcase, CreditCard, ShoppingBag, 
  Film, Wifi, Heart
} from "lucide-react";

// ─── Palette ────────────────────────────────────────────────────────────────
// #222222  Main Dark Background
// #1F2A24  Cards
// #C2D8C4  Primary Accent (sage green)
// #F2EEE6  Light Text / Highlight
// #111111  Deep Dark (borders, shadows)
// 
// NOUVEAUTES :
// #EA6113 - Orange vif (accent chaud)
// #F88F22 - Orange moyen
// #FBB931 - Jaune orangé
// #FFE3B3 - Crème clair
// #4CAF50 - Vert personnalisé 1
// #66BB6A - Vert personnalisé 2
// #81C784 - Vert personnalisé 3
// #FF6347 - Rouge tomate

export const GAUGE_COLORS = {
  Income: { 
    gradientStart: '#C2D8C4',
    gradientEnd: '#8fb892',
    text: 'text-[#C2D8C4]',
    bg: 'bg-[#1F2A24]'
  },
  Spent: { 
    gradientStart: '#FF6347',  // Rouge tomate
    gradientEnd: '#EA6113',    // Orange vif
    text: 'text-[#FF6347]',
    bg: 'bg-[#2a1f1a]'
  },
  Savings: { 
    gradientStart: '#81C784',   // Vert personnalisé 3
    gradientEnd: '#4CAF50',     // Vert personnalisé 1
    text: 'text-[#81C784]',
    bg: 'bg-[#1a2629]'
  }
};

export const COLORS = [
  '#EA6113',    // Orange vif
  '#F88F22',    // Orange moyen
  '#FBB931',    // Jaune orangé
  '#FFE3B3',    // Crème clair
  '#C2D8C4',    // Sauge
  '#4CAF50',    // Vert personnalisé
  '#66BB6A',    // Vert personnalisé 2
  '#81C784',    // Vert personnalisé 3
  '#FF6347'     // Rouge tomate
];

export const INCOME_COLORS = [
  '#C2D8C4',     // Sauge
  '#81C784',     // Vert personnalisé 3
  '#66BB6A',     // Vert personnalisé 2
  '#4CAF50',     // Vert personnalisé 1
  '#EA6113'      // Orange vif
];

export const EXPENSE_COLORS = [
  '#FF6347',     // Rouge tomate
  '#EA6113',     // Orange vif
  '#F88F22',     // Orange moyen
  '#FBB931',     // Jaune orangé
  '#FFE3B3'      // Crème clair
];

export const CATEGORY_ICONS_Inc = {
  Salary: <TrendingUp className="w-4 h-4" />,
  Freelance: <BarChart2 className="w-4 h-4" />,
  Investment: <ArrowUp className="w-4 h-4" />,
  Bonus: <FileText className="w-4 h-4" />,
  Other: <DollarSign className="w-4 h-4" />
};

export const CATEGORY_ICONS = {
  Food: <Utensils className="w-4 h-4" />,
  Housing: <Home className="w-4 h-4" />,
  Transport: <Car className="w-4 h-4" />,
  Shopping: <ShoppingCart className="w-4 h-4" />,
  Entertainment: <Gift className="w-4 h-4" />,
  Utilities: <Home className="w-4 h-4" />,
  Healthcare: <Gift className="w-4 h-4" />,
  Salary: <TrendingUp className="w-4 h-4" />,
  Freelance: <TrendingDown className="w-4 h-4" />,
  Other: <DollarSign className="w-4 h-4" />
};

export const INCOME_CATEGORY_ICONS = {
  Salary: <Briefcase className="w-5 h-5 text-[#4CAF50]" />,        // Vert personnalisé
  Freelance: <CreditCard className="w-5 h-5 text-[#66BB6A]" />,    // Vert personnalisé 2
  Investment: <TrendingUp className="w-5 h-5 text-[#81C784]" />,   // Vert personnalisé 3
  Gift: <Gift className="w-5 h-5 text-[#C2D8C4]" />,               // Sauge
  Other: <DollarSign className="w-5 h-5 text-[#FBB931]" />,        // Jaune orangé
};

export const EXPENSE_CATEGORY_ICONS = {
  Food: <Utensils className="w-5 h-5 text-[#FF6347]" />,            // Rouge tomate
  Housing: <Home className="w-5 h-5 text-[#EA6113]" />,            // Orange vif
  Transport: <Car className="w-5 h-5 text-[#F88F22]" />,           // Orange moyen
  Shopping: <ShoppingBag className="w-5 h-5 text-[#FBB931]" />,    // Jaune orangé
  Entertainment: <Film className="w-5 h-5 text-[#FFE3B3]" />,      // Crème clair
  Utilities: <Wifi className="w-5 h-5 text-[#FF6347]" />,          // Rouge tomate
  Healthcare: <Heart className="w-5 h-5 text-[#EA6113]" />,        // Orange vif
  Other: <ShoppingCart className="w-5 h-5 text-[#F88F22]" />,      // Orange moyen
};

export const colorClasses = {
  income: {
    bg: "bg-[#1F2A24]",
    text: "text-[#4CAF50]",                    // Vert personnalisé
    border: "border-[#4CAF50]/40",
    ring: "ring-[#4CAF50]",
    button: "bg-[#4CAF50] hover:bg-[#66BB6A] text-[#111111]",
    iconBg: "bg-[#1F2A24] text-[#4CAF50]",
    gradient: "from-[#4CAF50] to-[#81C784]",
  },
  expense: {
    bg: "bg-[#2a1f1a]",
    text: "text-[#FF6347]",                    // Rouge tomate
    border: "border-[#FF6347]/40",
    ring: "ring-[#FF6347]",
    button: "bg-[#FF6347] hover:bg-[#EA6113] text-[#F2EEE6]",
    iconBg: "bg-[#2a1f1a] text-[#FF6347]",
    gradient: "from-[#FF6347] to-[#EA6113]",
  },
};

// Nouvelles couleurs pour les accents chauds
export const WARM_COLORS = {
  primary: '#EA6113',      // Orange vif
  secondary: '#F88F22',    // Orange moyen
  tertiary: '#FBB931',     // Jaune orangé
  light: '#FFE3B3',        // Crème clair
  tomato: '#FF6347',       // Rouge tomate
};

// Nouvelles couleurs pour les accents verts
export const GREEN_COLORS = {
  light: '#81C784',        // Vert clair personnalisé
  medium: '#66BB6A',       // Vert moyen personnalisé
  dark: '#4CAF50',         // Vert foncé personnalisé
  sage: '#C2D8C4',         // Sauge original
};