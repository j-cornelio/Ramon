/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface FloatingCloudProps {
  duration: number;
  delay?: number;
  initialY: number; // percentage from top 0-100
  initialX: number; // percentage from left 0-100
  size: number; // width in pixels
  opacity?: number;
}

export default function FloatingCloud({
  duration,
  delay = 0,
  initialY,
  initialX,
  size,
  opacity = 0.45,
}: FloatingCloudProps) {
  return (
    <motion.div
      initial={{ x: `${initialX}vw` }}
      animate={{
        x: ["-30vw", "110vw"],
      }}
      transition={{
        duration: duration,
        delay: delay,
        repeat: Infinity,
        ease: "linear",
      }}
      className="absolute pointer-events-none select-none z-0"
      style={{
        top: `${initialY}%`,
        width: size,
        opacity: opacity,
      }}
    >
      {/* Soft, outline-free organic vector cloud */}
      <svg
        viewBox="0 0 200 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        <defs>
          {/* Gaussian blur to make the cloud edges perfectly soft and fluffy like the reference */}
          <filter id="softCloudBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* Cloud Body using overlapping soft circles and a base pill shape */}
        <g filter="url(#softCloudBlur)">
          {/* Ambient shadow layer for depth */}
          <ellipse cx="100" cy="72" rx="72" ry="24" fill="#ffffff" opacity="0.3" />
          <circle cx="65" cy="70" r="34" fill="#ffffff" opacity="0.4" />
          <circle cx="135" cy="70" r="28" fill="#ffffff" opacity="0.4" />

          {/* Main puffballs */}
          <circle cx="100" cy="56" r="44" fill="#ffffff" opacity="0.85" />
          <circle cx="60" cy="66" r="36" fill="#ffffff" opacity="0.85" />
          <circle cx="140" cy="70" r="30" fill="#ffffff" opacity="0.85" />
          <rect x="55" y="50" width="90" height="42" rx="21" fill="#ffffff" opacity="0.85" />
          
          {/* Center highlight for that extra volumetric finish */}
          <circle cx="100" cy="50" r="25" fill="#ffffff" opacity="0.95" />
          <circle cx="75" cy="60" r="20" fill="#ffffff" opacity="0.95" />
        </g>
      </svg>
    </motion.div>
  );
}
