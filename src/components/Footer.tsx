/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Facebook, Instagram } from "lucide-react";
import { motion } from "motion/react";
import ChilloLogo from "./ChilloLogo";

interface FooterProps {
  lang: "EN" | "ES";
}

export default function Footer({ lang }: FooterProps) {
  return (
    <footer className="w-full flex justify-center px-4 pb-12 mt-16 z-20 relative">
      <div 
        className="w-full md:w-[50%] min-w-[300px] max-w-xl bg-[#e3f4f6] text-[#1d2c33] rounded-[2.5rem] p-6 sm:p-8 flex flex-col items-center justify-center gap-6"
        id="app-footer"
      >
        {/* Logo Section */}
        <div className="flex flex-col items-center gap-1.5">
          <ChilloLogo />
          <p className="text-[14px] font-mono uppercase tracking-widest opacity-60 text-center mt-1" style={{ fontSize: "14px" }}>
            {lang === "ES" ? "Sabor Tradicional" : "Traditional Flavor"}
          </p>
        </div>

        {/* Social connections styled with bubble icon style */}
        <div className="flex items-center gap-6">
          {/* Instagram Button */}
          <motion.a
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.95 }}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#006600] hover:bg-[#005000] flex items-center justify-center text-white border-2 border-[#1d2c33] shadow-[3px_3px_0px_0px_rgba(29,44,51,1)] transition-colors cursor-pointer"
            title="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </motion.a>

          {/* Facebook Button */}
          <motion.a
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-[#006600] hover:bg-[#005000] flex items-center justify-center text-white border-2 border-[#1d2c33] shadow-[3px_3px_0px_0px_rgba(29,44,51,1)] transition-colors cursor-pointer"
            title="Facebook"
          >
            <Facebook className="w-5 h-5" />
          </motion.a>
        </div>

        {/* Footer copyright */}
        <div className="text-center pt-2 border-t border-[#1d2c33]/15 w-full">
          <p className="text-[10px] sm:text-xs font-bold font-mono text-[#1d2c33]/70 uppercase tracking-wider">
            {lang === "ES" ? (
              <>
                <span style={{ fontSize: "120%" }}>©</span> 2026 MAMAJUANA RAMON. Todos los derechos reservados.
              </>
            ) : (
              <>
                <span style={{ fontSize: "120%" }}>©</span> 2026 MAMAJUANA RAMON. All rights reserved.
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
