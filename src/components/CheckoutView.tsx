/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Truck, Sparkles, CreditCard, Ticket, Check } from "lucide-react";
import { CartItem } from "../types";

interface CheckoutViewProps {
  cart: CartItem[];
  onOrderSuccess: (details: { name: string; email: string; address: string }) => void;
  onCancel: () => void;
  lang: "EN" | "ES";
}

const LANDS = {
  EN: {
    sec: "SECURE MAMA CHECKOUT",
    shTo: "Skate Destination & Rider Details",
    cardInfo: "Sponsor Payment Info",
    place: "Placing order...",
    order: "COMPLETE SECURE ORDER",
    name: "Full Name",
    email: "WHATSAPP NUMBER",
    addr: "Shipping Address",
    city: "Town / City",
    zip: "Postal Zip",
    payMe: "Payment Method",
    cardNum: "Card Number",
    cvv: "CVV",
    back: "Modify Carrier Package",
    summary: "Rider Case Summary",
    total: "TOTAL AMOUNT",
    coupon: "Sponsor Code (e.g. SKATECHILL)",
    sub: "Subtotal",
    sh: "Dispatch Air Ship",
    tx: "Tax",
    apply: "Apply",
    thanks: "ORDER CONFIRMED",
    shipmentEst: "Estimating Arriving within 1-2 days. Sit tight!",
    track: "Track Order Crew",
    backToHome: "RETUREN TO MAMA SHOP"
  },
  ES: {
    sec: "PAGO SEGURO DE MAMA",
    shTo: "Destino de Envío y Datos del Jinete",
    cardInfo: "Detalles del Pago Patrocinado",
    place: "Procesando pedido...",
    order: "COMPLETAR PEDIDO SEGURO",
    name: "Nombre Completo",
    email: "NUMERO DE WHATSAPP",
    addr: "Dirección de Despacho",
    city: "Ciudad / Pueblo",
    zip: "Código Postal",
    payMe: "Método de Pago",
    cardNum: "Número de Tarjeta",
    cvv: "Cód. Seguridad",
    back: "Modificar Canastilla",
    summary: "Resumen del Equipaje Chillo",
    total: "TOTAL AMOUNT",
    coupon: "Código Descuento (ej: SKATECHILL)",
    sub: "Subtotal",
    sh: "Envío Especial",
    tx: "Impuesto",
    apply: "Aplicar",
    thanks: "PEDIDO CONFIRMADO",
    shipmentEst: "Estimando llegada en un plazo de 1 a 2 días. ¡Disfruta!",
    track: "Rastrear Tripulación",
    backToHome: "VOLVER A LA TIENDA DE MAMA"
  }
};

export default function CheckoutView({ cart, onOrderSuccess, onCancel, lang }: CheckoutViewProps) {
  const lands = LANDS[lang] || LANDS.EN;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  
  const [payMethod, setPayMethod] = useState<"paypal" | "cod">("paypal");
  const [couponCode, setCouponCode] = useState("");
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);

  const [isPending, setIsPending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [customerWebhookLink, setCustomerWebhookLink] = useState("");
  const [adminWebhookLink, setAdminWebhookLink] = useState("");
  const [whatsAppApiUsed, setWhatsAppApiUsed] = useState("");
  const [customerSent, setCustomerSent] = useState(false);
  const [adminSent, setAdminSent] = useState(false);
  const [whatsappLogs, setWhatsappLogs] = useState<string[]>([]);

  const validatePhone = (value: string): boolean => {
    if (!value.trim()) {
      setPhoneError(lang === "ES" ? "El número es obligatorio." : "Phone number is required.");
      return false;
    }
    const isValidChar = /^[+0-9\s()\-]*$/.test(value);
    if (!isValidChar) {
      setPhoneError(lang === "ES" ? "Caracteres no válidos." : "Invalid characters.");
      return false;
    }
    const cleanNum = value.replace(/\D/g, "");
    if (cleanNum.length < 7 || cleanNum.length > 15) {
      setPhoneError(lang === "ES" ? "Debe tener entre 7 y 15 dígitos." : "Must be 7 to 15 digits.");
      return false;
    }
    setPhoneError(null);
    return true;
  };

  const handlePhoneChange = (val: string) => {
    const filtered = val.replace(/[^0-9+\s()\-]/g, "");
    setPhone(filtered);
    validatePhone(filtered);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCurrency = cart.length > 0 ? (cart[0].currency || "$") : "$";
  const promoDiscount = isCouponApplied ? (subtotal * discountPercent) : 0;
  
  const freeThreshold = 25.00;
  const isFree = true;
  const shipping = 0;
  const tax = 0; // tax is deleted
  const finalTotal = subtotal + shipping - promoDiscount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    if (couponCode.toUpperCase().trim() === "SKATECHILL") {
      setDiscountPercent(0.15); // 15% discount
      setIsCouponApplied(true);
    } else {
      setCouponError(lang === "ES" ? "¡Cupón inválido! Use SKATECHILL para obtener un 15% de descuento." : "Invalid coupon! Use SKATECHILL for 15% off.");
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);
    if (!name || !phone || !address || !city) {
      setGeneralError(lang === "ES" ? "Por favor complete todos los campos obligatorios." : "Please fill out all required fields.");
      return;
    }

    if (!validatePhone(phone)) {
      setGeneralError(lang === "ES" ? "Por favor ingresa un número de WhatsApp válido." : "Please enter a valid WhatsApp number.");
      return;
    }

    setIsPending(true);

    try {
      const response = await fetch("/api/send-whatsapp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          customerName: name,
          customerPhone: phone,
          address,
          city,
          zip,
          items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
          })),
          total: finalTotal,
          currency: cartCurrency
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.fallbackLinks) {
          setCustomerWebhookLink(data.fallbackLinks.customer || "");
          setAdminWebhookLink(data.fallbackLinks.admin || "");
        }
        if (data.apiUsed) {
          setWhatsAppApiUsed(data.apiUsed);
        }
        setCustomerSent(!!data.customerSent);
        setAdminSent(!!data.adminSent);
        setWhatsappLogs(data.logs || []);
      } else {
        const errText = await response.text();
        console.warn("WhatsApp server notification responded with error:", errText);
        setWhatsappLogs([`HTTP ${response.status}: ${errText}`]);
      }
    } catch (err) {
      console.error("Failed to make WhatsApp server notification request:", err);
    } finally {
      // Simulate delightful skateboard skate delivery latency for suspense!
      setTimeout(() => {
        setIsPending(false);
        setIsSuccess(true);
      }, 1500);
    }
  };

  const handleFinalSuccessOk = () => {
    onOrderSuccess({
      name,
      email: phone,
      address: `${address}, ${city} ${zip}`
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 z-20 relative text-[#1d2c33]">
      
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          
          /* Checkout Inputs Board */
          <motion.div
            key="checkout-inputs"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left Form: Details inputs */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Header inside Form */}
              <div className="border-b-2 border-[#1d2c33] pb-4 mb-2">
                <span className="font-mono text-[16px] font-black text-amber-500 flex items-center gap-1.5 leading-none">
                  <ShieldCheck className="w-[22.26px] h-[22.26px] text-green-600 fill-green-100" />
                  {lands.sec}
                </span>
                <h1 className="font-chunky text-xl sm:text-3xl font-black uppercase text-[#1d2c33] tracking-tight mt-1.5">
                  Secure Purchase details
                </h1>
              </div>

              {/* Box 1: Rider Destination Details */}
              <div className="bg-white border-2 border-[#1d2c33] rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
                <h3 className="font-chunky text-[16px] uppercase font-extrabold flex items-center gap-2 border-b border-[#1d2c33]/15 pb-2 text-[#1d2c33]">
                  <Truck className="w-[20.24px] h-[20.24px] text-[#fb3a2f]" />
                  {lands.shTo}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-chunky text-[16px] md:text-[13px] uppercase tracking-wide text-[#1d2c33] block mb-1">
                      {lands.name} <span className="text-[#fb3a2f] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="mamajuana lover"
                      className="w-full h-11 border-2 border-[#1d2c33] bg-amber-50/10 px-4 rounded-xl font-mono text-sm focus:ring-2 focus:ring-[#3ce0c6] outline-none text-[#1d2c33]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="font-chunky text-[13px] uppercase tracking-wide text-[#1d2c33]">
                        {lands.email} <span className="text-[#fb3a2f] font-bold">*</span>
                      </label>
                      {phoneError && (
                        <span className="text-xs font-semibold text-[#fb3a2f] animate-flash">
                          {phoneError}
                        </span>
                      )}
                    </div>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      onBlur={(e) => validatePhone(e.target.value)}
                      placeholder="+1 (849) 507-8318"
                      className={`w-full h-11 border-2 bg-amber-50/10 px-4 rounded-xl font-mono text-sm focus:ring-2 focus:ring-[#3ce0c6] outline-none text-[#1d2c33] transition-colors ${
                        phoneError ? "border-[#fb3a2f]" : "border-[#1d2c33]"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="font-chunky text-[13px] uppercase tracking-wide text-[#1d2c33] block mb-1">
                    {lands.addr} <span className="text-[#fb3a2f] font-bold">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="123 mamajuana avenue"
                    className="w-full h-11 border-2 border-[#1d2c33] bg-amber-50/10 px-4 rounded-xl font-mono text-sm focus:ring-2 focus:ring-[#3ce0c6] outline-none text-[#1d2c33]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="font-chunky text-[13px] uppercase tracking-wide text-[#1d2c33] block mb-1">
                      {lands.city} <span className="text-[#fb3a2f] font-bold">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full h-11 border-2 border-[#1d2c33] bg-amber-50/10 px-4 rounded-xl font-mono text-sm focus:ring-2 focus:ring-[#3ce0c6] outline-none text-[#1d2c33]"
                    />
                  </div>

                  <div>
                    <label className="font-chunky text-[13px] uppercase tracking-wide text-[#1d2c33] block mb-1">
                      {lands.zip}
                    </label>
                    <input
                      type="text"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      placeholder="90210"
                      className="w-full h-11 border-2 border-[#1d2c33] bg-amber-50/10 px-4 rounded-xl font-mono text-sm focus:ring-2 focus:ring-[#3ce0c6] outline-none text-[#1d2c33]"
                    />
                  </div>
                </div>
              </div>

              {/* Box 2: Sponsor Payment details */}
              <div className="bg-white border-2 border-[#1d2c33] rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col gap-4">
                <h3 className="font-chunky text-[16px] uppercase font-extrabold flex items-center gap-2 border-b border-[#1d2c33]/15 pb-2 text-[#1d2c33]">
                  <CreditCard className="w-[20.24px] h-[20.24px] text-green-600" />
                  {lang === "ES" ? "Método de Pago" : "Payment Method"}
                </h3>

                {/* Simulated payment switcher */}
                <div className="grid grid-cols-2 gap-4 select-none">
                  <div
                    onClick={() => setPayMethod("paypal")}
                    className={`border-2 p-3.5 rounded-xl text-center cursor-pointer font-chunky text-[11px] uppercase tracking-wider flex flex-col items-center justify-center gap-1.5 transition ${
                      payMethod === "paypal"
                        ? "border-[#1d2c33] bg-[#003087]/10 shadow-sm"
                        : "border-[#1d2c33]/25 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <span className="font-bold text-[#003087] flex items-center gap-1 text-[18px]">💙 PayPal</span>
                  </div>
                  
                  <div
                    onClick={() => setPayMethod("cod")}
                    className={`border-2 p-3.5 rounded-xl text-center cursor-pointer font-chunky text-[11px] uppercase tracking-wider flex flex-col items-center justify-center gap-1.5 transition ${
                      payMethod === "cod"
                        ? "border-[#1d2c33] bg-emerald-500/10 shadow-sm"
                        : "border-[#1d2c33]/25 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <span className="font-bold text-emerald-700 flex items-center gap-1 text-[18px]">💵 {lang === "ES" ? "Contra Entrega" : "COD"}</span>
                  </div>
                </div>

                {payMethod === "paypal" ? (
                  <div className="bg-[#003087]/5 border-2 border-[#003087]/20 p-4 rounded-xl mt-2 text-center text-[#003087] text-xs font-semibold">
                    <p className="mb-2 text-[13px]">
                      {lang === "ES" 
                        ? "Será redirigido de manera segura a PayPal para completar su pago una vez que presione completar pedido." 
                        : "You will be safely redirected to PayPal to complete your payment after clicking complete order."}
                    </p>
                    <div className="inline-block bg-[#ffc439] py-1.5 px-6 rounded-full border border-amber-600 font-black text-[13px] text-[#003087] italic">
                      PayPal
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50 border-2 border-emerald-500/20 p-4 rounded-xl mt-2 text-center text-emerald-800 text-xs font-semibold">
                    <p className="mb-1 text-[13px]">
                      {lang === "ES"
                        ? "¡Paga con efectivo al repartidor al recibir tu pedido!"
                        : "Pay with cash to the courier upon receiving your deliverable package!"}
                    </p>
                    <span className="text-[15px] uppercase opacity-75 font-mono">
                      {lang === "ES" ? "Cero comisiones de intermediario" : "Zero booking or transaction fees"}
                    </span>
                  </div>
                )}
              </div>

              {generalError && (
                <div className="bg-[#fb3a2f]/10 border-2 border-[#fb3a2f] text-[#fb3a2f] p-4 rounded-2xl font-mono text-sm font-semibold">
                  ⚠️ {generalError}
                </div>
              )}

              {/* Checkout Placement Action Buttons */}
              <div className="flex items-center gap-4 mt-2">
                <button
                  type="button"
                  onClick={onCancel}
                  disabled={isPending}
                  className="flex-1 md:flex-initial h-14 flex items-center justify-center font-chunky text-[14px] uppercase font-extrabold tracking-widest px-6 rounded-2xl border-2 border-[#1d2c33] bg-white hover:bg-slate-50 cursor-pointer disabled:opacity-50"
                >
                  {lands.back}
                </button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isPending}
                  className="flex-1 h-14 bg-[#1d2c33] text-white border-2 border-black rounded-2xl flex items-center justify-center gap-2 font-chunky text-xs uppercase tracking-widest shadow-md hover:bg-[#1d2c33]/90 active:translate-y-0.5 cursor-pointer disabled:opacity-60"
                >
                  {isPending ? (
                    <span className="flex items-center gap-2 text-[15px]" style={{ fontSize: "15px" }}>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {lands.place}
                    </span>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-[#ffd11a]" />
                      <span className="text-[15px]" style={{ fontSize: "15px" }}>{lands.order}</span>
                    </>
                  )}
                </motion.button>
              </div>

            </form>

            {/* Right Column: Case brief description order review */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-4">
              
              {/* Box 3: Cart overview brief list */}
              <div className="bg-white border-2 border-[#1d2c33] rounded-[2rem] p-5 shadow-sm">
                <h3 className="font-chunky text-[16px] uppercase font-extrabold border-b border-[#1d2c33]/15 pb-2.5 mb-3 text-[#1d2c33]">
                  {lands.summary}
                </h3>

                <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
                  {cart.map((item, index) => (
                    <div key={item.id} className="flex justify-between items-center gap-3 text-[13px] leading-tight">
                      <div className="min-w-0 flex-1">
                        <span className="font-chunky uppercase text-[16px] text-[#1d2c33] block truncate">
                          {item.name}
                        </span>
                        <span className="text-[13px] opacity-65 font-mono">Qty {item.quantity}</span>
                      </div>
                      <div 
                        className="font-mono font-bold text-[#1d2c33] shrink-0"
                        style={{ fontSize: index === 0 ? "0.9375rem" : index === 1 ? "0.875rem" : "0.8125rem" }}
                      >
                        {item.currency || "$"}{(item.price * item.quantity).toFixed((item.price * item.quantity) % 1 === 0 ? 0 : 2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t-2 border-dashed border-[#1d2c33]/15 pt-3 mt-3 flex flex-col gap-2 font-medium">
                  {/* Coupon section removed */}

                  {isCouponApplied && (
                    <div className="text-[12px] font-chunky text-green-600 bg-green-50 border border-green-200 p-2 rounded-xl flex justify-between items-center mb-1">
                      <span>🎟️ CODE SKATECHILL ACTIVE (15% OFF)</span>
                      <span className="font-black">-{cartCurrency}{promoDiscount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-sans text-[16px]">
                    <span className="opacity-70 text-[16px]">{lands.sub}</span>
                    <span className="font-mono font-bold text-[16px]">
                      {subtotal === 0 ? "FREE" : `${cartCurrency}${subtotal.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between font-sans text-[16px]">
                    <span className="opacity-70 text-[16px]">{lands.sh}</span>
                    <span className="font-mono font-bold text-green-600 text-[16px]">
                      FREE
                    </span>
                  </div>

                  <div className="h-0.5 bg-[#1d2c33]/15 my-1" />

                  <div className="flex justify-between font-chunky text-[18px] uppercase font-black">
                    <span className="text-[18px]">{lands.total}</span>
                    <span className="text-[18px]">{cartCurrency}{finalTotal.toFixed(2)}</span>
                  </div>
                </div>

              </div>

            </div>

          </motion.div>
        ) : (
          
          /* Order success splash screen layout */
          <motion.div
            key="success-card"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white border-2 border-[#1d2c33] rounded-[2.5rem] p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-[0_4px_24px_rgba(29,44,51,0.08)] mt-8"
          >
            {/* Animated Confetti Check Block */}
            <div className="relative w-24 h-24 bg-[#52ebd1] rounded-full flex items-center justify-center border-2 border-[#1d2c33] mx-auto mb-6 shadow-md">
              <Check className="w-12 h-12 text-[#1d2c33]" strokeWidth="4" />
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 15, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -top-1 -right-1 bg-amber-300 p-1.5 rounded-full border-2 border-[#1d2c33]"
              >
                <Sparkles className="w-5 h-5 text-[#1D2C33]" />
              </motion.div>
            </div>

            <h1 className="font-chunky text-base sm:text-2xl font-black uppercase text-[#1d2c33] leading-snug mb-4">
              {lands.thanks}
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#1d2c33]/85 leading-relaxed mb-6 max-w-md mx-auto font-semibold" style={{ fontSize: "14px" }}>
              {lands.shipmentEst}
            </p>

            {/* Quick Dispatch summary */}
            <div className="bg-amber-100/40 border-2 border-dashed border-[#1d2c33]/20 rounded-2xl p-4 mb-6 text-left max-w-md mx-auto flex flex-col gap-2">
              <div className="grid grid-cols-3 font-chunky text-[14px] uppercase font-bold tracking-wider opacity-60">
                <span className="text-[14px]">{lang === "ES" ? "DETALLES DEL JEFE" : "BOSS DETAILS"}</span>
                <span className="col-span-2 text-[14px]">{lang === "ES" ? "Dirección de Destino de Envío" : "Shipping Destination Address"}</span>
              </div>
              <div className="grid grid-cols-3 font-mono text-[14px] font-semibold text-[#1d2c33]">
                <span className="truncate pr-1 text-[14px]">{name}</span>
                <span className="col-span-2 text-[14px] leading-tight text-slate-700">{address}, {city}</span>
              </div>
            </div>

            {/* WhatsApp Integration Status Box */}
            {(() => {
              const hasApi = whatsAppApiUsed === "Twilio" || whatsAppApiUsed === "Meta Cloud API";
              const bothSucceeded = hasApi && customerSent && adminSent;
              const isSimulated = !hasApi;
              
              // Colors based on status
              let boxBg = "bg-green-50/70";
              let boxBorder = "border-[#16a34a]";
              let headerText = "text-[#15803d]";
              let subText = "text-[#166534]";
              
              if (hasApi && (!customerSent || !adminSent)) {
                // One or both failed
                boxBg = "bg-amber-50/85";
                boxBorder = "border-amber-500";
                headerText = "text-amber-800";
                subText = "text-amber-900";
              } else if (isSimulated) {
                // Simulation
                boxBg = "bg-sky-50/75";
                boxBorder = "border-sky-500";
                headerText = "text-sky-800";
                subText = "text-sky-950";
              }

              return (
                <div className={`${boxBg} border-2 ${boxBorder} rounded-[2rem] p-5 mb-8 max-w-md mx-auto text-left flex flex-col gap-3 transition-colors duration-300`}>
                  <div className="flex items-center gap-3 border-b border-black/10 pb-2 mb-1">
                    <span className="text-2xl">📲</span>
                    <div>
                      <h4 className={`font-chunky text-[13px] uppercase font-extrabold ${headerText}`}>
                        {lang === "ES" ? "DETALLES DE WHATSAPP" : "WHATSAPP DETAILS"}
                      </h4>
                      <p className="text-[10px] font-mono opacity-80 leading-none mt-0.5">
                        {hasApi
                          ? (bothSucceeded 
                             ? (lang === "ES" ? `ENTREGADO CON ÉXITO (${whatsAppApiUsed})` : `DELIVERED SUCCESSFULLY (${whatsAppApiUsed})`)
                             : (lang === "ES" ? `ATENCIÓN: REVISAR INTEGRACIÓN (${whatsAppApiUsed})` : `ATTENTION: CHECK INTEGRATION (${whatsAppApiUsed})`)
                            )
                          : (lang === "ES" ? "MODO SIMULACIÓN ACTIVADO (SIN API KEYS)" : "SIMULATION MODE ACTIVE (NO API KEYS)")
                        }
                      </p>
                    </div>
                  </div>

                  <div className={`text-[12px] font-sans font-medium ${subText} leading-relaxed flex flex-col gap-2`}>
                    {/* Customer Status */}
                    <p>
                      <strong className="font-bold">{lang === "ES" ? "Estatus del Cliente:" : "Customer Status:"}</strong>{" "}
                      {isSimulated ? (
                        <span className="text-sky-700">
                          {lang === "ES" 
                            ? "Simulado. Listo para enviar manualmente usando el botón verde abajo." 
                            : "Simulated. Ready to dispatch manually using the green button below."}
                        </span>
                      ) : customerSent ? (
                        <span className="text-green-700 font-semibold">
                          ✅ {lang === "ES" ? "Enviado con éxito" : "Dispatched successfully"}
                        </span>
                      ) : (
                        <span className="text-amber-700 font-semibold block mt-0.5">
                          ❌ {lang === "ES" ? "No se pudo entregar automático." : "Could not deliver automatically."}
                          <span className="font-normal block text-[11px] opacity-90 leading-tight mt-1 bg-white/50 p-2 rounded-lg border border-amber-200">
                            💡 {lang === "ES" 
                              ? "Nota de WhatsApp: En cuentas sandbox o de prueba, el cliente debe registrarse primero o responder en las últimas 24 horas. ¡Utiliza el botón verde abajo para enviar el mensaje instantáneo!" 
                              : "WhatsApp rule: For trial or sandbox accounts, the customer must opt-in first or open a 24h session. Use the green button below to dispatch instantly!"}
                          </span>
                        </span>
                      )}
                    </p>

                    {/* Admin Status */}
                    <p>
                      <strong className="font-bold">{lang === "ES" ? "Estatus del Administrador:" : "Admin Status:"}</strong>{" "}
                      {isSimulated ? (
                        <span className="text-sky-700">
                          {lang === "ES" 
                            ? "Simulado. Listo para alertar usando el botón oscuro abajo." 
                            : "Simulated. Ready to alert using the dark button below."}
                        </span>
                      ) : adminSent ? (
                        <span className="text-green-700 font-semibold">
                          ✅ {lang === "ES" ? "Notificado con éxito" : "Notified successfully"}
                        </span>
                      ) : (
                        <span className="text-amber-700 font-semibold block mt-0.5">
                          ❌ {lang === "ES" ? "Fallo en auto-notificación." : "Auto-notification failed."}
                          <span className="font-normal block text-[11px] opacity-90 leading-tight mt-1 bg-white/50 p-2 rounded-lg border border-amber-200">
                            💡 {lang === "ES"
                              ? "Verifica si el número de administrador ADMIN_WHATSAPP_NUMBER está configurado y habilitado. ¡Presiona el botón oscuro abajo para enviar la alerta!"
                              : "Check if ADMIN_WHATSAPP_NUMBER env variable is configured. Press the dark button below to dispatch manually!"}
                          </span>
                        </span>
                      )}
                    </p>

                    {/* Access Denied Warning Helper */}
                    {whatsappLogs.some(log => log.includes("131005") || log.includes("190") || log.toLowerCase().includes("access denied") || log.toLowerCase().includes("token") || log.toLowerCase().includes("permission") || log.toLowerCase().includes("auth")) && (
                      <div className="mt-3 p-3 bg-red-50 border-2 border-red-200 rounded-xl text-xs text-red-800 space-y-2.5 shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
                        <p className="font-bold border-b border-red-200 pb-1 text-sm flex items-center gap-1.5">
                          🔑 <span>{lang === "ES" ? "Problema de Acceso o Verificación de Meta:" : "Meta Access or Verification Issue:"}</span>
                        </p>
                        
                        <div className="space-y-1">
                          <p className="font-semibold text-red-900">
                            1. {lang === "ES" ? "Restricción de Sandbox (Número no verificado):" : "Sandbox Recipient Restriction:"}
                          </p>
                          <p className="opacity-90 leading-relaxed pl-3 font-mono text-[10.5px]">
                            {lang === "ES" 
                              ? "Si estás usando una cuenta de prueba/sandbox de WhatsApp, Meta SÓLO te permite enviar mensajes a números que hayas verificado explícitamente en tu panel de desarrollador de Meta (sección de WhatsApp -> Configuración de la API -> lista de números autorizados). ¡Asegúrate de agregar tu número receptor antes de probar!"
                              : "If you are using a WhatsApp Test/Sandbox account, Meta ONLY permits sending messages to phone numbers that you have explicitly verified in your Meta Developer Console (WhatsApp -> API Setup -> authorized recipient list). Make sure to add your receiver number before testing!"}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <p className="font-semibold text-red-900">
                            2. {lang === "ES" ? "Token de acceso expirado o inválido:" : "Expired or Invalid Access Token:"}
                          </p>
                          <p className="opacity-90 leading-relaxed pl-3 font-mono text-[10.5px]">
                            {lang === "ES" 
                              ? "El WHATSAPP_API_TOKEN temporal de Meta expira cada 24 horas. Genera un token nuevo o permanente en la sección WhatsApp -> Setup de tu Meta Developer Console, y actualízalo en el menú de Configuración de AI Studio."
                              : "Your temporary WHATSAPP_API_TOKEN expires every 24 hours. Generate a fresh or permanent token under WhatsApp -> Setup in your Meta Developer Console, and update it in your AI Studio settings."}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Error logs collapse */}
                    {whatsappLogs.length > 0 && (
                      <div className="mt-2 border-t border-black/5 pt-2">
                        <details className="cursor-pointer group">
                          <summary className="text-[11px] font-mono font-bold opacity-75 hover:opacity-100 flex justify-between items-center select-none">
                            <span>🛠️ {lang === "ES" ? "Ver detalles técnicos del error" : "Show technical error logs"}</span>
                            <span className="transition-transform group-open:rotate-180">▼</span>
                          </summary>
                          <div className="mt-2 p-2.5 bg-black/5 rounded-xl font-mono text-[10px] break-all max-h-32 overflow-y-auto leading-tight opacity-90 border border-black/5">
                            {whatsappLogs.map((log, i) => (
                              <div key={i} className="mb-1 last:mb-0 text-red-700 font-semibold">
                                {log}
                              </div>
                            ))}
                          </div>
                        </details>
                      </div>
                    )}
                  </div>

                  {/* Direct WhatsApp Fallback/Actions buttons */}
                  <div className="flex flex-col gap-2 mt-2 pt-1 border-t border-black/5">
                    <p className="text-[10px] font-chunky text-slate-500 uppercase tracking-wide text-center">
                      {lang === "ES" ? "🚀 ENVIAR MENSAJES INSTANTÁNEOS CON 1 CLICK" : "🚀 ONE-CLICK INSTANT DISPATCH"}
                    </p>
                    <div className="grid grid-cols-2 gap-2 font-mono">
                      {customerWebhookLink && (
                        <a
                          href={customerWebhookLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white text-[12px] font-bold py-3 px-2 rounded-xl hover:bg-[#20ba5a] active:scale-[0.98] transition shadow-sm text-center"
                        >
                          💬 {lang === "ES" ? "Enviar Cliente" : "Send Customer"}
                        </a>
                      )}
                      {adminWebhookLink && (
                        <a
                          href={adminWebhookLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-center gap-1.5 bg-[#075e54] text-white text-[12px] font-bold py-3 px-2 rounded-xl hover:bg-[#034e45] active:scale-[0.98] transition shadow-sm text-center"
                        >
                          🚨 {lang === "ES" ? "Alerta Admin" : "Alert Admin"}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}

            <button
              onClick={handleFinalSuccessOk}
              className="w-full sm:w-auto bg-[#1d2c33] text-white font-chunky text-xs uppercase tracking-widest px-10 py-4 rounded-xl hover:opacity-90 active:scale-[0.98] transition cursor-pointer"
            >
              <span className="text-[14px]" style={{ fontSize: "0.875rem" }}>{lands.backToHome}</span>
            </button>
          </motion.div>

        )}
      </AnimatePresence>

    </div>
  );
}
