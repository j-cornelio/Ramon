/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flavor } from "../types";

interface ChilloCanProps {
  activeFlavor: Flavor;
}

export default function ChilloCan({ activeFlavor }: ChilloCanProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // range [-0.5, 0.5]
    const y = (e.clientY - rect.top) / rect.height - 0.5; // range [-0.5, 0.5]
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const toggleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  // Helper vectors for the cartoon can illustration based on flavor
  const renderFlavorLabelIllustration = (flavorId: string) => {
    switch (flavorId) {
      case "coco":
        return (
          <g>
            {/* Coconut Shell Background */}
            <circle cx="100" cy="180" r="50" fill="#7d4e2d" stroke="#101b1e" strokeWidth="3" />
            <circle cx="100" cy="180" r="42" fill="#fff" />
            <circle cx="100" cy="180" r="37" fill="#ccf5d6" />

            {/* Coconut smiling face */}
            <path d="M 90,172 C 90,165 96,165 96,172" stroke="#101b1e" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 110,172 C 110,165 116,165 116,172" stroke="#101b1e" strokeWidth="2.5" strokeLinecap="round" />
            
            {/* Wide smiling mouth */}
            <path d="M 94,185 C 94,200 112,198 112,185 Z" fill="#eb4852" stroke="#101b1e" strokeWidth="2.5" />
            {/* White tooth */}
            <path d="M 97,186 Q 106,190 109,186" fill="#fff" />
            
            {/* Drinking Straw coming out */}
            <path d="M 103,160 L 115,130" stroke="#101b1e" strokeWidth="7" strokeLinecap="round" />
            <path d="M 103,160 L 115,130" stroke="#ffd11a" strokeWidth="4" strokeLinecap="round" />
            <path d="M 107,150 L 113,147" stroke="#fb3a2f" strokeWidth="2.5" />
            <path d="M 109,144 L 115,141" stroke="#fb3a2f" strokeWidth="2.5" />

            {/* Coconut Leaves/Hair */}
            <path d="M 100,138 C 92,125 78,135 78,135" stroke="#101b1e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 100,138 C 108,125 122,135 122,135" stroke="#101b1e" strokeWidth="3.5" strokeLinecap="round" fill="none" />

            {/* Little Fruit sparkles: Pineapple slices or Cherries */}
            <g transform="translate(45, 120) scale(0.6)">
              <path d="M10,25 C35,25 35,5 20,5 Z" fill="#fffb24" stroke="#101b1e" strokeWidth="4" />
              <circle cx="15" cy="18" r="2" fill="#101b1e" />
            </g>
            <g transform="translate(125, 210) scale(0.55) rotate(40)">
              <circle cx="20" cy="20" r="14" fill="#fb3a2f" stroke="#101b1e" strokeWidth="4" />
              <path d="M 20,6 L 26,-8" stroke="#101b1e" strokeWidth="3" strokeLinecap="round" />
              <circle cx="16" cy="16" r="3" fill="#fff" />
            </g>
          </g>
        );

      case "matcha":
        return (
          <g>
            {/* Ceremonial tea bowl / whisk */}
            <path d="M 68,155 C 65,190 135,190 132,155 Z" fill="#fffbec" stroke="#101b1e" strokeWidth="3.5" />
            {/* Whisk handle and strings inside bowl */}
            <rect x="94" y="125" width="12" height="28" rx="4" fill="#d7ad75" stroke="#101b1e" strokeWidth="3" />
            <line x1="100" y1="125" x2="100" y2="153" stroke="#101b1e" strokeWidth="1.5" />
            <path d="M 75,160 Q 100,185 125,160" fill="none" stroke="#25b65f" strokeWidth="3.5" strokeLinecap="round" />
            
            {/* Cute Whisk eyes */}
            <circle cx="96" cy="138" r="2.2" fill="#101b1e" />
            <circle cx="104" cy="138" r="2.2" fill="#101b1e" />
            <path d="M 98,144 Q 100,146 102,144" stroke="#101b1e" strokeWidth="1.5" strokeLinecap="round" />

            {/* Creamy Matcha froth cloud sitting on bowl */}
            <path d="M 65,152 C 55,152 58,138 72,142 C 70,128 85,124 95,134 C 105,120 125,122 128,136 C 138,130 145,142 135,152 Z" fill="#58d085" stroke="#101b1e" strokeWidth="3.5" />
            
            {/* Little sparkles */}
            <path d="M 140,110 L 140,120 M 135,115 L 145,115" stroke="#101b1e" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 60,195 L 60,205 M 55,200 L 65,200" stroke="#101b1e" strokeWidth="2.5" strokeLinecap="round" />

            {/* Floating green tea leaves */}
            <g transform="translate(130, 160) rotate(15) scale(0.7)">
              <path d="M 10,10 Q 25,5 25,25 Q 10,30 10,10 Z" fill="#71df97" stroke="#101b1e" strokeWidth="3.5" />
              <line x1="10" y1="10" x2="22" y2="22" stroke="#101b1e" strokeWidth="2" />
            </g>
            <g transform="translate(50, 110) rotate(-35) scale(0.6)">
              <path d="M 10,10 Q 25,5 25,25 Q 10,30 10,10 Z" fill="#39b54a" stroke="#101b1e" strokeWidth="3.5" />
            </g>
          </g>
        );

      case "citrus":
        return (
          <g>
            {/* Yuzu slice caricature */}
            <circle cx="100" cy="170" r="45" fill="#fbd115" stroke="#101b1e" strokeWidth="3.5" />
            <circle cx="100" cy="170" r="37" fill="#fffebc" />
            {/* Segments */}
            <path d="M 100,170 Q 110,145 125,150" stroke="#101b1e" strokeWidth="2.5" fill="none" />
            <path d="M 100,170 Q 128,172 125,188" stroke="#101b1e" strokeWidth="2.5" fill="none" />
            <path d="M 100,170 Q 110,195 95,202" stroke="#101b1e" strokeWidth="2.5" fill="none" />
            <path d="M 100,170 Q 75,185 72,168" stroke="#101b1e" strokeWidth="2.5" fill="none" />
            <path d="M 100,170 Q 82,148 95,140" stroke="#101b1e" strokeWidth="2.5" fill="none" />

            {/* Cool retro sunglasses on yuzu */}
            <g transform="translate(0, -5)">
              <rect x="74" y="152" width="22" height="15" rx="5" fill="#101b1e" stroke="#101b1e" strokeWidth="1" />
              <rect x="104" y="152" width="22" height="15" rx="5" fill="#101b1e" stroke="#101b1e" strokeWidth="1" />
              <path d="M 96,157 L 104,157" stroke="#101b1e" strokeWidth="3.5" strokeLinecap="round" />
              {/* Glare */}
              <line x1="78" y1="156" x2="84" y2="159" stroke="#fff" strokeWidth="2" />
              <line x1="108" y1="156" x2="114" y2="159" stroke="#fff" strokeWidth="2" />
            </g>

            {/* Wide Cool mouth with pink tongue out */}
            <path d="M 92,185 Q 100,196 108,185" stroke="#101b1e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 97,189 C 97,196 103,196 103,189 C 103,187 97,187 97,189" fill="#eb4852" />

            {/* Falling lemon leaf and splashing juice drops */}
            <g transform="translate(135, 120) scale(0.65)">
              <ellipse cx="20" cy="15" rx="14" ry="7" fill="#49c362" stroke="#101b1e" strokeWidth="3" transform="rotate(-25, 20, 15)" />
            </g>
            <circle cx="56" cy="180" r="5" fill="#fff" stroke="#101b1e" strokeWidth="2.5" />
            <circle cx="140" cy="195" r="4.5" fill="#fff" stroke="#101b1e" strokeWidth="2.5" />
          </g>
        );

      case "mocha":
        return (
          <g>
            {/* Mint leaf character & chocolate bar character */}
            {/* Chocolate bar */}
            <rect x="68" y="150" width="30" height="45" rx="4" fill="#5c3a1a" stroke="#101b1e" strokeWidth="3" />
            <path d="M 68,162 L 98,162 M 68,174 L 98,174 M 78,150 L 78,195 M 88,150 L 88,195" stroke="#101b1e" strokeWidth="1.5" />
            {/* Chocolate wrapper torn */}
            <path d="M 66,172 L 72,168 L 78,173 L 84,168 L 90,172 L 96,168 L 100,172 L 100,196 L 66,196 Z" fill="#eb4852" stroke="#101b1e" strokeWidth="2.5" />
            {/* Chocolate cute face */}
            <circle cx="78" cy="158" r="2" fill="#fff" />
            <circle cx="88" cy="158" r="2" fill="#fff" />
            <path d="M 80,161 Q 83,163 86,161" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />

            {/* Mint leaf on right overlapping */}
            <path d="M 100,140 Q 135,140 135,175 Q 100,210 100,140 Z" fill="#4ade80" stroke="#101b1e" strokeWidth="3" />
            <path d="M 100,140 Q 115,170 135,175" stroke="#101b1e" strokeWidth="1.5" fill="none" />
            <path d="M 108,158 L 118,155" stroke="#101b1e" strokeWidth="1" />
            <path d="M 116,174 L 126,170" stroke="#101b1e" strokeWidth="1" />
            {/* Cute leaf face */}
            <circle cx="112" cy="160" r="2" fill="#101b1e" />
            <circle cx="122" cy="160" r="2" fill="#101b1e" />
            <path d="M 114,166 Q 117,169 120,166" stroke="#101b1e" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </g>
        );

      case "hazelnut":
        return (
          <g>
            {/* Retro Hazelnut with a cool retro cap */}
            <path d="M 100,135 C 70,135 65,170 65,185 C 65,205 100,225 100,225 C 100,225 135,205 135,185 C 135,170 130,135 100,135 Z" fill="#d97706" stroke="#101b1e" strokeWidth="3" />
            {/* Hazelnut bottom shell cap */}
            <path d="M 66,192 C 75,185 100,185 100,185 C 100,185 125,185 134,192 C 130,213 100,224 100,224 C 100,224 70,213 66,192 Z" fill="#fde68a" stroke="#101b1e" strokeWidth="2.5" />
            {/* Cute hazelnut face details */}
            <circle cx="86" cy="165" r="3" fill="#101b1e" />
            <circle cx="114" cy="165" r="3" fill="#101b1e" />
            <circle cx="87" cy="163" r="1" fill="#fff" />
            <circle cx="115" cy="163" r="1" fill="#fff" />
            <path d="M 94,175 Q 100,182 106,175" stroke="#101b1e" strokeWidth="3" strokeLinecap="round" fill="none" />
            {/* Little rosy cheeks */}
            <circle cx="78" cy="172" r="3" fill="#fb7185" opacity="0.6" />
            <circle cx="122" cy="172" r="3" fill="#fb7185" opacity="0.6" />
            {/* Cap or skater safety helmet */}
            <path d="M 75,142 C 75,125 125,125 125,142 Z" fill="#eb4852" stroke="#101b1e" strokeWidth="2.5" />
            <path d="M 120,138 L 138,144" stroke="#101b1e" strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      case "classic":
      default:
        return (
          <g>
            {/* Retro smiling coffee cup or super bean with lightning bolt */}
            <ellipse cx="100" cy="175" rx="35" ry="46" fill="#713d21" stroke="#101b1e" strokeWidth="3.5" />
            
            {/* Coffee bean crease */}
            <path d="M 96,131 C 86,150 114,175 104,218" stroke="#101b1e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M 96,131 C 86,150 114,175 104,218" stroke="#5d3016" strokeWidth="1.5" strokeLinecap="round" fill="none" />

            {/* Glowing cartoon lightning bolt behind or held by character */}
            <path d="M 124,128 L 140,110 L 132,110 L 142,90 L 122,112 L 130,112 Z" fill="#fbd115" stroke="#101b1e" strokeWidth="3" />

            {/* Cute mini wings on bean */}
            <path d="M 64,165 C 48,160 42,145 52,145 C 62,145 62,158 64,165 Z" fill="#f6f3e5" stroke="#101b1e" strokeWidth="3" />
            <path d="M 136,165 C 152,160 158,145 148,145 C 138,145 138,158 136,165 Z" fill="#f6f3e5" stroke="#101b1e" strokeWidth="3" />

            {/* Face details */}
            <ellipse cx="88" cy="165" rx="5" ry="7" fill="#101b1e" />
            <ellipse cx="112" cy="165" rx="5" ry="7" fill="#101b1e" />
            <circle cx="89" cy="163" r="1.5" fill="#fff" />
            <circle cx="113" cy="163" r="1.5" fill="#fff" />

            {/* Rosy cheeks */}
            <circle cx="81" cy="173" r="3" fill="#eb4852" opacity="0.7" />
            <circle cx="119" cy="173" r="3" fill="#eb4852" opacity="0.7" />

            {/* Smiling lips */}
            <path d="M 95,174 Q 100,179 105,174" stroke="#101b1e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          </g>
        );
    }
  };

  // 3D rotation parameters
  const rotateYVal = mousePos.x * 24;
  const rotateXVal = -mousePos.y * 24;

  return (
    <div
      className="relative w-[280px] h-[400px] sm:w-[330px] sm:h-[480px] flex items-center justify-center cursor-pointer select-none pointer-events-auto"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={toggleFlip}
      style={{ perspective: 1200 }}
    >
      {/* 3D shadows which move slightly with mouse */}
      <motion.div
        animate={{
          x: mousePos.x * -25,
          y: mousePos.y * -15 + 20,
          scale: 0.9 + mousePos.y * -0.05,
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="absolute bottom-2 w-[75%] h-[40px] bg-[#1d2c33] rounded-full filter blur-[10px] opacity-[0.35] z-0"
      />

      {/* Rotating Can Container */}
      <motion.div
        animate={{
          rotateY: isFlipped ? 180 : rotateYVal,
          rotateX: rotateXVal,
          scale: hoveredState() ? 1.04 : 1,
          y: [0, -6, 0],
        }}
        transition={{
          rotateY: { type: "spring", stiffness: 80, damping: 14 },
          rotateX: { type: "spring", stiffness: 80, damping: 14 },
          scale: { duration: 0.25 },
          y: {
            repeat: Infinity,
            duration: 4,
            ease: "easeInOut",
          },
        }}
        className="w-full h-full relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ==================== FRONT OF CAN ==================== */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{ transform: "rotateY(0deg)", backfaceVisibility: "hidden" }}
        >
          <svg
            viewBox="0 0 200 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            <defs>
              {/* Core gradients for metallic texture and shading */}
              <linearGradient id="silverGloss" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8d9ea3" />
                <stop offset="25%" stopColor="#e3ecf0" />
                <stop offset="50%" stopColor="#ffffff" />
                <stop offset="75%" stopColor="#adbcc2" />
                <stop offset="100%" stopColor="#677b82" />
              </linearGradient>

              {/* Can cylindrical shading overlay for maximum volume */}
              <linearGradient id="cylinderShadow" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.32" />
                <stop offset="12%" stopColor="#000000" stopOpacity="0.1" />
                <stop offset="35%" stopColor="#ffffff" stopOpacity="0.2" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="85%" stopColor="#000000" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
              </linearGradient>

              {/* Dynamic Can label color gradient background */}
              <linearGradient id="canBodyGrad" x1="0" y1="0" x2="200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={darkenColor(activeFlavor.theme.canBg, 0.25)} />
                <stop offset="30%" stopColor={activeFlavor.theme.canBg} />
                <stop offset="55%" stopColor={lightenColor(activeFlavor.theme.canBg, 0.45)} />
                <stop offset="80%" stopColor={activeFlavor.theme.canBg} />
                <stop offset="100%" stopColor={darkenColor(activeFlavor.theme.canBg, 0.4)} />
              </linearGradient>
            </defs>

            {/* Can Top Rim Metal Profile */}
            <path
              d="M 15,22 C 15,10 185,10 185,22 L 185,38 C 185,28 15,28 15,38 Z"
              fill="url(#silverGloss)"
              stroke="#1d2c33"
              strokeWidth="2"
            />
            {/* Top inner black cavity */}
            <ellipse cx="100" cy="19" rx="82" ry="7" fill="#4d5a5e" stroke="#1d2c33" strokeWidth="2" />
            {/* Pull ring tab standing up slightly */}
            <path
              d="M 100,19 C 100,10 112,8 114,14 C 116,20 106,21 100,19 Z"
              fill="url(#silverGloss)"
              stroke="#1d2c33"
              strokeWidth="2.5"
            />
            <circle cx="106" cy="15" r="2.5" fill="#303b3e" />

            {/* Can Bottom Rim Metal Profile */}
            <path
              d="M 18,298 C 18,310 182,310 182,298 L 182,306 C 182,315 18,315 18,306 Z"
              fill="url(#silverGloss)"
              stroke="#1d2c33"
              strokeWidth="2"
            />

            {/* Can Body (Main cylinder label background) */}
            <path
              d="M 15,30 C 15,44 185,44 185,30 L 182,300 C 182,312 18,312 18,300 Z"
              fill="url(#canBodyGrad)"
              stroke="#1d2c33"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* LABEL GRAPHICS & ILLUSTRATIONS */}
            {/* 1. Diagonal decorative brand stripe */}
            <path
              d="M 15,95 Q 100,110 185,85 L 184,115 Q 100,140 16,125 Z"
              fill={activeFlavor.theme.accentLine}
              opacity="0.85"
            />
            
            {/* 2. Top Banner Brand Name - "100% ARTISANAL" */}
            <g transform="translate(100, 64)" className="text-center">
              <rect x="-55" y="-12" width="110" height="17" rx="3" fill="#fff" stroke="#101b1e" strokeWidth="2.5" />
              <text x="0" y="0" textAnchor="middle" fill="#101b1e" className="font-chunky text-[8.5px] font-bold tracking-wider">
                100% ARTISANAL
              </text>
            </g>

            {/* 3. The Central Character Illustration */}
            <g id="canIllustration">
              {renderFlavorLabelIllustration(activeFlavor.id)}
            </g>

            {/* 4. Bottom brand text label tags */}
            {/* Flavor Title Ribbon */}
            <g transform="translate(100, 255)">
              <rect x="-65" y="-14" width="130" height="24" rx="6" fill="#1d2c33" />
              <text x="0" y="2" textAnchor="middle" fill="#ffffff" className="font-chunky text-[11px] font-medium tracking-widest leading-none">
                {activeFlavor.subtitle.toUpperCase()}
              </text>
            </g>

            {/* Little decorative stars */}
            <path d="M 32,75 L 35,68 L 38,75 L 45,75 L 39,80 L 41,87 L 35,82 L 29,87 L 31,80 Z" fill="#ffd11a" stroke="#1d2c33" strokeWidth="1.5" />
            <path d="M 166,275 L 169,268 L 172,275 L 179,275 L 173,280 L 175,287 L 169,282 L 163,287 L 165,280 Z" fill="#ffd11a" stroke="#1d2c33" strokeWidth="1.5" />

            {/* Cylindrical Volume Shading overlay (Gives realism) */}
            <path
              d="M 15,30 C 15,44 185,44 185,30 L 182,300 C 182,312 18,312 18,300 Z"
              fill="url(#cylinderShadow)"
              pointerEvents="none"
              style={{ mixBlendMode: "multiply" }}
            />
          </svg>
        </div>

        {/* ==================== BACK OF CAN (NUTRITION / JOKES / BARCODE) ==================== */}
        <div
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        >
          <svg
            viewBox="0 0 200 320"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full overflow-visible"
          >
            {/* Same Top/Bottom Rims for back of can */}
            <path
              d="M 15,22 C 15,10 185,10 185,22 L 185,38 C 185,28 15,28 15,38 Z"
              fill="url(#silverGloss)"
              stroke="#1d2c33"
              strokeWidth="2"
            />
            {/* Top inner black cavity */}
            <ellipse cx="100" cy="19" rx="82" ry="7" fill="#4d5a5e" stroke="#1d2c33" strokeWidth="2" />
            
            {/* Can Bottom Rim Metal Profile */}
            <path
              d="M 18,298 C 18,310 182,310 182,298 L 182,306 C 182,315 18,315 18,306 Z"
              fill="url(#silverGloss)"
              stroke="#1d2c33"
              strokeWidth="2"
            />

            {/* Can Body Label Background */}
            <path
              d="M 15,30 C 15,44 185,44 185,30 L 182,300 C 182,312 18,312 18,300 Z"
              fill="#fffdf2" /* premium paper texture look */
              stroke="#1d2c33"
              strokeWidth="2"
            />

            {/* BACK LABEL ELEMENTS (NUTRITION FACT SHEET) */}
            <g transform="translate(20, 44)" className="text-[#1d2c33]">
              {/* Nutrition Title */}
              <text x="5" y="16" fill="#1d2c33" className="font-chunky text-[13px] font-bold tracking-wide">
                NUTRITION FACTS
              </text>
              <line x1="5" y1="22" x2="155" y2="22" stroke="#1d2c33" strokeWidth="2.8" />

              {/* Servings */}
              <text x="5" y="32" fill="#1d2c33" className="font-sans text-[7.5px] font-bold">
                1 cup per container (355ml)
              </text>
              <line x1="5" y1="36" x2="155" y2="36" stroke="#1d2c33" strokeWidth="1.2" />

              {/* Calories panel */}
              <text x="5" y="47" className="font-sans text-[8px] font-bold">
                Amount per serving
              </text>
              <text x="5" y="60" className="font-chunky text-[16px] font-bold uppercase leading-none">
                CALORIES
              </text>
              <text x="155" y="60" textAnchor="end" className="font-chunky text-[18px] font-bold leading-none">
                45
              </text>
              <line x1="5" y1="64" x2="155" y2="64" stroke="#1d2c33" strokeWidth="2" />

              {/* Rows */}
              <text x="5" y="75" className="font-sans text-[7.5px] font-semi-bold">
                Total Chill ...
              </text>
              <text x="155" y="75" textAnchor="end" className="font-sans text-[7.5px] font-bold">
                100%
              </text>
              <line x1="5" y1="79" x2="155" y2="79" stroke="#1d2c33" strokeWidth="0.8" opacity="0.6" />

              <text x="5" y="90" className="font-sans text-[7.5px] font-semi-bold">
                Good Vibes ...
              </text>
              <text x="155" y="90" textAnchor="end" className="font-sans text-[7.5px] font-bold">
                150%
              </text>
              <line x1="5" y1="94" x2="155" y2="94" stroke="#1d2c33" strokeWidth="0.8" opacity="0.6" />

              <text x="5" y="105" className="font-sans text-[7.5px] font-semi-bold">
                Espresso Pure ...
              </text>
              <text x="155" y="105" textAnchor="end" className="font-sans text-[7.5px] font-bold">
                Yes (150mg)
              </text>
              <line x1="5" y1="109" x2="155" y2="109" stroke="#1d2c33" strokeWidth="0.8" opacity="0.6" />

              <text x="5" y="120" className="font-sans text-[7.5px] font-semi-bold">
                Happiness ...
              </text>
              <text x="155" y="120" textAnchor="end" className="font-sans text-[7.5px] font-bold">
                Over-Capacity
              </text>
              <line x1="5" y1="124" x2="155" y2="124" stroke="#1d2c33" strokeWidth="2" />

              {/* Back story description / joke info */}
              <text x="5" y="137" className="font-chunky text-[7.5px] font-bold tracking-wider">
                CHILLO PHILOSOPHY:
              </text>
              <text x="5" y="148" className="font-sans text-[6.5px] italic leading-relaxed" style={{ width: 145 }}>
                Our energy drink is carbonated with sheer
              </text>
              <text x="5" y="156" className="font-sans text-[6.5px] italic leading-relaxed">
                optimism. Hand roasted coffee beans mixed
              </text>
              <text x="5" y="164" className="font-sans text-[6.5px] italic leading-relaxed">
                with natural sweet coconut cream/extracts.
              </text>

              {/* Natural checklist logos */}
              <g transform="translate(10, 185)">
                {/* Logo 1: recycle */}
                <circle cx="15" cy="15" r="10" fill="none" stroke="#1d2c33" strokeWidth="1.5" />
                <path d="M 11,15 L 15,11 L 19,15 M 15,11 L 15,19" stroke="#1d2c33" strokeWidth="1.5" strokeLinecap="round" />
                
                {/* Logo 2: vegan leaf */}
                <circle cx="45" cy="15" r="10" fill="none" stroke="#1d2c33" strokeWidth="1.5" />
                <path d="M 40,18 Q 45,10 50,14" stroke="#1d2c33" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M 41,13 Q 46,18 49,15" stroke="#1d2c33" strokeWidth="1" strokeLinecap="round" fill="none" />

                {/* Logo 3: cup coaster */}
                <circle cx="75" cy="15" r="10" fill="none" stroke="#1d2c33" strokeWidth="1.5" />
                <circle cx="75" cy="15" r="5" fill="#1d2c33" />
              </g>

              {/* Barcode representation */}
              <g transform="translate(10, 218)">
                <rect x="0" y="0" width="130" height="25" fill="#1d2c33" />
                {/* White stripes on barcode */}
                <rect x="3" y="1" width="2" height="23" fill="#fff" />
                <rect x="8" y="1" width="4" height="23" fill="#fff" />
                <rect x="15" y="1" width="1.5" height="23" fill="#fff" />
                <rect x="20" y="1" width="3" height="23" fill="#fff" />
                <rect x="25" y="1" width="1" height="23" fill="#fff" />
                <rect x="31" y="1" width="5" height="23" fill="#fff" />
                <rect x="40" y="1" width="2" height="23" fill="#fff" />
                <rect x="46" y="1" width="3.5" height="23" fill="#fff" />
                <rect x="53" y="1" width="1" height="23" fill="#fff" />
                <rect x="58" y="1" width="4" height="23" fill="#fff" />
                <rect x="66" y="1" width="2" height="23" fill="#fff" />
                <rect x="71" y="1" width="1" height="23" fill="#fff" />
                <rect x="75" y="1" width="6" height="23" fill="#fff" />
                <rect x="85" y="1" width="1.5" height="23" fill="#fff" />
                <rect x="90" y="1" width="3" height="23" fill="#fff" />
                <rect x="97" y="1" width="1" height="23" fill="#fff" />
                <rect x="102" y="1" width="4.5" height="23" fill="#fff" />
                <rect x="110" y="1" width="2" height="23" fill="#fff" />
                <rect x="115" y="1" width="1" height="23" fill="#fff" />
                <rect x="120" y="1" width="3" height="23" fill="#fff" />
                <rect x="125" y="1" width="2" height="23" fill="#fff" />
                {/* Barcode number text inside light block */}
                <rect x="35" y="15" width="60" height="11" fill="#fff" stroke="#1d2c33" strokeWidth="1" />
                <text x="65" y="23" textAnchor="middle" fill="#1d2c33" className="font-mono text-[7px] font-bold tracking-[2px]">
                  CHL779210
                </text>
              </g>
            </g>

            {/* Cylindrical Volume Shading overlay (Same cylindrical volume for back) */}
            <path
              d="M 15,30 C 15,44 185,44 185,30 L 182,300 C 182,312 18,312 18,300 Z"
              fill="url(#cylinderShadow)"
              pointerEvents="none"
              style={{ mixBlendMode: "multiply" }}
            />
          </svg>
        </div>
      </motion.div>

      {/* Floating spin tip */}
      <div className="absolute top-1/2 left-1/2 -ml-16 -mt-4 bg-[#1d2c33] text-white font-chunky text-[10px] tracking-widest px-3 py-1 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none uppercase">
        Click to Spin 🔄
      </div>
    </div>
  );

  // Checks if container coordinates are active for scale hover state
  function hoveredState() {
    return mousePos.x !== 0 || mousePos.y !== 0;
  }
}

// Helper colors function: Lighten a Hex color
function lightenColor(color: string, percent: number): string {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00ff) + amt;
  const B = (num & 0x0000ff) + amt;
  return (
    "#" +
    (
      0x1000000 +
      (R < 255 ? (R < 0 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 0 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 0 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
}

// Helper colors function: Darken a Hex color
function darkenColor(color: string, percent: number): string {
  const num = parseInt(color.replace("#", ""), 16);
  const amt = Math.round(2.55 * (percent * 100));
  const R = (num >> 16) - amt;
  const G = ((num >> 8) & 0x00ff) - amt;
  const B = (num & 0x0000ff) - amt;
  return (
    "#" +
    (
      0x1000000 +
      (R < 255 ? (R < 0 ? 0 : R) : 255) * 0x10000 +
      (G < 255 ? (G < 0 ? 0 : G) : 255) * 0x100 +
      (B < 255 ? (B < 0 ? 0 : B) : 255)
    )
      .toString(16)
      .slice(1)
  );
}
