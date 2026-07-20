/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, ArrowLeft, Plus, Minus, ShieldCheck, Sparkles } from "lucide-react";
import { Flavor, CartItem } from "../types";
import MamajuanaBottleImg from "../assets/images/mamajuana_bottle_1780243462097.png";

interface ProductDetailViewProps {
  flavor: Flavor;
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
  lang: "EN" | "ES";
}

const PACKS = {
  EN: [
    { id: "single", label: "Single Can (355ml)", price: 4.50, desc: "A fresh shot of positive energy." },
    { id: "4pack", label: "4-PACK CASE", price: 16.00, desc: "Great for quick sharing. (Save $2!)" },
    { id: "12pack", label: "12-PACK CASE", price: 36.00, desc: "Max endurance supply. (Save $18!)" }
  ],
  ES: [
    { id: "single", label: "Lata Individual (355ml)", price: 4.50, desc: "Un golpe fresco de energía positiva." },
    { id: "4pack", label: "CAJA DE 4", price: 16.00, desc: "Excelente para compartir. ¡Ahorra $2!" },
    { id: "12pack", label: "CAJA DE 12", price: 36.00, desc: "Suministro máximo de resistencia. ¡Ahorra $18!" }
  ]
};

const UI_TRANSLATIONS = {
  EN: {
    back: "BACK TO ITEMS",
    packSelect: "choose your desired amount",
    qty: "Quantity",
    addToCart: "Add to Carrier",
    facts: "Interactive Nutrition Facts Inside",
    spinTip: "Click or drag the can to inspect ingredients!",
    details: "Key Benefits",
    certifications: "100% Organic • Non-GMO • Slow Steeped Brew",
    added: "Added to Carrier!",
    wholesalePrice: "wholesale price"
  },
  ES: {
    back: "VOLVER A LOS ARTÍCULOS",
    packSelect: "elige tu cantidad deseada",
    qty: "Cantidad",
    addToCart: "Agregar al Carrito",
    facts: "Tabla Nutricional Interactiva",
    spinTip: "¡Haz clic o arrastra la lata para ver ingredientes!",
    details: "Beneficios Clave",
    certifications: "100% Orgánico • Sin OGM • Infusión Lenta",
    added: "¡Agregado al Carrito!",
    wholesalePrice: "precio mayorista"
  }
};

export default function ProductDetailView({ flavor, onBack, onAddToCart, lang }: ProductDetailViewProps) {
  const basePrice = flavor.price !== undefined ? flavor.price : 4.50;
  const curPrefix = flavor.currency || "$";
  const isRD = flavor.currency === "RD$";

  const fourPackPrice = isRD ? basePrice * 4 : (basePrice === 4.50 ? 16.00 : parseFloat((basePrice * 4 * (16 / 18)).toFixed(2)));
  const twelvePackPrice = isRD ? basePrice * 12 : (basePrice === 4.50 ? 36.00 : parseFloat((basePrice * 12 * (36 / 54)).toFixed(2)));

  const fourPackSaving = isRD ? 0 : (basePrice * 4 - fourPackPrice);
  const twelvePackSaving = isRD ? 0 : (basePrice * 12 - twelvePackPrice);

  const packs = lang === "ES" ? [
    { 
      id: "4pack", 
      label: "CAJA DE 4", 
      price: fourPackPrice, 
      desc: fourPackSaving > 0 
        ? `Excelente para compartir. ¡Ahorra ${curPrefix}${fourPackSaving.toFixed(fourPackSaving % 1 === 0 ? 0 : 2)}!` 
        : `Excelente para compartir.`
    },
    { 
      id: "12pack", 
      label: "CAJA DE 12", 
      price: twelvePackPrice, 
      desc: twelvePackSaving > 0 
        ? `Suministro máximo de resistencia. ¡Ahorra ${curPrefix}${twelvePackSaving.toFixed(twelvePackSaving % 1 === 0 ? 0 : 2)}!` 
        : `Suministro máximo de resistencia.`
    }
  ] : [
    { 
      id: "4pack", 
      label: "4-PACK CASE", 
      price: fourPackPrice, 
      desc: fourPackSaving > 0 
        ? `Great for quick sharing. (Save ${curPrefix}${fourPackSaving.toFixed(fourPackSaving % 1 === 0 ? 0 : 2)}!)` 
        : `Great for quick sharing.`
    },
    { 
      id: "12pack", 
      label: "12-PACK CASE", 
      price: twelvePackPrice, 
      desc: twelvePackSaving > 0 
        ? `Max endurance supply. (Save ${curPrefix}${twelvePackSaving.toFixed(twelvePackSaving % 1 === 0 ? 0 : 2)}!)` 
        : `Max endurance supply.`
    }
  ];

  const ui = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.EN;

  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const activePack = packs[selectedPackIndex];
  const itemPrice = activePack.price;
  const totalItemCost = itemPrice * quantity;

  const handleIncrement = () => setQuantity(q => Math.min(q + 1, 24));
  const handleDecrement = () => setQuantity(q => Math.max(q - 1, 1));

  const handleAdd = () => {
    onAddToCart({
      id: `${flavor.id}-${activePack.id}-${Date.now()}`,
      name: `${flavor.name} (${activePack.label})`,
      flavorId: flavor.id,
      quantity: quantity,
      price: itemPrice,
      currency: flavor.currency,
      sizeLabel: activePack.label
    });
    
    setIsAdded(true);
    // Smooth scroll to top of the page/view
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  // Colorful card container match
  const getCardBg = (id: string, themeBg: string) => {
    switch (id) {
      case "mocha": return "#a1fcb1";
      case "coco": return "#54e5fe";
      case "hazelnut": return "#fcd153";
      case "matcha": return "#7eed9d";
      case "citrus": return "#ffe17d";
      case "classic": return "#ecbc8d";
      case "mapa":
      case "litro-cuadrado": return "#fca586";
      case "stix": return "#eadeca";
      default: return themeBg;
    }
  };

  const cardBg = getCardBg(flavor.id, flavor.theme.primary);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 z-20 relative text-[#1d2c33]">
      
      {/* 1. Retro Action Back Button wrapper */}
      <div className="mb-8">
        <motion.button
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.96 }}
          onClick={onBack}
          className="flex items-center gap-2 font-chunky font-bold uppercase tracking-widest border-2 border-[#1d2c33] bg-white text-[#1d2c33] px-5 py-2.5 rounded-full shadow-sm hover:shadow-md active:translate-y-0.5 transition cursor-pointer"
          style={{ fontSize: "15px" }}
        >
          <ArrowLeft className="w-4 h-4 stroke-[3]" />
          {ui.back}
        </motion.button>
      </div>

      {/* 2. Structured Product Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        
        {/* Left Column: Interactive 3D presentation inside a custom card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div
            className="w-full aspect-[4/5] sm:aspect-[1/1] rounded-[2.5rem] border-2 border-[#1d2c33] flex items-center justify-center relative overflow-hidden shadow-[0_4px_24px_rgba(29,44,51,0.08)]"
            style={{ backgroundColor: cardBg }}
          >
            {/* Ambient shadow gradient */}
            <div className="absolute inset-x-0 bottom-0 top-[35%] bg-gradient-to-t from-[#1d2c33]/15 to-transparent pointer-events-none" />

             {/* Mamajuana bottle component */}
             <div className="relative z-10 w-full h-[85%] flex items-center justify-center p-6 select-none pointer-events-none">
               <motion.img
                 src={flavor.image || MamajuanaBottleImg}
                 alt={flavor.name}
                 className={`h-full object-contain drop-shadow-2xl ${flavor.image ? "" : "mix-blend-multiply"} ${(flavor.id === 'citrus' || flavor.id === 'coco') ? 'scale-125 origin-center' : ''}`}
                 animate={{ y: [0, -10, 0] }}
                 transition={{
                   repeat: Infinity,
                   duration: 4,
                   ease: "easeInOut",
                 }}
                 referrerPolicy="no-referrer"
               />
             </div>
 
             {/* Float badge */}
             <div className="absolute top-4 left-4 bg-[#fffdf2] border-2 border-[#1d2c33] px-3.5 py-1.5 rounded-full text-[10px] font-chunky uppercase tracking-widest flex items-center gap-1.5 shadow-sm">
               <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-spin" />
               <span style={{ fontSize: "12px" }}>{lang === "ES" ? (flavor.badgeTextEs || flavor.badgeText) : flavor.badgeText}</span>
             </div>
                       </div>
        </div>

        {/* Right Column: Checkout sizing & product description details */}
        <div className="lg:col-span-7 flex flex-col justify-start">
          
          {/* Slogan details and primary titles */}
          <span className="font-mono text-xs font-bold uppercase tracking-widest bg-amber-300 border border-[#1d2c33] px-3 py-1 rounded-full w-fit mb-3" style={{ fontSize: "0.875rem" }}>
            {ui.wholesalePrice.toUpperCase()}
          </span>

          <h1 className="font-chunky text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none mb-4 stroke-medium text-[#1d2c33]">
            {flavor.name}
          </h1>

          <p translate="no" className="font-sans text-sm sm:text-base leading-relaxed opacity-85 mb-8 max-w-2xl text-justify font-medium notranslate" style={{ fontSize: "14px" }}>
            {lang === "ES" && flavor.sloganEs ? flavor.sloganEs : flavor.slogan}
          </p>

          {/* 3. Sizing Seltors */}
          <div className="mb-6">
            <h3 className="font-chunky text-[13px] font-bold uppercase tracking-widest mb-3 flex items-center gap-1.5" style={{ fontSize: "1rem" }}>
              <span className="w-2.5 h-2.5 rounded-full bg-[#fb3a2f] border border-[#1d2c33]" />
              {ui.packSelect}
            </h3>

            <div className="flex flex-col gap-3">
              {packs.map((pack, idx) => (
                <button
                  key={pack.id}
                  onClick={() => setSelectedPackIndex(idx)}
                  className={`border-2 text-left p-3.5 rounded-2xl flex items-center justify-between gap-4 transition duration-200 cursor-pointer ${
                    selectedPackIndex === idx
                      ? "border-[#1d2c33] bg-[#fffdf2] shadow-sm"
                      : "border-[#1d2c33]/20 hover:border-[#1d2c33] bg-white/40 hover:bg-white/60"
                  }`}
                >
                  <div className="flex-1" style={{ fontSize: "1.3125rem" }}>
                    <span className="font-chunky uppercase font-bold text-[#1d2c33]" style={{ fontSize: "inherit" }}>
                      {pack.label}
                    </span>
                  </div>
                  <div className="font-chunky font-black text-[#1d2c33] border-l-2 border-[#1d2c33]/20 pl-4 shrink-0" style={{ fontSize: "1.3125rem" }}>
                    {flavor.currency || "$"}{pack.price.toFixed(pack.price % 1 === 0 ? 0 : 2)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Quantity modification controls and Add to Cart action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 py-4 border-y-2 border-[#1d2c33]/15 mb-6">
            
            {/* Qty count picker widget */}
            <div className="flex flex-col gap-1.5 shrink-0 justify-center">
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest opacity-60" style={{ fontSize: "0.875rem" }}>
                {ui.qty}
              </span>
              <div className="flex items-center border-2 border-[#1d2c33] bg-white rounded-2xl overflow-hidden h-14 w-full sm:w-[130px]">
                <button
                  onClick={handleDecrement}
                  className="w-1/3 h-full hover:bg-[#1d2c33] hover:text-white transition duration-150 text-[#1d2c33] flex items-center justify-center font-bold cursor-pointer"
                >
                  <Minus className="w-4 h-4 stroke-[3]" />
                </button>
                <span className="w-1/3 h-full flex items-center justify-center font-mono text-base font-black border-x-2 border-[#1d2c33]/15 text-[#1d2c33]">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  className="w-1/3 h-full hover:bg-[#1d2c33] hover:text-white transition duration-150 text-[#1d2c33] flex items-center justify-center font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[3]" />
                </button>
              </div>
            </div>

            {/* Huge Add to carrier Button */}
            <div className="flex-1 flex flex-col gap-1.5 justify-center">
              <span className="font-mono text-[10px] uppercase font-bold tracking-widest opacity-0 hidden sm:block">Subtotal info</span>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                className="w-full h-14 bg-[#1d2c33] text-white rounded-2xl border-2 border-black flex items-center justify-center gap-3 font-chunky text-[15px] uppercase tracking-widest shadow-md hover:bg-[#1d2c33]/90 active:translate-y-0.5 transition cursor-pointer text-center"
              >
                <ShoppingCart className="w-5 h-5 text-[#ffd11a]" />
                <span className="text-[15px]" style={{ fontSize: "15px" }}>
                  {isAdded ? ui.added : `${ui.addToCart} - ${flavor.currency || "$"}${totalItemCost.toFixed(totalItemCost % 1 === 0 ? 0 : 2)}`}
                </span>
              </motion.button>
            </div>
          </div>

          {/* Key product benefits bullet lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="border border-[#1d2c33]/15 p-4 rounded-2xl bg-white/40">
              <h4 className="font-chunky text-xs uppercase font-extrabold text-[#1d2c33] mb-1" style={{ fontSize: "14px" }}>
                ⚡ {lang === "ES" && flavor.desc1TitleEs ? flavor.desc1TitleEs : flavor.desc1Title}
              </h4>
              <p className="font-sans text-[11.5px] opacity-75 leading-relaxed" style={{ fontSize: "14px" }}>
                {lang === "ES" && flavor.desc1TextEs ? flavor.desc1TextEs : flavor.desc1Text}
              </p>
            </div>
            
            <div className="border border-[#1d2c33]/15 p-4 rounded-2xl bg-white/40">
              <h4 className="font-chunky text-xs uppercase font-extrabold text-[#1d2c33] mb-1" style={{ fontSize: "14px" }}>
                🌱 {lang === "ES" && flavor.desc2TitleEs ? flavor.desc2TitleEs : flavor.desc2Title}
              </h4>
              <p className="font-sans text-[11.5px] opacity-75 leading-relaxed" style={{ fontSize: "14px" }}>
                {lang === "ES" && flavor.desc2TextEs ? flavor.desc2TextEs : flavor.desc2Text}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-6 opacity-60 text-[11px] font-mono justify-center sm:justify-start">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span style={{ fontSize: "14px" }}>{ui.certifications}</span>
          </div>

        </div>
      </div>
    </div>
  );
}
