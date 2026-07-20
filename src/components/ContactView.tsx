/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Mail, MapPin, MessageSquare, Check, Sparkles, Send } from "lucide-react";

interface ContactViewProps {
  onBack: () => void;
  lang: "EN" | "ES";
}

const NLS = {
  EN: {
    title: "GET IN TOUCH",
    sub: "We'd love to hear from you. Send us a message or connect via WhatsApp!",
    back: "Back to Home",
    nameLabel: "Name",
    emailLabel: "E-mail",
    cellLabel: "WHATSAPP NUMBER",
    msgLabel: "Message",
    submitBtn: "Submit",
    sendingBtn: "Sending...",
    successMsg: "Message sent successfully! We'll get back to you soon.",
    whatsappTitle: "WhatsApp - Quick Reply",
    whatsappDesc: "Do you prefer an immediate response? Write to us directly via WhatsApp.",
    whatsappBtn: "Open WhatsApp",
    phoneTitle: "Phone",
    emailTitle: "Email",
    locTitle: "Location",
    locVal1: "Santiago, Rep. Dom.",
    locVal2: ""
  },
  ES: {
    title: "PONTE EN CONTACTO",
    sub: "Nos encantaría saber de ti. ¡Envíanos un mensaje o conéctate por WhatsApp!",
    back: "Volver al Inicio",
    nameLabel: "Nombre",
    emailLabel: "CORREO ELECTRONICO",
    cellLabel: "NUMERO DE WHATSAPP",
    msgLabel: "Mensaje",
    submitBtn: "Enviar",
    sendingBtn: "Enviando...",
    successMsg: "¡Mensaje enviado con éxito! Te responderemos pronto.",
    whatsappTitle: "WhatsApp - Respuesta Rápida",
    whatsappDesc: "¿Prefieres una respuesta inmediata? Escríbenos directamente por WhatsApp.",
    whatsappBtn: "Abrir WhatsApp",
    phoneTitle: "Teléfono",
    emailTitle: "Correo Electrónico",
    locTitle: "Ubicación",
    locVal1: "Santiago, Rep. Dom.",
    locVal2: ""
  }
};

export default function ContactView({ onBack, lang }: ContactViewProps) {
  const nls = NLS[lang] || NLS.EN;
  
  // WhatsApp Integration Response States
  const [whatsAppApiUsed, setWhatsAppApiUsed] = useState("None (Simulated)");
  const [customerSent, setCustomerSent] = useState(false);
  const [adminSent, setAdminSent] = useState(false);
  const [whatsappLogs, setWhatsappLogs] = useState<string[]>([]);
  const [customerWebhookLink, setCustomerWebhookLink] = useState("");
  const [adminWebhookLink, setAdminWebhookLink] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cellular: "",
    message: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [generalError, setGeneralError] = useState<string | null>(null);

  const validatePhone = (value: string): boolean => {
    if (!value.trim()) {
      setPhoneError(lang === "ES" ? "El número es obligatorio." : "Phone number is required.");
      return false;
    }
    // Strict pattern matching digits, spaces, hyphens, plus sign, and parentheses
    const isValidChar = /^[+0-9\s()\-]*$/.test(value);
    if (!isValidChar) {
      setPhoneError(lang === "ES" ? "El número contiene caracteres no válidos." : "Invalid characters in phone number.");
      return false;
    }
    const cleanNum = value.replace(/\D/g, "");
    if (cleanNum.length < 7 || cleanNum.length > 15) {
      setPhoneError(lang === "ES" ? "Debe tener entre 7 y 15 dígitos." : "Must have between 7 and 15 digits.");
      return false;
    }
    setPhoneError(null);
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "cellular") {
      const filtered = value.replace(/[^0-9+\s()\-]/g, "");
      setFormData((prev) => ({ ...prev, [name]: filtered }));
      validatePhone(filtered);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (!formData.name || !formData.cellular || !formData.message) {
      setGeneralError(lang === "ES" ? "Por favor completa todos los campos requeridos." : "Please fill out all required fields.");
      return;
    }

    if (!validatePhone(formData.cellular)) {
      setGeneralError(lang === "ES" ? "Por favor ingresa un número de WhatsApp válido." : "Please enter a valid WhatsApp number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-contact-whatsapp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          cellular: formData.cellular,
          message: formData.message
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
        
        setIsSuccess(true);
      } else {
        const errText = await response.text();
        console.warn("WhatsApp Contact Notification error:", errText);
        setWhatsappLogs([`HTTP ${response.status}: ${errText}`]);
        setGeneralError(lang === "ES" ? `Fallo del servidor: ${errText}` : `Server failed: ${errText}`);
      }
    } catch (err: any) {
      console.error("Failed to call WhatsApp server route:", err);
      setGeneralError(err.message || "Network Error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    // Open WhatsApp link with preset message
    const phone = "19178217849";
    const text = encodeURIComponent(
      lang === "ES"
        ? "¡Hola Certeza Comercial! Me gustaría tener información sobre Chillo."
        : "Hello Certeza Comercial! I would like to get more information about Chillo."
    );
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-6 z-20 relative text-[#1d2c33]">
      
      {/* Page Title & Go Back */}
      <div className="border-b-2 border-[#1d2c33] pb-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-chunky text-2xl sm:text-4xl font-black uppercase tracking-tight flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-[#fb3a2f]" />
            {nls.title}
          </h1>
          <p className="text-sm font-medium opacity-75 mt-1">{nls.sub}</p>
        </div>
        <button
          onClick={onBack}
          className="font-chunky text-xs font-bold uppercase tracking-widest text-[#1d2c33] hover:opacity-60 transition border-2 border-[#1d2c33] px-4 py-2 rounded-full bg-white/40 shadow-sm"
        >
          ← {nls.back}
        </button>
      </div>

      {/* Main Two-Column Layout just like mockup */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Form with pale light gray bg */}
        <div className="lg:col-span-7 bg-[#f7f6f5] border-2 border-[#1d2c33] rounded-3xl p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(29,44,51,1)]">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center justify-center py-6 text-center text-emerald-800"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center mb-4">
                  <Check className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-chunky text-lg font-bold uppercase tracking-widest mb-2 text-[#1d2c33]">
                  {lang === "ES" ? "¡MENSAJE ENVIADO!" : "MESSAGE SENT!"}
                </h3>
                <p className="max-w-md text-sm font-semibold text-[#1d2c33]/85 mb-6">{nls.successMsg}</p>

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
                    boxBg = "bg-amber-50/85";
                    boxBorder = "border-amber-500";
                    headerText = "text-amber-800";
                    subText = "text-amber-900";
                  } else if (isSimulated) {
                    boxBg = "bg-sky-50/75";
                    boxBorder = "border-sky-500";
                    headerText = "text-sky-800";
                    subText = "text-sky-950";
                  }

                  return (
                    <div className={`${boxBg} border-2 ${boxBorder} rounded-2xl p-5 mb-6 w-full max-w-md text-left flex flex-col gap-3 transition-colors duration-300 border-dashed`}>
                      <div className="flex items-center gap-3 border-b border-black/10 pb-2 mb-1">
                        <span className="text-2xl">📲</span>
                        <div>
                          <h4 className={`font-chunky text-[13px] uppercase font-extrabold ${headerText}`}>
                            {lang === "ES" ? "ESTATUS DE WHATSAPP" : "WHATSAPP STATUS"}
                          </h4>
                          <p className="text-[10px] font-mono opacity-80 leading-none mt-0.5">
                            {hasApi
                              ? (bothSucceeded 
                                 ? (lang === "ES" ? `ENTREGADO CON ÉXITO (${whatsAppApiUsed})` : `DELIVERED SUCCESSFULLY (${whatsAppApiUsed})`)
                                 : (lang === "ES" ? `ATENCIÓN: REVISAR INTEGRACIÓN (${whatsAppApiUsed})` : `ATTENTION: CHECK INTEGRATION (${whatsAppApiUsed})`)
                                )
                              : (lang === "ES" ? "MODO SIMULACIÓN (SIN API KEYS)" : "SIMULATION MODE (NO API KEYS)")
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
                                  ? "Nota de WhatsApp: El cliente debe registrarse primero o responder en las últimas 24 horas si usa cuentas de prueba. ¡Utiliza el botón verde abajo para enviar el mensaje instantáneo!" 
                                  : "WhatsApp rule: Customer must opt-in first or reply in the last 24 hours if using sandbox. Use the green button below to dispatch instantly!"}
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
                                  ? "Verifica si ADMIN_WHATSAPP_NUMBER está configurado. ¡Presiona el botón oscuro abajo para enviar la alerta!"
                                  : "Check if ADMIN_WHATSAPP_NUMBER env variable is configured. Press the dark button below to dispatch!"}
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
                                  ? "Si estás usando una cuenta de prueba de WhatsApp, Meta SÓLO permite enviar mensajes a números verificados en tu panel de desarrollador de Meta (sección de WhatsApp -> Configuración de la API -> lista de números autorizados)."
                                  : "If you are using a WhatsApp Test/Sandbox account, Meta ONLY permits sending messages to verified numbers in your developer console."}
                              </p>
                            </div>

                            <div className="space-y-1">
                              <p className="font-semibold text-red-900">
                                2. {lang === "ES" ? "Token de acceso expirado o inválido:" : "Expired or Invalid Access Token:"}
                              </p>
                              <p className="opacity-90 leading-relaxed pl-3 font-mono text-[10.5px]">
                                {lang === "ES" 
                                  ? "Tu token de Meta temporal expira cada 24 horas. Genera un token nuevo o permanente en tu Meta Developer Console y actualízalo en Configuración de AI Studio."
                                  : "Your temporary WHATSAPP_API_TOKEN expires every 24 hours. Generate a fresh or permanent token under WhatsApp -> Setup."}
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
                              className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white text-[11px] font-bold py-2.5 px-2 rounded-xl hover:bg-[#20ba5a] active:scale-[0.98] transition shadow-sm text-center"
                            >
                              💬 {lang === "ES" ? "Enviar Cliente" : "Send Customer"}
                            </a>
                          )}
                          {adminWebhookLink && (
                            <a
                              href={adminWebhookLink}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center justify-center gap-1.5 bg-[#075e54] text-white text-[11px] font-bold py-2.5 px-2 rounded-xl hover:bg-[#034e45] active:scale-[0.98] transition shadow-sm text-center"
                            >
                              🚨 {lang === "ES" ? "Alerta Admin" : "Alert Admin"}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                {/* Return button */}
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      name: "",
                      email: "",
                      cellular: "",
                      message: ""
                    });
                    setWhatsappLogs([]);
                  }}
                  className="bg-[#1d2c33] text-white font-chunky text-xs uppercase tracking-widest px-8 py-3 rounded-xl hover:opacity-90 active:scale-[0.98] transition cursor-pointer"
                >
                  {lang === "ES" ? "Enviar otro mensaje" : "Send another message"}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-bold text-[#1d2c33] tracking-wide">
                    {nls.nameLabel} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={lang === "ES" ? "Tu nombre" : "Your name"}
                    className="w-full bg-white border-2 border-[#1d2c33] rounded-xl px-4 py-3 text-base text-[#1d2c33] focus:outline-none focus:ring-2 focus:ring-[#fb3a2f]/20 shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] transition-all font-sans"
                  />
                </div>

                {/* E-mail Input */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-bold text-[#1d2c33] tracking-wide">
                    {nls.emailLabel}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="example@domain.com"
                    className="w-full bg-white border-2 border-[#1d2c33] rounded-xl px-4 py-3 text-base text-[#1d2c33] focus:outline-none focus:ring-2 focus:ring-[#fb3a2f]/20 shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] transition-all font-sans"
                  />
                </div>

                {/* Cellular Input - REQUIRED WITH ASTERISK */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center">
                    <label htmlFor="cellular" className="text-sm font-bold text-[#1d2c33] tracking-wide">
                      {nls.cellLabel} <span className="text-red-500">*</span>
                    </label>
                    {phoneError && (
                      <span className="text-xs font-semibold text-[#fb3a2f] animate-flash">
                        {phoneError}
                      </span>
                    )}
                  </div>
                  <input
                    id="cellular"
                    name="cellular"
                    type="tel"
                    required
                    value={formData.cellular}
                    onChange={handleInputChange}
                    onBlur={(e) => validatePhone(e.target.value)}
                    placeholder="e.g. (849) 507-8318"
                    className={`w-full bg-white border-2 rounded-xl px-4 py-3 text-base text-[#1d2c33] focus:outline-none focus:ring-2 shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] transition-all font-sans ${
                      phoneError 
                        ? "border-[#fb3a2f] focus:ring-[#fb3a2f]/20" 
                        : "border-[#1d2c33] focus:ring-[#fb3a2f]/20"
                    }`}
                  />
                </div>

                {/* Message Textarea */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-bold text-[#1d2c33] tracking-wide">
                    {nls.msgLabel} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={lang === "ES" ? "Escribe tu mensaje aquí..." : "Write your message here..."}
                    className="w-full bg-white border-2 border-[#1d2c33] rounded-xl px-4 py-3 text-base text-[#1d2c33] focus:outline-none focus:ring-2 focus:ring-[#fb3a2f]/20 shadow-[2px_2px_0px_0px_rgba(29,44,51,1)] transition-all font-sans resize-y"
                  />
                </div>

                {generalError && (
                  <div className="bg-[#fb3a2f]/10 border-2 border-[#fb3a2f] text-[#fb3a2f] p-4 rounded-xl font-mono text-sm font-semibold shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
                    ⚠️ {generalError}
                  </div>
                )}

                {/* Submit button on bottom left styled exactly as mockup (blue solid block) */}
                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className={`${
                      isSubmitting 
                        ? "bg-[#ff6b00] hover:bg-[#e05300]" 
                        : "bg-[#0066ff] hover:bg-[#0052cc]"
                    } text-white px-8 py-3.5 rounded-xl font-chunky text-sm uppercase tracking-widest border-2 border-[#1d2c33] shadow-[4px_4px_0px_0px_rgba(29,44,51,1)] active:translate-y-0.5 transition cursor-pointer flex items-center gap-2`}
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? nls.sendingBtn : nls.submitBtn}
                  </motion.button>
                </div>
              </form>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: WhatsApp and Contact Info styled just like mockup */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Green WhatsApp Box with light bg & thin green borders */}
          <div className="border border-[#cbeed5] bg-[#eefcf4] rounded-3xl p-6 flex gap-4 shadow-sm items-start relative overflow-hidden group">
            {/* Soft decorative background circles */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-[#e5faed] rounded-full -z-10 group-hover:scale-110 transition duration-300" />
            
            {/* WhatsApp Logo Icon Wrapper */}
            <div className="shrink-0 w-12 h-12 rounded-full bg-[#25d366] flex items-center justify-center text-white border-2 border-[#1d2c33] shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
              <span className="font-bold text-xl">
                {/* Simple responsive custom WhatsApp SVG path inside a clean container */}
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24l.057-.001zM6.91 5.378c-.281-.63-.578-.642-.843-.653-.217-.009-.465-.009-.714-.009-.249 0-.654.093-.997.47-.343.377-1.31 1.28-1.31 3.12 0 1.84 1.341 3.616 1.528 3.866.187.25 2.637 4.025 6.39 5.65 3.118 1.35 3.75 1.08 4.498 1.01.748-.07 2.414-.984 2.757-1.928.343-.944.343-1.754.24-1.928-.103-.174-.38-.28-.797-.487-.417-.207-2.464-1.217-2.838-1.353-.374-.136-.648-.204-.922.207-.274.41-.1.797-.243 1.012-.143.215-.417.279-.834.072-.417-.207-1.76-.648-3.354-2.07-1.24-1.107-2.077-2.474-2.32-2.887-.243-.414-.026-.637.18-.842.186-.184.417-.486.625-.729.208-.242.277-.414.415-.69.139-.276.069-.517-.035-.724-.104-.207-.922-2.222-1.263-3.04z" />
                </svg>
              </span>
            </div>

            {/* Content text */}
            <div className="flex flex-col gap-3">
              <div>
                <h4 className="font-chunky text-base font-bold text-[#1d2c33] tracking-wide">
                  {nls.whatsappTitle}
                </h4>
                <p className="text-sm font-medium text-[#1d2c33]/80 mt-1 max-w-sm">
                  {nls.whatsappDesc}
                </p>
              </div>

              {/* Green click button */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsAppRedirect}
                className="bg-[#25d366] hover:bg-[#20ba5a] text-white border-2 border-[#1d2c33] px-5 py-2 rounded-xl font-chunky text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_rgba(29,44,51,1)] cursor-pointer text-center w-fit"
              >
                {nls.whatsappBtn}
              </motion.button>
            </div>
          </div>

          {/* Contact Cards below - structured with styled circles exactly as mockup */}
          <div className="flex flex-col gap-6 bg-[#fcfbfa]/60 border-2 border-[#1d2c33]/15 rounded-3xl p-6 sm:p-8">
            
            {/* Phone Entry */}
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-[#006600] flex items-center justify-center text-white border-2 border-[#1d2c33] shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
                <Phone className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-chunky text-xs uppercase tracking-wider text-black opacity-60">
                  {nls.phoneTitle}
                </span>
                <span className="font-sans text-base font-bold text-[#1d2c33] mt-0.5">
                  (917) 821-7849
                </span>
              </div>
            </div>

            {/* Email Entry */}
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-[#006600] flex items-center justify-center text-white border-2 border-[#1d2c33] shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-chunky text-xs uppercase tracking-wider text-black opacity-60">
                  {nls.emailTitle}
                </span>
                <span className="font-sans text-base font-bold text-[#1d2c33] mt-0.5 break-all select-all">
                  certezacomercial43@gmail.com
                </span>
              </div>
            </div>

            {/* Location Entry */}
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-11 h-11 rounded-full bg-[#006600] flex items-center justify-center text-white border-2 border-[#1d2c33] shadow-[2px_2px_0px_0px_rgba(29,44,51,1)]">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-chunky text-xs uppercase tracking-wider text-black opacity-60">
                  {nls.locTitle}
                </span>
                <span className="font-sans text-base font-bold text-[#1d2c33] mt-0.5 whitespace-pre-line">
                  {nls.locVal1}
                  {nls.locVal2 ? `\n${nls.locVal2}` : ""}
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
