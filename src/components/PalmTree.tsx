/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function PalmTree({ className = "" }: { className?: string }) {
  const defaultClass = "fixed top-[35%] sm:top-[40%] md:top-[42%] -left-[150px] sm:-left-[200px] md:-left-[250px] w-[280px] h-[300px] sm:w-[380px] sm:h-[400px] md:w-[480px] md:h-[500px] pointer-events-none select-none z-10";
  
  return (
    <motion.div
      className={className || defaultClass}
      style={{
        transformOrigin: "left bottom",
      }}
      animate={{
        y: [-12, 12, -12],
        x: [-6, 6, -6],
        rotate: [41, 47, 41], // 44 degrees average lean with a slow gentle floating sway
      }}
      transition={{
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="relative w-full h-full">
        <svg
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            {/* Direct Vector Gradients for realistic flat leaves shadow depth */}
            <linearGradient id="brightLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9CCC65" />
              <stop offset="100%" stopColor="#7CB342" />
            </linearGradient>
            
            <linearGradient id="darkLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#689F38" />
              <stop offset="100%" stopColor="#558B2F" />
            </linearGradient>

            {/* Clip paths for the detailed trunk textures */}
            <clipPath id="tallTrunkClip">
              <path d="M295,480 C290,380 300,240 300,140 L290,140 C290,240 280,380 275,480 Z" />
            </clipPath>

            <clipPath id="curvedTrunkClip">
              <path d="M260,480 C250,390 205,300 178,215 L168,220 C195,305 240,392 240,480 Z" />
            </clipPath>
          </defs>

          {/* ==================== 1. TALL PALM TREE (BACK) ==================== */}
          <motion.g
            animate={{ rotate: [-0.8, 0.8, -0.8] }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ originX: "285px", originY: "480px" }}
          >
            {/* Trunk with Cross-hatching (Diamond Grid) */}
            <g clipPath="url(#tallTrunkClip)">
              <rect x="250" y="100" width="100" height="400" fill="#8B5A2B" />
              {/* Diagonals Left to Right */}
              <path
                d="M200,100 L400,300 M200,140 L400,340 M200,180 L400,380 M200,220 L400,420 M200,260 L400,460 M200,300 L400,500 M200,340 L400,540 M200,380 L400,580"
                stroke="#5c3a1a"
                strokeWidth="2.5"
                opacity="0.8"
              />
              {/* Diagonals Right to Left */}
              <path
                d="M400,100 L200,300 M400,140 L200,340 M400,180 L200,380 M400,220 L200,420 M400,260 L200,460 M400,300 L200,500 M400,340 L200,540 M400,380 L200,580"
                stroke="#5c3a1a"
                strokeWidth="2.5"
                opacity="0.8"
              />
            </g>

            {/* Back Crown Leaves (Dark Green Shadow Leaves) */}
            <path
              d="M 320,130 Q 240,60 230,120 Q 270,115 280,110 Q 285,125 320,130"
              fill="url(#darkLeafGrad)"
            />
            <path
              d="M 320,130 Q 390,70 395,130 Q 350,125 340,118 Q 340,135 320,130"
              fill="url(#darkLeafGrad)"
            />

            {/* Front Crown Leaves (Bright Green with exact premium vector cutout shapes) */}
            {/* Frond Top-Right */}
            <path
              d="M 320,130 Q 360,50 430,70 Q 385,90 375,85 Q 390,100 375,100 Q 385,112 365,112 Q 372,125 350,123 Q 355,135 320,130"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Right */}
            <path
              d="M 320,130 Q 380,110 420,150 Q 375,145 365,138 Q 380,155 355,150 Q 365,162 342,152 Q 345,162 320,130"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Top-Left */}
            <path
              d="M 320,130 Q 275,50 205,80 Q 255,95 265,90 Q 250,105 265,105 Q 255,118 277,115 Q 268,128 320,130"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Left */}
            <path
              d="M 320,130 Q 260,115 210,165 Q 260,150 270,143 Q 255,162 280,152 Q 268,168 295,155 Q 290,168 320,130"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Top-Center */}
            <path
              d="M 320,130 Q 320,30 350,20 Q 345,70 340,65 Q 355,80 340,82 Q 350,98 332,95 Q 335,110 320,130"
              fill="url(#brightLeafGrad)"
            />
          </motion.g>

          {/* ==================== 2. CURVED PALM TREE (FRONT / LEANING LEFT) ==================== */}
          <motion.g
            animate={{ rotate: [0.6, -0.6, 0.6] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{ originX: "250px", originY: "480px" }}
          >
            {/* Trunk with Cross-hatching (Diamond Grid) */}
            <g clipPath="url(#curvedTrunkClip)">
              <rect x="150" y="200" width="150" height="300" fill="#7B4E2B" />
              {/* Diagonals Left to Right */}
              <path
                d="M100,100 L300,300 M100,140 L300,340 M100,180 L300,380 M100,220 L300,420 M100,260 L300,460 M100,300 L300,500 M100,340 L300,540 M100,380 L300,580 M100,420 L300,620"
                stroke="#543114"
                strokeWidth="2.5"
                opacity="0.8"
              />
              {/* Diagonals Right to Left */}
              <path
                d="M300,100 L100,300 M300,140 L100,340 M300,180 L100,380 M300,220 L100,420 M300,260 L100,460 M300,300 L100,500 M300,340 L100,540 M300,380 L100,580 M300,420 L100,620"
                stroke="#543114"
                strokeWidth="2.5"
                opacity="0.8"
              />
            </g>

            {/* Back Crown Leaves (Dark Green Shadow Leaves) */}
            <path
              d="M 180,203 Q 100,160 110,215 Q 140,205 150,198 Q 150,212 180,203"
              fill="url(#darkLeafGrad)"
            />
            <path
              d="M 180,203 Q 230,140 250,180 Q 215,180 205,175 Q 195,190 180,203"
              fill="url(#darkLeafGrad)"
            />

            {/* Front Crown Leaves (Bright Green with exact premium vector cutout shapes) */}
            {/* Frond Top */}
            <path
              d="M 180,203 Q 165,115 205,95 Q 192,138 191,133 Q 202,150 192,151 Q 200,165 186,164 Q 190,178 180,203"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Top-Left */}
            <path
              d="M 180,203 Q 120,120 60,150 Q 115,165 125,160 Q 110,178 128,173 Q 115,190 138,183 Q 130,198 180,203"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Left */}
            <path
              d="M 180,203 Q 110,200 60,245 Q 115,225 125,217 Q 110,235 133,225 Q 122,243 148,231 Q 140,245 180,203"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Right */}
            <path
              d="M 180,203 Q 245,165 295,195 Q 250,195 240,188 Q 255,205 232,198 Q 242,212 216,204 Q 220,218 180,203"
              fill="url(#brightLeafGrad)"
            />
            {/* Frond Down-Left */}
            <path
              d="M 180,203 Q 135,245 100,300 Q 145,268 152,260 Q 145,275 160,265 Q 155,282 180,203"
              fill="url(#brightLeafGrad)"
            />
          </motion.g>
        </svg>
      </div>
    </motion.div>
  );
}
