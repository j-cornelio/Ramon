/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { AlignLeft, ShoppingCart, Plus, Minus, Trash2, ArrowRight, CornerDownRight, Sparkles } from "lucide-react";
import { CartItem } from "../types";
import MamajuanaBottleImg from "../assets/images/mamajuana_bottle_1780243462097.png";

// Static reference data of flavors to get matching can styling easily
const FLAVOR_COLORS: Record<string, string> = {
  coco: "#3ce0c6",
  matcha: "#49c575",
  citrus: "#fbca17",
  classic: "#b5723b",
  mocha: "#5fc681",
  hazelnut: "#eab308",
  "litro-cuadrado": "#e95433",
  stix: "#c2b48c",
  mapa: "#e95433"
};

const FLAVOR_IMAGES: Record<string, string> = {
  citrus: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781446055/mama_chata_lpf5v7.png",
  coco: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781444153/mama_chata_ej727j.png",
  matcha: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781446657/mini_mama_lsphb3.png",
  classic: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781447618/galon_mama_glcbz7.png",
  mocha: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781140796/litro_normal_-_Edited_-_Edited_qmlwww.png",
  hazelnut: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781138810/1_oj12eu.png",
  "litro-cuadrado": "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781529125/Litro_cuadrado_sin_foro_qsarhy.png",
  stix: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781530198/stix_uzbuyk.png",
  mapa: "https://res.cloudinary.com/dkicj8zmk/image/upload/v1781529739/mapa_-_Edited_iueqz0.png"
};

interface CartViewProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onKeepShopping: () => void;
  onProceedToCheckout: () => void;
  lang: "EN" | "ES";
}

const NLS = {
  EN: {
    title: "YOUR MAMA CASE",
    empty: "Your carrier is empty!",
    sub: "Fill it up with ice-cold premium Chillo cans to start cruising.",
    shop: "Back to Shop",
    checkout: "Proceed to Checkout",
    item: "Item",
    qty: "Qty",
    subtotal: "Subtotal",
    shipping: "Shipping",
    tax: "Tax",
    total: "Total",
    checkoutShort: "Checkout",
    freeShipAlert: "You earned FREE mama shipping! 🛹✨",
    awayFromFree: "Add only ${diff} more to unlock FREE shipping!"
  },
  ES: {
    title: "TU MAMA CASE",
    empty: "¡Tu canastilla está vacía!",
    sub: "Llénala con latas extra frías de Chillo para empezar a patinar.",
    shop: "Seguir Comprando",
    checkout: "Proceder al Pago",
    item: "Artículo",
    qty: "Cant",
    subtotal: "Subtotal",
    shipping: "Envío",
    tax: "Impuesto",
    total: "Total",
    checkoutShort: "Pagar",
    freeShipAlert: "¡Has ganado envío GRATIS de mama! 🛹✨",
    awayFromFree: "¡Agrega solo ${diff} más para envío GRATIS!"
  }
};

export default function CartView({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onKeepShopping,
  onProceedToCheckout,
  lang
}: CartViewProps) {
  const nls = NLS[lang] || NLS.EN;
  const cartCurrency = cart.length > 0 ? (cart[0].currency || "$") : "$";

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 25.00;
  const isFreeShipping = true;
  const shippingCost = 0;
  const taxCost = 0; // tax is deleted
  const totalCost = subtotal + shippingCost;

  const amountRemainingForFreeShipping = freeShippingThreshold - subtotal;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 z-20 relative text-[#1d2c33]">
      
      {/* Title block */}
      <div className="border-b-2 border-[#1d2c33] pb-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="font-chunky text-2xl sm:text-4xl font-black uppercase tracking-tight flex items-center gap-3">
          <ShoppingCart className="w-8 h-8 text-[#fb3a2f]" />
          {nls.title}
        </h1>
        <button
          onClick={onKeepShopping}
          className="font-chunky text-[14px] font-bold uppercase tracking-widest text-[#1d2c33] hover:opacity-60 transition"
        >
          ← {nls.shop}
        </button>
      </div>

      {cart.length === 0 ? (
        /* 3. Empty Cart view with cute graphics */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white border-2 border-[#1d2c33] rounded-[2.5rem] p-12 text-center max-w-2xl mx-auto shadow-[0_4px_24px_rgba(29,44,51,0.08)] mt-8"
        >
          {/* Miniature abstract vector represent of empty container */}
          <div className="w-24 h-24 bg-amber-100 rounded-full border-2 border-[#1d2c33] mx-auto flex items-center justify-center mb-6">
            <ShoppingCart className="w-10 h-10 text-amber-500" strokeWidth={2.5} />
          </div>

          <h2 className="font-chunky text-base sm:text-xl font-bold uppercase tracking-wider mb-2 text-[#1d2c33]">
            {nls.empty}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#1d2c33]/70 mb-8 max-w-sm mx-auto leading-relaxed font-medium">
            {nls.sub}
          </p>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={onKeepShopping}
            className="bg-[#1d2c33] text-white font-chunky text-xs uppercase tracking-widest px-8 py-3.5 rounded-full border-2 border-black shadow-md hover:bg-[#1d2c33]/90 transition cursor-pointer"
            style={{ fontSize: "14px" }}
          >
            {nls.shop}
          </motion.button>
        </motion.div>
      ) : (
        /* 4. Column block dividing the Cart List and Pricing Summary card */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: List items */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {cart.map((item) => {
              const itemColor = FLAVOR_COLORS[item.flavorId] || "#dedede";
              const itemImage = FLAVOR_IMAGES[item.flavorId] || MamajuanaBottleImg;
              const lineCost = item.price * item.quantity;
              
              return (
                <motion.div
                  layout
                  key={item.id}
                  className="bg-white border-2 border-[#1d2c33] rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm relative overflow-hidden"
                >
                  <div className="flex items-center gap-4">
                    {/* Tiny representation of the beautiful Mamajuana bottle */}
                    <div
                      className="w-10 h-14 rounded-xl border-2 border-[#1d2c33] shrink-0 flex items-center justify-center p-1.5 shadow-sm overflow-hidden"
                      style={{ backgroundColor: itemColor }}
                    >
                      <img
                        src={itemImage}
                        alt={item.name}
                        className="h-full object-contain mix-blend-multiply"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div>
                      <h3 className="font-chunky text-sm sm:text-base font-black uppercase text-[#1d2c33] leading-none mb-1">
                        {item.name}
                      </h3>
                      {item.sizeLabel && (
                        <p className="font-sans text-[15px] font-semibold text-[#1d2c33]/60 flex items-center gap-1" style={{ fontSize: "15px" }}>
                          <CornerDownRight className="w-3.5 h-3.5" />
                          {item.sizeLabel}
                        </p>
                      )}
                      
                      <div className="font-mono text-xs font-bold text-[#1d2c33]/80 mt-1 sm:hidden">
                        {item.currency || "$"}{item.price.toFixed(item.price % 1 === 0 ? 0 : 2)} ea
                      </div>
                    </div>
                  </div>

                  {/* Actions right panel */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t-2 border-[#1d2c33]/5 sm:border-0 pt-3 sm:pt-0">
                    <span className="font-mono text-[16px] font-black text-[#1d2c33] hidden sm:inline">
                      {item.currency || "$"}{item.price.toFixed(item.price % 1 === 0 ? 0 : 2)}
                    </span>

                    {/* Numeric increments block widget */}
                    <div className="flex items-center border-2 border-[#1d2c33] bg-slate-50 rounded-xl overflow-hidden h-10 shrink-0 select-none">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2.5 h-full hover:bg-[#1d2c33] hover:text-white transition duration-150 text-[#1d2c33] font-bold cursor-pointer flex items-center"
                      >
                        <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                      <span className="px-3 h-full flex items-center justify-center font-mono text-xs font-black border-x-2 border-[#1d2c33]/15 text-[#1d2c33] min-w-[32px]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2.5 h-full hover:bg-[#1d2c33] hover:text-white transition duration-150 text-[#1d2c33] font-bold cursor-pointer flex items-center"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Quick Line Cost indicator */}
                    <div className="flex items-center gap-4">
                      <span className="font-chunky text-[18px] font-black text-[#1d2c33] min-w-[70px] text-right">
                        {item.currency || "$"}{lineCost.toFixed(lineCost % 1 === 0 ? 0 : 2)}
                      </span>
                      
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-[#fb3a2f] hover:bg-[#fb3a2f]/10 p-2 rounded-xl transition duration-150 cursor-pointer"
                        title="Delete product"
                      >
                        <Trash2 className="w-[18.4px] h-[18.4px]" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Back shopping navigation link */}
            <button
              onClick={onKeepShopping}
              className="font-chunky text-[14px] font-bold uppercase tracking-widest text-[#1d2c33] bg-white border-2 border-[#1d2c33] px-6 py-3.5 rounded-2xl w-fit shadow-sm hover:shadow-md active:translate-y-0.5 transition cursor-pointer self-start"
              style={{ fontSize: "14px" }}
            >
              ← Keep Shopping
            </button>
          </div>

          {/* Right Block: Summary Checkout Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            
            {/* Free Shipping Progress Alert banner */}
            <div className="mb-4 bg-white border-2 border-[#1d2c33] p-3 rounded-2xl shadow-sm">
              {isFreeShipping ? (
                <div className="flex items-center gap-2 font-chunky text-[16px] font-black uppercase text-green-600">
                  <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500 animate-spin" />
                  <span>{nls.freeShipAlert}</span>
                </div>
              ) : (
                <div className="font-sans text-[16px] font-semibold text-[#1d2c33]">
                  🚚{" "}
                  {nls.awayFromFree.replace("${diff}", `${cartCurrency}${amountRemainingForFreeShipping.toFixed(2)}`)}
                  {/* Subtle bar */}
                  <div className="w-full bg-[#1d2c33]/10 h-2.5 rounded-full mt-2 overflow-hidden border border-[#1d2c33]/25">
                    <div
                      className="bg-[#3ce0c6] h-full duration-300 rounded-full"
                      style={{ width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* General Price board */}
            <div className="bg-[#fffdf2] border-2 border-[#1d2c33] rounded-[2rem] p-6 shadow-[0_4px_24px_rgba(29,44,51,0.08)]">
              <h2 className="font-chunky text-base font-black uppercase tracking-widest border-b-2 border-[#1d2c33]/10 pb-3 mb-4">
                Cart Summary
              </h2>

              <div className="flex flex-col gap-3 font-medium">
                <div className="flex justify-between font-sans text-[16px]">
                  <span className="text-[#1d2c33]/70 text-[16px]">{nls.subtotal}</span>
                  <span className="font-mono text-[16px] font-bold">
                    {subtotal === 0 ? "FREE" : `${cartCurrency}${subtotal.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between font-sans text-[16px]">
                  <span className="text-[#1d2c33]/70 text-[16px]">{nls.shipping}</span>
                  <span className="font-mono text-[16px] font-bold text-green-600">
                    FREE
                  </span>
                </div>

                <div className="h-0.5 bg-[#1d2c33]/15 my-2" />

                <div className="flex justify-between font-chunky text-base sm:text-lg font-black uppercase">
                  <span className="text-[16px]" style={{ fontSize: "16px" }}>{nls.total}</span>
                  <span>{cartCurrency}{totalCost.toFixed(2)}</span>
                </div>
              </div>

              {/* Action secure checkout button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onProceedToCheckout}
                className="w-full h-14 bg-[#1d2c33] text-white border-2 border-black rounded-2xl flex items-center justify-center gap-2 font-chunky text-xs uppercase tracking-widest mt-6 shadow-md hover:bg-[#1d2c33]/90 active:translate-y-0.5 transition cursor-pointer text-center"
              >
                <span className="text-[15px]" style={{ fontSize: "15px" }}>{nls.checkout}</span>
                <ArrowRight className="w-4 h-4 stroke-[3.5] text-[#ffd11a]" />
              </motion.button>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
