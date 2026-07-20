/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  Sparkles,
  Check,
  ChevronUp,
  ChevronDown,
  Info,
  Menu
} from "lucide-react";

import { Flavor, CartItem } from "./types";
import ChilloLogo from "./components/ChilloLogo";
import PalmTree from "./components/PalmTree";
import RotatingBadge from "./components/RotatingBadge";
import ChilloCan from "./components/ChilloCan";
import MascotSkater from "./components/MascotSkater";
import FloatingCloud from "./components/FloatingCloud";
import ProductCard from "./components/ProductCard";
import ProductDetailView from "./components/ProductDetailView";
import CartView from "./components/CartView";
import CheckoutView from "./components/CheckoutView";
import ContactView from "./components/ContactView";
import AboutView from "./components/AboutView";
import OurMamajuanasView from "./components/OurMamajuanasView";
import Footer from "./components/Footer";

// Multilingual translations
const TRANSLATIONS = {
  EN: {
    home: "Home",
    shop: "Shop",
    ourCoffees: "Our Mamajuanas",
    aboutUs: "About Us",
    contact: "Contact",
    orderNow: "Order Now",
    checkout: "Simulate Checkout",
    cartTitle: "Can Carrier Case",
    emptyCart: "Your carrier is empty! Fill it with delicious Chillo cans.",
    total: "Total",
    checkoutSuccess: "Awesome! Your Chillo order is on the way! 🛹☕",
    keepSkating: "Keep Skating & Chilling",
    spinTip: "Tip: Click the can to view nutrition facts!",
    backToHome: "Back to Home",
    quantity: "Qty",
    addedToCart: "Added to Carrier!",
    addToCart: "Add to Carrier (+ $4.50)",
    backLabel: "Nutrition Board",
    caseOf: "Case of 6 Cans"
  },
  ES: {
    home: "Inicio",
    shop: "Tienda",
    ourCoffees: "Nuestras Mamajuanas",
    aboutUs: "Nosotros",
    contact: "Contacto",
    orderNow: "Ordenar Ya",
    checkout: "Simular Compra",
    cartTitle: "Caja de Latas",
    emptyCart: "¡Tu caja está vacía! Llénala con deliciosas latas de Chillo.",
    total: "Total",
    checkoutSuccess: "¡Excelente! ¡Tu pedido de Chillo está en camino! 🛹☕",
    keepSkating: "Sigue patinando y disfrutando",
    spinTip: "Tip: ¡Haz clic en la lata para ver la info nutricional!",
    backToHome: "Volver",
    quantity: "Cant",
    addedToCart: "¡Agregado a la caja!",
    addToCart: "Agregar a la caja (+ $4.50)",
    backLabel: "Tabla Nutricional",
    caseOf: "Caja de 6 Latas"
  }
};

const FLAVORS: Flavor[] = [
  {
    id: "citrus",
    name: "Tamano Chata 350 Onzas",
    subtitle: "Yuzu Lemon Herb Surge",
    price: 120,
    currency: "RD$",
    slogan: "Experience a vibrant crash of sun-kissed Japanese yuzu citrus juice, sour lemons, and a robust double-shot infusion of authentic Mamajuana wood barks.",
    sloganEs: "Experimenta una vibrante mezcla de cítrico de yuzú japonés, limones ácidos y una infusión robusta de doble carga de cortezas de madera de Mamajuana auténtica.",
    titleBg: "ELECTRIC CLARITY BURST",
    titleBgEs: "EXPLOSIÓN DE CLARIDAD",
    desc1Title: "YUZU SQUEEZE",
    desc1TitleEs: "EXPRIMIDO DE YUZU",
    desc1Text: "Real cold-pressed yuzu fruit acids provide refreshing vitamin C and citrus electrolytes for prompt rehydration.",
    desc1TextEs: "Los ácidos reales de fruta de yuzu prensados en frío proporcionan vitamina C refrescante y electrolitos cítricos para una rápida rehidratación.",
    desc2Title: "ACID CLARITY",
    desc2TitleEs: "CLARIDAD ÁCIDA",
    desc2Text: "Natural citric and malic food acids work synergistically with barks to maximize metabolic oxygen flow.",
    desc2TextEs: "Los ácidos naturales cítricos y málicos trabajan de manera sinérgica con las cortezas para maximizar el flujo metabólico de oxígeno.",
    theme: {
      primary: "#fbd115",
      skyStart: "#ffdb6a",
      skyEnd: "#fff6ca",
      canBg: "#fbca17",
      accentLine: "#ffffff",
      textColor: "#1d2c33",
      badgeBg: "#52ebd1",
      bubbleColors: ["#ffffff", "#ffd51a", "#ff5b5b", "#36ebd1"]
    },
    logoColor: "#fbca17",
    badgeText: "VITAMIN BOOST",
    badgeTextEs: "IMPULSO VITAMÍNICO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781446055/mama_chata_lpf5v7.png"
  },
  {
    id: "coco",
    name: "Tamano Viper 20 Onzas",
    subtitle: "Coconut Water Brew",
    price: 65,
    currency: "RD$",
    slogan: "We believe in transforming your Mamajuana experience into a moment of pure bliss. Our meticulously handcrafted bottles bring together the finest Dominican roots and exotic coconut infusions to elevate your ritual.",
    sloganEs: "Creemos en transformar tu experiencia de Mamajuana en un momento de pura felicidad. Nuestras botellas meticulosamente hechas a mano unen las mejores raíces dominicanas e infusiones exóticas de coco para elevar tu ritual.",
    titleBg: "BOOST YOUR ENERGY",
    titleBgEs: "ELEVA TU ENERGÍA",
    desc1Title: "DIVERSE FLAVOURS",
    desc1TitleEs: "SABORES DIVERSOS",
    desc1Text: "Our blends are expertly crafted to bring you unique and delightful flavor profiles using all-natural ingredients.",
    desc1TextEs: "Nuestras mezclas están diseñadas de forma experta para traerte perfiles de sabor únicos y encantadores usando ingredientes naturales.",
    desc2Title: "AUTHENTIC ROOTS",
    desc2TitleEs: "RAÍCES AUTÉNTICAS",
    desc2Text: "We source the finest organic Mamajuana barks and roots from sustainable cooperative farms around the Dominican Republic.",
    desc2TextEs: "Obtenemos las mejores raíces y cortezas orgánicas de Mamajuana de granjas cooperativas sostenibles en toda la República Dominicana.",
    theme: {
      primary: "#52ebd1",
      skyStart: "#26d4fc",
      skyEnd: "#edfcfd",
      canBg: "#3ce0c6",
      accentLine: "#ffd11a",
      textColor: "#1d2c33",
      badgeBg: "#fffb24",
      bubbleColors: ["#ffffff", "#52ebd1", "#ffff33", "#ffd11a"]
    },
    logoColor: "#2be0c2",
    badgeText: "PURE & HONEST",
    badgeTextEs: "PURO Y SINCERO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781444153/mama_chata_ej727j.png"
  },
  {
    id: "matcha",
    name: "Mini 10 Onzas",
    subtitle: "Ceremonial Matcha Tea & Herbs",
    price: 40,
    currency: "RD$",
    slogan: "Discover the synergy of ceremonial stone-ground Japanese matcha paired with smooth slow-infused traditional Mamajuana roots for a focused, clean wave of creative energy.",
    sloganEs: "Descubre la sinergia del matcha japonés ceremonial molido a la piedra emparejado con raíces de Mamajuana tradicionales infundidas lentamente para una ola limpia y concentrada de energía creativa.",
    titleBg: "CEREMONIAL GREEN ENERGY",
    titleBgEs: "ENERGÍA VERDE CEREMONIAL",
    desc1Title: "KYOTO LEAF",
    desc1TitleEs: "HOJA DE KIOTO",
    desc1Text: "Formulated with hand-shelled stone-ground Uji green tea leaves for unmatched antioxidant density and calm focus.",
    desc1TextEs: "Formulado con hojas de té verde de Uji molidas a mano y piedra para una densidad de antioxidantes inigualable y enfoque en calma.",
    desc2Title: "ALPHA ACCENT",
    desc2TitleEs: "IMPULSO ALFA",
    desc2Text: "L-Theanine amino acids combined with clean organic herbs stimulates focused alpha brainwaves for peak clarity.",
    desc2TextEs: "Los aminoácidos de L-teanina combinados con hierbas orgánicas limpias estimulan las ondas cerebrales alfa para una máxima claridad.",
    theme: {
      primary: "#56d080",
      skyStart: "#9ce291",
      skyEnd: "#dbfdca",
      canBg: "#49c575",
      accentLine: "#fffebc",
      textColor: "#1d2c33",
      badgeBg: "#ffd11a",
      bubbleColors: ["#ffffff", "#56d080", "#e1fbd2", "#ffd11a"]
    },
    logoColor: "#49c575",
    badgeText: "100% ORGANIC",
    badgeTextEs: "100% ORGÁNICO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781446657/mini_mama_lsphb3.png"
  },
  {
    id: "classic",
    name: "GALON",
    price: 500.00,
    currency: "RD$",
    subtitle: "Double Vanilla Power Brew",
    slogan: "Revisit the legendary classic taste of double-filtered Mamajuana roots and bark, sweetened organically with high-quality honey and Madagascar vanilla orchid pods.",
    sloganEs: "Vuelve a visitar el legendario sabor clásico de raíces y cortezas de Mamajuana doblemente filtradas, endulzadas orgánicamente con miel de alta calidad y vainas de vainilla de Madagascar.",
    titleBg: "CLASSIC STRENGTH SURGE",
    titleBgEs: "OLEADA DE FUERZA CLÁSICA",
    desc1Title: "VANILLA PODS",
    desc1TitleEs: "VAINAS DE VAINILLA",
    desc1Text: "Brewed with authentic premium whole vanilla pods from Madagascar, offering delicious velvety textures.",
    desc1TextEs: "Infundido con auténticas vainas de vainilla enteras de primera calidad de Madagascar, ofreciendo deliciosas texturas aterciopeladas.",
    desc2Title: "STRENGTH ENGINE",
    desc2TitleEs: "MOTOR DE FUERZA",
    desc2Text: "Double-filter extraction packs raw natural energy compounds for continuous cellular strength & recovery.",
    desc2TextEs: "La extracción de doble filtro aporta compuestos de energía natural para la fuerza celular y recuperación continua.",
    theme: {
      primary: "#c0804c",
      skyStart: "#ecbc8d",
      skyEnd: "#fdf1d4",
      canBg: "#b5723b",
      accentLine: "#ffff55",
      textColor: "#1d2c33",
      badgeBg: "#fffb24",
      bubbleColors: ["#ffffff", "#e09054", "#fff5b5", "#33ebd1"]
    },
    logoColor: "#b5723b",
    badgeText: "LEGENDARY POWER",
    badgeTextEs: "PODER LEGENDARIO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781447618/galon_mama_glcbz7.png"
  },
  {
    id: "mocha",
    name: "LITRO NORMAL",
    price: 230,
    currency: "RD$",
    subtitle: "Minty Double Herb Extract",
    slogan: "Experience a refreshing blast of peppermint combined with fine Dominican cocoa cremas and classic Mamajuana barks, built for skate rides and sunny Dominican afternoons.",
    sloganEs: "Experimenta una explosión refrescante de menta combinada con crema de cacao dominicano y cortezas clásicas de Mamajuana, hecha de forma ideal para paseos en patineta y tardes de sol dominicanas.",
    titleBg: "FRESH MINT CHOCOLATE",
    titleBgEs: "MENTA Y CHOCOLATE FRESCO",
    desc1Title: "GARDEN MINT",
    desc1TitleEs: "MENTA DE JARDÍN",
    desc1Text: "Real cold-pressed steam-distilled peppermint leaves support breathing clarity and metabolic freshness while active.",
    desc1TextEs: "Las hojas reales de menta destiladas al vapor y prensadas en frío apoyan la claridad respiratoria y la frescura metabólica mientras estás activo.",
    desc2Title: "DARK MOCHA",
    desc2TitleEs: "MOCHA OSCURO",
    desc2Text: "Our fine chocolate crema reduces natural bitterness for a velvety shake texture that feels like dessert.",
    desc2TextEs: "Nuestra fina crema de chocolate reduce el amargor natural para una textura de batido aterciopelada que parece un postre.",
    theme: {
      primary: "#80f488",
      skyStart: "#3cd070",
      skyEnd: "#dbfdca",
      canBg: "#5fc681",
      accentLine: "#dcfce7",
      textColor: "#1d2c33",
      badgeBg: "#3ce0c6",
      bubbleColors: ["#ffffff", "#5fc681", "#dcfce7", "#13b977"]
    },
    logoColor: "#5fc681",
    badgeText: "MINTY FRESH",
    badgeTextEs: "FRESCO Y MENTOLADO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781140796/litro_normal_-_Edited_-_Edited_qmlwww.png"
  },
  {
    id: "hazelnut",
    name: "Chata Lista Para Tomar",
    subtitle: "Sweet Filbert Crema Surge",
    price: 350,
    currency: "RD$",
    slogan: "A comforting rich blend of slow-infused Mamajuana sweet roots mixed with organic maple syrup and real cold-milled sweet hazelnut milk.",
    sloganEs: "Una rica y reconfortante mezcla de raíces dulces de Mamajuana de infusión lenta combinadas con jarabe de arce orgánico y leche real de avellana dulce molida en frío.",
    titleBg: "NUTTY GOLDEN STAMINA",
    titleBgEs: "RESISTENCIA DE AVELLANA",
    desc1Title: "SWEET HAZEL",
    desc1TitleEs: "AVELLANA DULCE",
    desc1Text: "Made with authentic organic hazelnuts offering natural magnesium and unsaturated plant fats to sustain energy.",
    desc1TextEs: "Hecho con avellanas orgánicas auténticas que ofrecen magnesio natural y grasas vegetales insaturadas para mantener la energía.",
    desc2Title: "MAPLE SWEET",
    desc2TitleEs: "DULZURA DE ARCE",
    desc2Text: "Sweetened with a touch of authentic organic maple syrup for a mineral-dense alternative to processed sugars.",
    desc2TextEs: "Endulzado con un toque de auténtico jarabe de arce orgánico para una alternativa mineral densa a los azúcares procesados.",
    theme: {
      primary: "#f59e0b",
      skyStart: "#ffdb6a",
      skyEnd: "#faf5ff",
      canBg: "#eab308",
      accentLine: "#ffffff",
      textColor: "#1d2c33",
      badgeBg: "#fb3a2f",
      bubbleColors: ["#ffffff", "#eab308", "#fef08a", "#f97316"]
    },
    logoColor: "#eab308",
    badgeText: "ROYAL HAZELNUT",
    badgeTextEs: "AVELLANA REAL",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781138810/1_oj12eu.png"
  },
  {
    id: "mapa",
    name: "DOMINICAN MAP",
    subtitle: "Dominican Herbal Heritage Map",
    price: 150,
    currency: "RD$",
    slogan: "A beautifully hand-illustrated artistic map documenting the rich historical trails, wild root harvest points, and legendary cooperative micro-farms across the Dominican Republic.",
    sloganEs: "Un mapa artístico maravillosamente ilustrado a mano que documenta los ricos senderos históricos, los puntos de cosecha de raíces silvestres y las legendarias microgranjas cooperativas en toda la República Dominicana.",
    titleBg: "HERITAGE MAP SOUVENIR",
    titleBgEs: "RECUERDO DEL MAPA DE PATRIMONIO",
    desc1Title: "HAND ILLUSTRATED",
    desc1TitleEs: "ILUSTRADO A MANO",
    desc1Text: "Beautifully custom drawn by local artists capturing the historical origin routes of the natural Taino wood barks.",
    desc1TextEs: "Hermosamente dibujado a mano por artistas locales, capturando las rutas de origen histórico de las maderas de Mamajuana nativas.",
    desc2Title: "COLLECTIBLE FORMAT",
    desc2TitleEs: "FORMATO COLECCIONABLE",
    desc2Text: "Printed on premium heavy textured eco-parchment paper, ready to frame in your study, bar, or bedroom.",
    desc2TextEs: "Impreso en papel de eco-pergamino texturizado premium pesado, listo para enmarcar en tu estudio, bar o habitación.",
    theme: {
      primary: "#ec6d4c",
      skyStart: "#ff9f80",
      skyEnd: "#fff3f0",
      canBg: "#f76944",
      accentLine: "#ffd11a",
      textColor: "#1d2c33",
      badgeBg: "#fffb24",
      bubbleColors: ["#ffffff", "#f76944", "#ffd11a", "#7eed9d"]
    },
    logoColor: "#f76944",
    badgeText: "SOUVENIR MAP",
    badgeTextEs: "MAPA DE RECUERDO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781529739/mapa_-_Edited_iueqz0.png"
  },
  {
    id: "stix",
    name: "LITRO CUADRADO SIN FORO",
    subtitle: "Raw Wood Barks & Sweet Herbs",
    price: 450,
    currency: "RD$",
    slogan: "Create your own traditional brew at home. This custom dry mixture features the finest native Dominican wood barks, roots, and sweet botanical leaves, pre-cured for optimal flavor extraction.",
    sloganEs: "Crea tu propia bebida tradicional en casa. Esta mezcla seca artesanal contiene las mejores cortezas de madera, raíces y hojas botánicas dulces nativas dominicanas, precuradas para una extracción óptima del sabor.",
    titleBg: "DRY MIX BAG",
    titleBgEs: "BOLSA DE MEZCLA SECA",
    desc1Title: "RAW BOTANICALS",
    desc1TitleEs: "BOTÁNICOS CRUDOS",
    desc1Text: "Authentic Dominican barks including Bejuco Caro, Palo Brasil, and Canelilla hand-harvested by local cooperatives.",
    desc1TextEs: "Auténticas cortezas dominicanas que incluyen Bejuco Caro, Palo Brasil y Canelilla cosechadas a mano por cooperativas locales.",
    desc2Title: "REUSABLE FORMAT",
    desc2TitleEs: "FORMATO REUTILIZABLE",
    desc2Text: "Cure once with sweet honey and red wine, then refill with rum up to 15-20 times for years of premium traditional Mamajuana.",
    desc2TextEs: "Cura una vez con miel dulce y vino tinto, luego rellena con ron hasta 15 o 20 veces para obtener años de Mamajuana tradicional premium.",
    theme: {
      primary: "#ded4b9",
      skyStart: "#e8dfcb",
      skyEnd: "#fdfbfa",
      canBg: "#d5c8a5",
      accentLine: "#ffd11a",
      textColor: "#1d2c33",
      badgeBg: "#e95433",
      bubbleColors: ["#ffffff", "#d5c8a5", "#ffd11a", "#e95433"]
    },
    logoColor: "#c2b48c",
    badgeText: "SOUVENIR STIX",
    badgeTextEs: "ESTUCHES DE RECUERDO",
    image: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781530198/stix_uzbuyk.png"
  }
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lang, setLang] = useState<"EN" | "ES">("ES");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"idle" | "done">("idle");
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState("");
  const [isCartOscillating, setIsCartOscillating] = useState(false);

  const [currentView, setCurrentView] = useState<"home" | "product-detail" | "cart" | "checkout" | "contact" | "about" | "our-mamajuanas">("home");
  const [selectedFlavor, setSelectedFlavor] = useState<Flavor | null>(null);

  const activeFlavor = currentView === "product-detail" && selectedFlavor ? selectedFlavor : FLAVORS[activeIndex];
  const t = TRANSLATIONS[lang];

  // Particle list for bubbly atmosphere
  const [particles, setParticles] = useState<Array<{ id: number; left: number; delay: number; scale: number; duration: number }>>([]);

  useEffect(() => {
    // Generate static bubbles particles
    const list = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 95,
      delay: Math.random() * 5,
      scale: 0.4 + Math.random() * 0.8,
      duration: 3 + Math.random() * 5,
    }));
    setParticles(list);
  }, []);

  const changeFlavor = (direction: "next" | "prev") => {
    if (direction === "next") {
      setActiveIndex((prev) => (prev + 1) % FLAVORS.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + FLAVORS.length) % FLAVORS.length);
    }
  };

  const cycleLanguage = () => {
    setLang((prev) => {
      if (prev === "EN") return "ES";
      return "EN";
    });
  };

  // Cart operations
  const addToCart = (flavor: Flavor) => {
    addCartItem({
      id: `${flavor.id}-single-${Date.now()}`,
      name: `${flavor.name} (Single Can)`,
      flavorId: flavor.id,
      quantity: 1,
      price: flavor.price !== undefined ? flavor.price : 4.5,
      currency: flavor.currency,
      sizeLabel: "Single Can (355ml)"
    });
  };

  const addCartItem = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === newItem.name);
      if (existing) {
        return prev.map((item) =>
          item.name === newItem.name ? { ...item, quantity: item.quantity + newItem.quantity } : item
        );
      }
      return [...prev, newItem];
    });

    setIsCartOscillating(true);
    setTimeout(() => {
      setIsCartOscillating(false);
    }, 800);

    setNotificationMsg(`${newItem.name} ${t.addedToCart}`);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 2500);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const triggerCheckout = () => {
    setIsCartOpen(false);
    setCurrentView("checkout");
  };

  const resetCheckout = () => {
    setCart([]);
    setCheckoutStep("idle");
    setIsCartOpen(false);
    setCurrentView("home");
  };

  return (
    <div
      className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden font-sans pb-8"
      style={{
        background: "#9ae5f6",
        color: activeFlavor.theme.textColor,
      }}
    >
      {/* 3 Redesigned soft-drifting clouds moving at half-speed */}
      <FloatingCloud initialX={15} initialY={10} duration={110} size={180} opacity={0.5} />
      <FloatingCloud initialX={50} initialY={22} duration={90} size={240} opacity={0.6} />
      <FloatingCloud initialX={80} initialY={14} duration={120} size={200} opacity={0.45} />

      {/* Beautiful Floating Palm tree, leaning at 45 degrees, cropped and sticking out from the left */}
      <PalmTree />

      {/* Floating carbonation bubbles of active flavor theme */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {particles.map((p) => {
          const randColor = activeFlavor.theme.bubbleColors[p.id % activeFlavor.theme.bubbleColors.length];
          return (
            <motion.div
              key={p.id}
              initial={{ y: "110vh", opacity: 0 }}
              animate={{
                y: ["115vh", "-15vh"],
                x: ["0px", `${(p.id % 3 === 0 ? 10 : -10) * Math.sin(p.id)}px`, "0px"],
                opacity: [0, 0.45, 0.65, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full border border-[#1d2c33]/20"
              style={{
                left: `${p.left}%`,
                width: `${12 * p.scale}px`,
                height: `${12 * p.scale}px`,
                backgroundColor: randColor,
              }}
            />
          );
        })}
      </div>

      {/* Dynamic Slide In Toast Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -35, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 bg-[#1d2c33] text-white px-5 py-3 rounded-2xl md:rounded-full flex items-center gap-2.5 shadow-2xl z-50 font-chunky text-xs uppercase tracking-widest border border-white/20 w-fit max-w-[280px] md:max-w-none whitespace-normal md:whitespace-nowrap text-center md:text-left"
          >
            <Sparkles className="w-4 h-4 text-[#ffd11a] shrink-0 animate-pulse" />
            <span className="text-[15px]" style={{ fontSize: "15px" }}>{notificationMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Header */}
      <header className="relative w-full max-w-7xl mx-auto px-4 sm:px-8 py-5 sm:py-6 flex items-center justify-between z-40">
        <div className="flex items-center gap-3">
          {/* Hamburger Menu Trigger for Mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 border-2 border-[#1d2c33] rounded-full bg-white text-[#1d2c33] hover:bg-[#e3f4f6] transition duration-200 cursor-pointer shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6 md:w-5 md:h-5" />
          </button>

          {/* Bubbly Logo */}
          <div
            onClick={() => {
              setCurrentView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="cursor-pointer"
          >
            <ChilloLogo />
          </div>
        </div>

        {/* Center menu */}
        <nav className="hidden md:flex items-center gap-7 font-chunky text-sm font-bold uppercase tracking-widest select-none text-[#1d2c33]">
          <button
            onClick={() => {
              setCurrentView("our-mamajuanas");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="hover:opacity-60 transition cursor-pointer relative py-1"
          >
            {t.ourCoffees.toUpperCase()}
          </button>
          <button
            onClick={() => {
              setCurrentView("about");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="hover:opacity-60 transition cursor-pointer relative py-1"
          >
            {t.aboutUs.toUpperCase()}
          </button>
          <button
            onClick={() => {
              setCurrentView("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="hover:opacity-60 transition cursor-pointer relative py-1"
          >
            {t.contact.toUpperCase()}
          </button>
        </nav>

        {/* Header Right Action Group */}
        <div className="flex items-center gap-3 sm:gap-4 pointer-events-auto">
          {/* Order button pill */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            animate={isCartOscillating ? {
              scale: [1, 1.25, 0.85, 1.15, 0.95, 1.05, 1]
            } : cartItemCount > 0 ? {
              scale: [1, 1.15, 1]
            } : { scale: 1 }}
            transition={isCartOscillating ? {
              duration: 0.7,
              ease: "easeInOut"
            } : cartItemCount > 0 ? {
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut"
            } : { type: "spring", stiffness: 400, damping: 15 }}
            onClick={() => setCurrentView("cart")}
            className={`font-chunky text-xs font-bold uppercase tracking-widest border-2 border-[#1d2c33] px-5 py-2.5 rounded-full transition duration-200 cursor-pointer text-[#1d2c33] flex items-center gap-2 ${
              cartItemCount > 0 
                ? "bg-[#ffecd6] hover:bg-[#ffd9b3]" 
                : "bg-white hover:bg-[#1d2c33] hover:text-white"
            }`}
          >
            <ShoppingCart className="w-[22px] h-[22px] md:w-[18px] md:h-[18px]" />
            <span className="hidden sm:inline text-[14px]">{t.orderNow}</span>
            {cartItemCount > 0 && (
              <span className="bg-[#fb3a2f] text-white text-[14px] w-5 h-5 flex items-center justify-center rounded-full ml-1 border border-[#1d2c33]">
                {cartItemCount}
              </span>
            )}
          </motion.button>

          {/* Language cycle selector circle */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={cycleLanguage}
            className="hidden md:flex font-chunky text-xs font-bold w-10 h-10 border-2 border-[#1d2c33] rounded-full items-center justify-center hover:bg-[#1d2c33] hover:text-white transition duration-200 cursor-pointer text-[#1d2c33]"
            title="Change Language"
          >
            {lang === "ES" ? "EN" : "ES"}
          </motion.button>
        </div>
      </header>

      {/* Main Interactive Hero Workspace */}
      {currentView === "home" && (
        <>
          <main className="relative flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col justify-center py-6 sm:py-10 z-20">
            {/* Tasty and Healthy Custom Typography Layer */}
            <div className="relative lg:absolute left-0 lg:left-4 xl:left-8 top-0 lg:top-[30%] translate-x-0 lg:-translate-x-[20%] translate-y-0 lg:-translate-y-[52%] z-30 pointer-events-none select-none max-w-[95%] lg:max-w-[65%] mx-auto lg:mx-0 w-full text-center lg:text-left mb-8 lg:mb-0 flex flex-col items-center lg:items-start">
              <div 
                className="font-mystery flex flex-col tracking-[0.02em] text-[#ffd11a] leading-[0.85] select-none text-center lg:text-left"
                style={{
                  fontFamily: '"Rum Raisin", sans-serif',
                  WebkitTextStroke: "2.5px #1d2c33",
                  textShadow: "0 6px 0 #1d2c33"
                }}
              >
                <span className="text-[4.8rem] xs:text-[5.8rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10.5rem] leading-none">
                  {lang === "ES" ? "Sabroso" : "Tasty"}
                </span>
                <div className="flex items-baseline justify-center lg:justify-start gap-x-2 sm:gap-x-4 leading-none mt-2 sm:mt-4">
                  <span className="text-[3rem] xs:text-[3.6rem] sm:text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] xl:text-[6.5rem] leading-none">
                    {lang === "ES" ? "y" : "and"}
                  </span>
                  <span className="text-[4.8rem] xs:text-[5.8rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10.5rem] leading-none">
                    {lang === "ES" ? "Saludable" : "Healthy"}
                  </span>
                </div>
              </div>
            </div>

            {/* Taller Aspect Video Billboard Frame to show entire bottle */}
            <div className="relative w-full max-w-[92%] sm:max-w-[80%] mx-auto aspect-[1.1/1] rounded-[2.5rem] bg-[#fffdf2] overflow-hidden flex flex-col justify-center">
              
              {/* Background Video */}
              <div className="absolute inset-0 w-full h-full z-0 overflow-hidden bg-transparent">
                <AnimatePresence mode="wait">
                  <motion.video
                    key={activeFlavor.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    src="https://res.cloudinary.com/dkicj8zmk/video/upload/v1780193350/Blue_Background_Update_x2g6pv.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                </AnimatePresence>
                {/* Subtle overlay on top of background video for optimal text contrast */}
                <div className="absolute inset-0 bg-white/5 pointer-events-none" />
              </div>

              {/* Star Burst Image on the right side of the bottle */}
              <motion.img
                initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                animate={{
                  opacity: 1,
                  scale: [1, 1.05, 1],
                  y: [0, -8, 0],
                  rotate: [5, 10, 5],
                }}
                transition={{
                  initial: { duration: 0.7 },
                  scale: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                  y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
                  rotate: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                }}
                src="https://res.cloudinary.com/dkicj8zmk/image/upload/v1782160895/star_burst_eon0ay.png"
                alt="Star Burst Accent"
                referrerPolicy="no-referrer"
                className="absolute right-[4%] sm:right-[-2%] md:right-[1%] lg:right-[3%] top-[28%] sm:top-[31%] w-[41%] sm:w-[31%] min-w-[130px] sm:min-w-[110px] max-w-[235px] z-10 pointer-events-none select-none drop-shadow-[0_10px_15px_rgba(0,0,0,0.15)]"
              />

            </div>
          </main>

          {/* Product Store Showcase Products Section */}
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-10 z-20 relative">
            <section id="coffees-section" className="relative mt-8 py-12 border-t-4 border-[#1d2c33]/10 scroll-mt-24">
              <div className="text-center mb-12">
                <h2 className="font-chunky text-3xl sm:text-5xl font-black uppercase tracking-tight text-[#1d2c33]">
                  {lang === "EN" ? "choose at your preference" : "elige a tu preferencia"}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
                {FLAVORS.map((flav, index) => (
                  <ProductCard
                    key={flav.id}
                    flavor={flav}
                    lang={lang}
                    isFirst={index === 0}
                    onViewDetails={(flavor) => {
                      setSelectedFlavor(flavor);
                      setCurrentView("product-detail");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                ))}
              </div>
            </section>
          </div>
        </>
      )}

      {currentView === "product-detail" && (
        <ProductDetailView
          flavor={activeFlavor}
          onBack={() => {
            setCurrentView("home");
            window.scrollTo({ top: 0 });
          }}
          onAddToCart={(newItem) => {
            addCartItem(newItem);
          }}
          lang={lang}
        />
      )}

      {currentView === "cart" && (
        <CartView
          cart={cart}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onKeepShopping={() => {
            setCurrentView("home");
            window.scrollTo({ top: 0 });
          }}
          onProceedToCheckout={() => {
            setCurrentView("checkout");
            window.scrollTo({ top: 0 });
          }}
          lang={lang}
        />
      )}

      {currentView === "checkout" && (
        <CheckoutView
          cart={cart}
          onCancel={() => {
            setCurrentView("cart");
            window.scrollTo({ top: 0 });
          }}
          onOrderSuccess={(details) => {
            setCart([]);
            setCurrentView("home");
            setNotificationMsg(lang === "ES" ? "¡Pedido realizado! ¡Despachando repartidores! 🛹☕" : "Order Placed! Dispatching Drivers! 🛹☕");
            setShowNotification(true);
            setTimeout(() => {
              setShowNotification(false);
            }, 3000);
            window.scrollTo({ top: 0 });
          }}
          lang={lang}
        />
      )}

      {currentView === "contact" && (
        <ContactView
          onBack={() => {
            setCurrentView("home");
            window.scrollTo({ top: 0 });
          }}
          lang={lang}
        />
      )}

      {currentView === "about" && (
        <AboutView
          onBack={() => {
            setCurrentView("home");
            window.scrollTo({ top: 0 });
          }}
          lang={lang}
        />
      )}

      {currentView === "our-mamajuanas" && (
        <OurMamajuanasView
          onBack={() => {
            setCurrentView("home");
            window.scrollTo({ top: 0 });
          }}
          onGoToShop={() => {
            setCurrentView("home");
            setTimeout(() => {
              const el = document.getElementById("coffees-section");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 150);
          }}
          lang={lang}
        />
      )}

      {currentView !== "checkout" && (
        <Footer lang={lang} />
      )}

      {/* ===================== SIDEBAR: MOBILE LEFT MENU DRAWER ===================== */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 w-full h-full z-50 pointer-events-auto select-none">
            {/* Dark backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
            />

            {/* Left side drawer panel - occupies 80% screen width */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute left-0 top-0 bottom-0 w-[80%] max-w-[80vw] bg-[#fffdf2] border-r-4 border-[#1d2c33] p-6 sm:p-8 flex flex-col justify-between pointer-events-auto text-[#1d2c33]"
            >
              <div>
                {/* Header inside Mobile Menu */}
                <div className="flex items-center justify-between pb-4 border-b-2 border-[#1d2c33]">
                  <div className="font-chunky text-[17px] font-bold text-[#1d2c33] tracking-tight uppercase flex flex-col items-start gap-1 leading-none">
                    <span className="bg-[#1d2c33] text-[#fffdf2] px-2.5 py-1.5 rounded-xl text-center text-[12px] tracking-normal">MAMAJUANA</span>
                    <span className="text-[#1d2c33] tracking-widest font-extrabold pl-1 text-[15px]" style={{ fontSize: "15px" }}>RAMON</span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-10 h-10 rounded-full border-2 border-[#1d2c33] bg-white flex items-center justify-center hover:bg-[#fb3a2f] hover:text-white transition-colors cursor-pointer shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Nav Links in Mobile Drawer */}
                <div className="flex flex-col gap-5 mt-8 font-chunky text-base sm:text-lg font-bold uppercase tracking-widest text-[#1d2c33]">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setCurrentView("our-mamajuanas");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full text-left py-2 border-b border-[#1d2c33]/10 hover:text-[#fb3a2f] transition-colors"
                  >
                    {t.ourCoffees}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setCurrentView("about");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full text-left py-2 border-b border-[#1d2c33]/10 hover:text-[#fb3a2f] transition-colors"
                  >
                    {t.aboutUs}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setCurrentView("contact");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full text-left py-2 hover:text-[#fb3a2f] transition-colors"
                  >
                    {t.contact}
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      cycleLanguage();
                    }}
                    className="w-full text-left py-3 border-t-[3px] border-[#1d2c33] mt-4 hover:text-[#fb3a2f] transition-colors flex items-center justify-between"
                  >
                    <span className="font-chunky text-sm tracking-widest">{lang === "ES" ? "ENGLISH" : "ESPAÑOL"}</span>
                    <span className="font-chunky text-xs border-2 border-[#1d2c33] bg-[#ffd11a] w-8 h-8 rounded-full flex items-center justify-center text-[#1d2c33] shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
                      {lang === "ES" ? "EN" : "ES"}
                    </span>
                  </motion.button>
                </div>
              </div>

              {/* Footer in Mobile Drawer with Chillo logo in miniature */}
              <div className="flex flex-col items-center gap-2 border-t-2 border-[#1d2c33] pt-6 mt-auto">
                <ChilloLogo />
                <p className="text-[10px] font-mono uppercase tracking-wider opacity-65 text-center">
                  🛹 2026 MAMAJUANA RAMON 🏄
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ===================== SIDEBAR: CARRIER DRAWER ===================== */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 w-full h-full z-50 pointer-events-auto select-none">
            {/* Retaining black backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
            />

            {/* Side drawer panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="absolute right-0 top-0 bottom-0 w-full sm:w-[460px] bg-[#fffdf2] border-l-4 border-[#1d2c33] p-6 sm:p-8 flex flex-col justify-between pointer-events-auto text-[#1d2c33]"
            >
              {/* Header inside cart */}
              <div>
                <div className="flex items-center justify-between pb-4 border-b-2 border-[#1d2c33]">
                  <h2 className="font-chunky text-[16px] sm:text-[18px] font-bold tracking-widest uppercase flex items-center gap-2">
                    <ShoppingCart className="w-5 h-5 text-[#fb3a2f]" />
                    {t.cartTitle}
                  </h2>
                </div>

                {/* Simulated Success or regular list view */}
                {checkoutStep === "done" ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="py-12 flex flex-col items-center text-center px-4"
                  >
                    {/* Confetti shooter vectors */}
                    <div className="relative w-20 h-20 bg-[#52ebd1] rounded-full flex items-center justify-center border-2 border-[#1d2c33] mb-5">
                      <Check className="w-10 h-10 text-[#1d2c33]" strokeWidth="3.5" />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], rotate: [0, 45, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute -top-1 -right-1 bg-[#ffd11a] p-1 rounded-full border border-[#1d2c33]"
                      >
                        <Sparkles className="w-4 h-4 text-white" />
                      </motion.div>
                    </div>

                    <h3 className="font-chunky text-[16px] font-bold leading-relaxed mb-3">
                      {t.checkoutSuccess}
                    </h3>
                    <p className="font-sans text-[12px] text-[#1d2c33]/70 mb-6">
                      {t.keepSkating}
                    </p>

                    <button
                      onClick={resetCheckout}
                      className="w-full bg-[#1d2c33] text-white font-chunky text-xs uppercase tracking-widest py-3.5 rounded-full hover:opacity-90 active:scale-[0.98] transition cursor-pointer"
                    >
                      <span className="text-[14px]" style={{ fontSize: "0.875rem" }}>{t.backToHome}</span>
                    </button>
                  </motion.div>
                ) : (
                  /* Carrier list state */
                  <div className="mt-6">
                    {cart.length === 0 ? (
                      <div className="py-16 text-center text-[#1d2c33]/60 font-medium px-4">
                        <p className="font-chunky text-sm mb-2">{t.emptyCart}</p>
                        <p className="font-sans text-xs">Grab some Coco Coffee or Matcha Zen options!</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4 max-h-[50vh] overflow-y-auto pr-1">
                        {cart.map((item) => {
                          const flavObj = FLAVORS.find((f) => f.id === item.flavorId)!;
                          return (
                            <motion.div
                              layout
                              key={item.id}
                              className="bg-white border-2 border-[#1d2c33] p-3 rounded-2xl flex items-center justify-between gap-3 shadow-md"
                            >
                              {/* Left small colorful icon representation */}
                              <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#1d2c33] shrink-0"
                                style={{ backgroundColor: flavObj.theme.canBg }}
                              >
                                <span className="font-chunky text-[9px] font-extrabold text-[#1d2c33] uppercase">
                                  {flavObj.id}
                                </span>
                              </div>

                              {/* Mid Text info */}
                              <div className="flex-1 min-w-0">
                                <h4 className="font-chunky text-[12.5px] font-bold text-[#1d2c33] uppercase leading-tight truncate">
                                  {item.name}
                                </h4>
                                <span className="text-[10px] font-mono tracking-wider text-[#1d2c33]/60 uppercase">
                                  {t.caseOf} (${item.price.toFixed(2)})
                                </span>
                              </div>

                              {/* Right qty counter & delete */}
                              <div className="flex items-center gap-2.5">
                                <div className="flex items-center border border-[#1d2c33] rounded-lg overflow-hidden bg-slate-50">
                                  <button
                                    onClick={() => updateQuantity(item.id, -1)}
                                    className="p-1 hover:bg-[#1d2c33] hover:text-white transition duration-150 text-[#1d2c33] cursor-pointer"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-2 font-mono text-xs font-bold leading-none">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item.id, 1)}
                                    className="p-1 hover:bg-[#1d2c33] hover:text-white transition duration-150 text-[#1d2c33] cursor-pointer"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>

                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-[#fb3a2f] hover:bg-[#fb3a2f]/10 p-1.5 rounded-lg transition duration-200 cursor-pointer"
                                  title="Delete item"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Cart Footer Subtotal section (Only visible when idle & not empty) */}
              {cart.length > 0 && checkoutStep === "idle" && (
                <div className="pt-6 border-t-2 border-[#1d2c33] mt-auto">
                  <div className="flex items-center justify-between mb-4 font-chunky text-[14px] uppercase font-bold text-[#1d2c33]">
                    <span>{t.total}:</span>
                    <span className="text-[16px]">{cart.length > 0 ? (cart[0].currency || "$") : "$"}{cartTotal.toFixed(2)}</span>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={triggerCheckout}
                    className="w-full bg-[#1d2c33] text-white font-chunky text-xs uppercase tracking-widest py-3.5 rounded-full hover:opacity-90 active:scale-[0.98] transition cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Sparkles className="w-4 h-4 text-[#ffd11a]" />
                    {t.checkout}
                  </motion.button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
