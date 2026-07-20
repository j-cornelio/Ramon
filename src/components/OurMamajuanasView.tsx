/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Sparkles, Calendar, Award, Droplets, Compass, ShoppingCart } from "lucide-react";

interface OurMamajuanasViewProps {
  onBack: () => void;
  onGoToShop: () => void;
  lang: "EN" | "ES";
}

const NLS = {
  EN: {
    title: "OUR MAMAJUANAS",
    sub: "Crafted the Dominican Way with Passion, Care & Generation-spanning Tradition.",
    back: "Back to Home",
    heroBadge: "Dominican Essence",
    
    // Section Headers & Content
    craftedTitle: "Crafted the Dominican Way",
    craftedText1: "At the heart of every bottle is a tradition that has been passed down for generations. Our Mamajuanas are carefully prepared using a unique blend of aromatic herbs, roots, and dried bark, slowly infused with premium rum, red wine, and natural honey.",
    craftedText2: "Time is an essential ingredient. Each blend is allowed to steep for days—and in some cases weeks or months—allowing the flavors to develop into the rich, smooth, and unmistakable character that makes Mamajuana one of the Dominican Republic’s most treasured drinks.",
    
    authTitle: "Authentic Ingredients",
    authText: "We honor tradition by using carefully selected botanicals that have long been associated with authentic Dominican Mamajuana. The natural combination of herbs, bark, and spices creates a complex flavor profile with notes that are sweet, earthy, and warmly spiced.",
    
    agedTitle: "Aged to Perfection",
    agedText: "Great Mamajuana cannot be rushed. The slow infusion process allows every ingredient to release its unique aromas and flavors, resulting in a balanced and exceptionally smooth experience with every sip.",
    
    tasteTitle: "A Taste of the Dominican Republic",
    tasteText: "More than a drink, Mamajuana is a celebration of Dominican culture and hospitality. Whether shared among friends, enjoyed after a meal, or gifted to loved ones, each bottle captures the spirit and warmth of the Caribbean.",
    
    tagline1: "Authentic. Handcrafted. Unmistakably Dominican.",
    tagline2: "Experience the tradition in every pour.",
    shopButton: "Shop Our Blends"
  },
  ES: {
    title: "NUESTRAS MAMAJUANAS",
    sub: "Elaboradas al Estilo Dominicano con Pasión, Cuidado y una Tradición que Une Generaciones.",
    back: "Volver al Inicio",
    heroBadge: "Esencia Dominicana",
    
    // Section Headers & Content
    craftedTitle: "Elaborado al Estilo Dominicano",
    craftedText1: "En el corazón de cada botella se encuentra una tradición transmitida de generación en generación. Nuestras Mamajuanas se preparan meticulosamente utilizando una combinación única de hierbas aromáticas, raíces y cortezas secas, en una infusión lenta con ron premium, vino tinto y miel natural.",
    craftedText2: "El tiempo es un ingrediente esencial. Cada mezcla se deja macerar durante días —y en algunos casos semanas o meses— permitiendo que los sabores se desarrollen hasta alcanzar el carácter rico, suave e inconfundible que convierte a la Mamajuana en una de las bebidas más apreciadas de la República Dominicana.",
    
    authTitle: "Ingredientes Auténticos",
    authText: "Honramos la tradición utilizando botánicos cuidadosamente seleccionados que han estado asociados desde siempre con la auténtica Mamajuana Dominicana. La combinación natural de hierbas, cortezas y especias crea un perfil de sabor complejo con notas dulces, terrosas y cálidamente especiadas.",
    
    agedTitle: "Envejecido a la Perfección",
    agedText: "La gran Mamajuana no puede apresurarse. El proceso de infusión lenta permite que cada ingrediente libere sus aromas y sabores únicos, resultando en una experiencia equilibrada y excepcionalmente suave en cada sorbo.",
    
    tasteTitle: "Un Sabor de la República Dominicana",
    tasteText: "Más que una bebida, la Mamajuana es una celebración de la cultura y hospitalidad dominicana. Ya sea compartida entre amigos, disfrutada después de una comida o regalada a seres queridos, cada botella captura el espíritu y la calidez del Caribe.",
    
    tagline1: "Auténtica. Hecha a Mano. Inconfundiblemente Dominicana.",
    tagline2: "Experimenta la tradición en cada servida.",
    shopButton: "Ver Nuestra Tienda"
  }
};

export default function OurMamajuanasView({ onBack, onGoToShop, lang }: OurMamajuanasViewProps) {
  const nls = NLS[lang] || NLS.EN;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 z-20 relative text-[#1d2c33]"
    >
      {/* Header Banner */}
      <div className="border-b-2 border-[#1d2c33] pb-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-chunky text-2xl sm:text-4xl font-black uppercase tracking-tight flex items-center gap-3">
            <Award className="w-8 h-8 text-[#52ebd1]" />
            {nls.title}
          </h1>
          <p className="text-sm font-medium opacity-75 mt-1">{nls.sub}</p>
        </div>
        <button
          onClick={onBack}
          className="font-chunky text-xs font-bold uppercase tracking-widest text-[#1d2c33] hover:opacity-60 transition border-[3px] border-[#1d2c33] px-5 py-2.5 rounded-full bg-white shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] cursor-pointer"
        >
          ← {nls.back}
        </button>
      </div>

      {/* Main Content Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
        {/* Left Span: Big Hero Product Showcase */}
        <div className="lg:col-span-6 flex flex-col gap-6 w-full">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="w-full border-4 border-[#1d2c33] rounded-[2.5rem] overflow-hidden bg-[#faf7ed] shadow-[8px_8px_0px_0px_rgba(29,44,51,1)] aspect-square relative flex items-center justify-center"
          >
            <img
              src="https://res.cloudinary.com/dkicj8zmk/image/upload/v1781897589/mamajuana_bottles_lpvejx.png"
              alt="Artisanal Mamajuana Bottles Showcase"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            {/* Styled overlay badge */}
            <div className="absolute top-6 left-6 bg-[#52ebd1] text-[#1d2c33] font-chunky text-sm font-black uppercase px-4 py-2 rounded-2xl border-2 border-[#1d2c33] shadow-[3px_3px_0px_0px_rgba(29,44,51,1)] tracking-widest flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 fill-[#1d2c33]" />
              {nls.heroBadge}
            </div>
          </motion.div>

          {/* Quick stats / summary container */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#fb3a2f]/10 border-2 border-[#1d2c33] rounded-[1.5rem] p-4 text-center">
              <span className="font-chunky text-lg sm:text-2xl font-black text-[#fb3a2f] block">100%</span>
              <span className="font-mono text-[13px] uppercase tracking-wider text-[#1d2c33]/70 font-bold block mt-0.5">
                {lang === "ES" ? "Natural" : "All Natural"}
              </span>
            </div>
            <div className="bg-[#52ebd1]/15 border-2 border-[#1d2c33] rounded-[1.5rem] p-4 text-center">
              <span className="font-chunky text-lg sm:text-2xl font-black text-[#1d2c33] block">15+</span>
              <span className="font-mono text-[13px] uppercase tracking-wider text-[#1d2c33]/70 font-bold block mt-0.5">
                {lang === "ES" ? "Hierbas" : "Botanicals"}
              </span>
            </div>
            <div className="bg-amber-100 border-2 border-[#1d2c33] rounded-[1.5rem] p-4 text-center">
              <span className="font-chunky text-lg sm:text-2xl font-black text-amber-500 block">Aged</span>
              <span className="font-mono text-[13px] uppercase tracking-wider text-[#1d2c33]/70 font-bold block mt-0.5">
                {lang === "ES" ? "Envejecido" : "Slow Infused"}
              </span>
            </div>
          </div>
        </div>

        {/* Right Span: Detailed Narrative & Core Stories */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          
          {/* Section 1: Crafted the Dominican Way & Time */}
          <div className="p-6 sm:p-8 bg-[#fffef7] border-4 border-[#1d2c33] rounded-[2.5rem] shadow-[6px_6px_0px_0px_rgba(29,44,51,1)]">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#fb3a2f] mb-1.5 flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              {lang === "ES" ? "MÉTODO DE PRODUCCIÓN" : "METHOD & HERITAGE"}
            </span>
            <h2 className="font-chunky text-xl sm:text-2xl font-black uppercase text-[#1d2c33] mb-4">
              {nls.craftedTitle}
            </h2>
            <div className="font-sans text-[15px] sm:text-[16px] font-semibold text-slate-800 leading-relaxed flex flex-col gap-4">
              <p>{nls.craftedText1}</p>
              <p className="border-l-4 border-[#52ebd1] pl-4 italic text-slate-700 bg-emerald-50/40 py-2.5 pr-2.5 rounded-r-xl">
                {nls.craftedText2}
              </p>
            </div>
          </div>

          {/* Pillars List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Pillar A: Authentic Ingredients */}
            <div className="p-5 bg-white border-2 border-[#1d2c33] rounded-[2rem] shadow-[4px_4px_0px_0px_rgba(29,44,51,1)] flex flex-col gap-3">
              <span className="w-10 h-10 rounded-full bg-amber-400 border border-[#1d2c33] flex items-center justify-center" style={{ fontSize: "14px" }}>
                <span style={{ fontSize: "14px" }} className="flex items-center justify-center">
                  <Droplets className="w-5 h-5 text-white" style={{ fontSize: "14px" }} />
                </span>
              </span>
              <h3 className="font-chunky text-sm font-extrabold uppercase text-[#1d2c33] tracking-normal">
                {nls.authTitle}
              </h3>
              <p className="font-sans text-sm font-semibold leading-relaxed text-slate-600" style={{ fontSize: "14px" }}>
                {nls.authText}
              </p>
            </div>

            {/* Pillar B: Aged to Perfection */}
            <div className="p-5 bg-white border-2 border-[#1d2c33] rounded-[2rem] shadow-[4px_4px_0px_0px_rgba(29,44,51,1)] flex flex-col gap-3">
              <span className="w-10 h-10 rounded-full bg-[#52ebd1] border border-[#1d2c33] flex items-center justify-center" style={{ fontSize: "14px" }}>
                <span style={{ fontSize: "14px" }} className="flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" style={{ fontSize: "14px" }} />
                </span>
              </span>
              <h3 className="font-chunky text-sm font-extrabold uppercase text-[#1d2c33] tracking-normal">
                {nls.agedTitle}
              </h3>
              <p className="font-sans text-sm font-semibold leading-relaxed text-slate-600" style={{ fontSize: "14px" }}>
                {nls.agedText}
              </p>
            </div>
          </div>

          {/* Pillar C: A Taste of the Dominican Republic */}
          <div className="p-6 bg-white border-2 border-[#1d2c33] rounded-[2rem] shadow-[4px_4px_0px_0px_rgba(29,44,51,1)] flex flex-col sm:flex-row gap-4 items-start">
            <div className="w-12 h-12 rounded-full bg-rose-400 border border-[#1d2c33] flex items-center justify-center shrink-0" style={{ fontSize: "14px" }}>
              <Sparkles className="w-6 h-6 text-white" style={{ fontSize: "14px" }} />
            </div>
            <div>
              <h3 className="font-chunky text-sm font-extrabold uppercase text-[#1d2c33] mb-1.5">
                {nls.tasteTitle}
              </h3>
              <p className="font-sans text-[14px] sm:text-sm font-semibold leading-relaxed text-slate-600" style={{ fontSize: "14px" }}>
                {nls.tasteText}
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Hero Outro Panel & Call To Action */}
      <motion.div
        whileHover={{ scale: 1.005 }}
        className="w-full bg-[#1d2c33] text-[#fffdf2] border-4 border-[#1d2c33] rounded-[2.5rem] p-8 text-center relative overflow-hidden shadow-[8px_8px_0px_0px_rgba(82,235,209,1)] flex flex-col items-center gap-5 mt-8"
      >
        <div className="absolute inset-0 bg-white/5 pointer-events-none" />
        <div className="z-10 flex flex-col items-center max-w-2xl">
          <span className="font-chunky text-lg sm:text-xl font-bold uppercase tracking-wide text-[#52ebd1] mb-2">
            {nls.tagline1}
          </span>
          <h2 className="font-chunky text-2xl sm:text-3xl font-black uppercase text-white leading-tight mb-4">
            {nls.tagline2}
          </h2>
          <button
            onClick={onGoToShop}
            className="font-chunky text-xs sm:text-sm font-black uppercase tracking-widest text-[#1d2c33] bg-[#ffd11a] hover:bg-[#ffe366] transition border-3 border-[#1d2c33] px-8 py-4 rounded-full shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] cursor-pointer flex items-center gap-2 mt-2"
          >
            <ShoppingCart className="w-4 h-4" />
            {nls.shopButton}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
