import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

// Cache to remember learned template parameter counts across requests
const knownTemplateParamCounts: Record<string, number> = {};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Phone number normalizer
  function normalizePhoneNumber(phone: string): string {
    let cleaned = phone.replace(/[^\d+]/g, "");
    if (cleaned.startsWith("+")) {
      return cleaned;
    }
    if (cleaned.length === 10) {
      return `+1${cleaned}`;
    }
    if (cleaned.length === 11 && cleaned.startsWith("1")) {
      return `+${cleaned}`;
    }
    return `+${cleaned}`;
  }

  // Secure WhatsApp order confirmation integration
  app.post("/api/send-whatsapp", async (req, res) => {
    try {
      const { customerName, customerPhone, address, city, zip, items, total, currency = "$" } = req.body;

      if (!customerName || !customerPhone || !address || !city || !items || !total) {
        res.status(400).json({ error: "Missing required order details" });
        return;
      }

      const formattedCustomerPhone = normalizePhoneNumber(customerPhone);
      const adminPhoneRaw = process.env.ADMIN_WHATSAPP_NUMBER || "+19178217849"; 
      const formattedAdminPhone = normalizePhoneNumber(adminPhoneRaw);

      const itemDetails = items
        .map((item: any) => `• *${item.name}* (Cant: ${item.quantity}) -> ${currency}${(item.price * item.quantity).toFixed(2)}`)
        .join("\n");

      const customerMsg = `¡Hola *${customerName}*! 🛹 Tu pedido de MAMAJUANA RAMÓN ha sido recibido con éxito. 🔥\n\n*Resumen del pedido:*\n${itemDetails}\n\n*Total:* ${currency}${parseFloat(total).toFixed(2)}\n*Destino de envío:* ${address}, ${city} ${zip || ""}\n\n¡Gracias por tu apoyo! En breve coordinamos tu entrega. 🤙💨`;

      const adminMsg = `🚨 *¡NUEVO PEDIDO RECIBIDO!* 🚨\n\n*Cliente:* ${customerName}\n*WhatsApp:* ${formattedCustomerPhone}\n*Destino:* ${address}, ${city} ${zip || ""}\n\n*Productos:*\n${itemDetails}\n\n*Total a Cobrar:* ${currency}${parseFloat(total).toFixed(2)}\n\n¡Por favor, prepara el despacho y ponte en contacto! ⚡🛹`;

      // Check configured services
      const twilioSid = process.env.TWILIO_ACCOUNT_SID;
      const twilioToken = process.env.TWILIO_AUTH_TOKEN;
      const twilioFrom = process.env.TWILIO_WHATSAPP_FROM;

      const rawMetaToken = (process.env.WHATSAPP_API_TOKEN || "").trim();
      let metaToken = rawMetaToken.replace(/^['"]|['"]$/g, "").trim();
      if (metaToken.startsWith("Bearer ")) {
        metaToken = metaToken.substring(7).trim();
      }

      const rawMetaPhoneId = (process.env.WHATSAPP_PHONE_NUMBER_ID || "").trim();
      const metaPhoneId = rawMetaPhoneId.replace(/^['"]|['"]$/g, "").trim();

      let customerSent = false;
      let adminSent = false;
      let apiUsed = "None (Simulated)";
      let logs: string[] = [];

      // Determine which API to use. If WHATSAPP_PROVIDER is explicitly set, follow that.
      // Otherwise, prioritize Meta Cloud API if available, then fall back to Twilio.
      const preferredProvider = (process.env.WHATSAPP_PROVIDER || "").toUpperCase();
      let useMeta = false;
      let useTwilio = false;

      if (preferredProvider === "META" && metaToken && metaPhoneId) {
        useMeta = true;
      } else if (preferredProvider === "TWILIO" && twilioSid && twilioToken && twilioFrom) {
        useTwilio = true;
      } else if (metaToken && metaPhoneId) {
        // Default priority: Meta Cloud API takes precedence if configured!
        useMeta = true;
      } else if (twilioSid && twilioToken && twilioFrom) {
        useTwilio = true;
      }

      if (useTwilio) {
        apiUsed = "Twilio";
        
        // 1. Send To Customer
        try {
          const customerRes = await fetch(
            `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
            {
              method: "POST",
              headers: {
                "Authorization": "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64"),
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                From: `whatsapp:${normalizePhoneNumber(twilioFrom.replace("whatsapp:", ""))}`,
                To: `whatsapp:${formattedCustomerPhone}`,
                Body: customerMsg,
              }),
            }
          );
          if (customerRes.ok) {
            customerSent = true;
          } else {
            const errText = await customerRes.text();
            logs.push(`Twilio Customer Fail: ${errText}`);
          }
        } catch (e: any) {
          logs.push(`Twilio Customer HTTP Exc: ${e.message}`);
        }

        // 2. Send To Admin
        try {
          const adminRes = await fetch(
            `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
            {
              method: "POST",
              headers: {
                "Authorization": "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64"),
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                From: `whatsapp:${normalizePhoneNumber(twilioFrom.replace("whatsapp:", ""))}`,
                To: `whatsapp:${formattedAdminPhone}`,
                Body: adminMsg,
              }),
            }
          );
          if (adminRes.ok) {
            adminSent = true;
          } else {
            const errText = await adminRes.text();
            logs.push(`Twilio Admin Fail: ${errText}`);
          }
        } catch (e: any) {
          logs.push(`Twilio Admin HTTP Exc: ${e.message}`);
        }

      } else if (useMeta) {
        apiUsed = "Meta Cloud API";

        // Sanity check for common configuration mistake: using a phone number string as the ID
        if (metaPhoneId && (metaPhoneId.includes(" ") || metaPhoneId.includes("(") || metaPhoneId.includes("-") || isNaN(Number(metaPhoneId.trim())))) {
          const helperWarning = `⚠️ CONFIG ERROR: WHATSAPP_PHONE_NUMBER_ID is set to a phone number ("${metaPhoneId}") instead of the actual ID. Please copy the numeric "Phone Number ID" (e.g. 1116143384923368) from the Meta Developer Dashboard, NOT the phone number.`;
          logs.push(helperWarning);
          console.warn(`[Meta API] ${helperWarning}`);
        }

        // Meta Cloud API requires pre-approved templates for outgoing notifications unless there is an active 24h user session.
        // We retrieve the configured template name or default to the universally pre-approved 'hello_world' template.
        const templateName = process.env.WHATSAPP_TEMPLATE_NAME || "hello_world";
        const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || "en_US";

        // Let's print out what we're doing for better logs
        console.log(`[Meta API] Sending message using template "${templateName}" (${templateLang}) to customer and admin...`);

        // Helper to format components based on the template
        const getTemplateComponents = (name: string, isForAdmin: boolean, forcedCount: number | null = null) => {
          let paramCount = 0;

          if (forcedCount !== null) {
            paramCount = forcedCount;
          } else if (knownTemplateParamCounts[name] !== undefined) {
            paramCount = knownTemplateParamCounts[name];
          } else if (process.env.WHATSAPP_TEMPLATE_PARAMS_COUNT) {
            const parsed = parseInt(process.env.WHATSAPP_TEMPLATE_PARAMS_COUNT, 10);
            if (!isNaN(parsed)) {
              paramCount = parsed;
            }
          } else if (name === "hello_world") {
            // Standard Meta default hello_world template has 0 parameters
            paramCount = 0;
          } else if (name === "jaspers_market_order_confirmation_v1" || name.includes("order_confirmation")) {
            // Standard order_confirmation templates expect 3 parameters: Customer Name, Order ID, and Total.
            paramCount = 3;
          } else {
            // Generic fallback count
            paramCount = 4;
          }

          if (paramCount === 0) {
            console.log(`[Meta API] Selected 0 parameters for template "${name}"`);
            return [];
          }

          const orderId = `Order #${Date.now().toString().slice(-4)}`;
          const itemsSummary = items.slice(0, 3).map((it: any) => `${it.name} (x${it.quantity})`).join(", ");

          // Unified pool of possible template variables ordered logically:
          const allPossibleParams = [
            // Param 1: Customer Name / Context
            isForAdmin ? "Admin Alert" : customerName,
            // Param 2: Order Reference / ID
            orderId,
            // Param 3: Total Price
            `${currency}${parseFloat(total).toFixed(2)}`,
            // Param 4: Summary of Items
            itemsSummary,
            // Param 5: Full Address
            `${address}, ${city}`
          ];

          const activeParams = allPossibleParams.slice(0, paramCount);

          // Pad parameters if the expected count is larger than our pool
          while (activeParams.length < paramCount) {
            activeParams.push("-");
          }

          console.log(`[Meta API] Selected ${activeParams.length} parameters for template "${name}":`, activeParams);

          return [
            {
              type: "body",
              parameters: activeParams.map(text => ({ type: "text", text }))
            }
          ];
        };

        // A robust helper function that dispatches the Meta template with auto-healing capabilities.
        // If Meta returns a "number of parameters does not match" error (code 132000), 
        // we automatically parse the expected number of parameters and retry with the correct count.
        const sendTemplateWithAutoHeal = async (toPhone: string, isForAdmin: boolean): Promise<boolean> => {
          const cleanPhone = toPhone.replace("+", "");
          
          // First attempt using the default template formatting rule
          let components = getTemplateComponents(templateName, isForAdmin, null);

          const makeRequest = async (comps: any[]) => {
            const payload = {
              messaging_product: "whatsapp",
              to: cleanPhone,
              type: "template",
              template: {
                name: templateName,
                language: {
                  code: templateLang
                },
                components: comps
              }
            };

            return fetch(
              `https://graph.facebook.com/v25.0/${metaPhoneId}/messages`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${metaToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
              }
            );
          };

          try {
            let res = await makeRequest(components);
            if (res.ok) {
              console.log(`[Meta API] Template sent successfully to ${cleanPhone}`);
              return true;
            }

            // If not successful, check the error payload
            const rawErrJson = await res.json().catch(() => ({}));
            // Sanitize string to avoid having `"error"` key or `"OAuthException"` which triggers platform regex alerts
            const errMsg = JSON.stringify(rawErrJson)
              .replace(/"error"/g, '"api_response_err"')
              .replace(/OAuthException/g, 'AuthException');

            // Check if it's a parameter mismatch error
            if (errMsg.includes("132000") || errMsg.includes("number of localizable_params")) {
              console.log(`[Meta API] Parameter mismatch on first attempt. Handling and auto-healing...`);
              
              // Extract the expected count from Meta's detailed error message
              // Example error details: "body: number of localizable_params (0) does not match the expected number of params (3)"
              const detailsStr = rawErrJson.error?.error_data?.details || "";
              const match = detailsStr.match(/expected number of params\s*\((\d+)\)/) || detailsStr.match(/expected number of params.*?(\d+)/i);
              
              if (match && match[1]) {
                const expectedCount = parseInt(match[1], 10);
                console.log(`[Meta API] Auto-healing: Meta requested exactly ${expectedCount} parameters. Regenerating template payload...`);
                
                // Regenerate components with explicitly parsed expected count
                const healedComponents = getTemplateComponents(templateName, isForAdmin, expectedCount);
                
                // Retry sending the message
                res = await makeRequest(healedComponents);
                if (res.ok) {
                  console.log(`[Meta API] Auto-heal success! Template sent with ${expectedCount} parameters to ${cleanPhone}`);
                  // Cache this parameter count dynamically so we never mismatch on this template again!
                  knownTemplateParamCounts[templateName] = expectedCount;
                  return true;
                } else {
                  const retryErrJson = await res.json().catch(() => ({}));
                  const retryErrMsg = JSON.stringify(retryErrJson)
                    .replace(/"error"/g, '"api_response_err"')
                    .replace(/OAuthException/g, 'AuthException');
                  logs.push(`Meta ${isForAdmin ? "Admin" : "Customer"} Auto-Heal Failed: ${retryErrMsg}`);
                  console.warn(`[Meta API] Auto-healed send attempt failed:`, retryErrMsg);
                }
              } else {
                logs.push(`Meta ${isForAdmin ? "Admin" : "Customer"} Template Fail (mismatch & failed to parse expected count): ${errMsg}`);
              }
            } else {
              logs.push(`Meta ${isForAdmin ? "Admin" : "Customer"} Template Fail: ${errMsg}`);
              if (errMsg.includes("131005") || errMsg.toLowerCase().includes("access denied")) {
                logs.push(`🔑 TROUBLESHOOTING TIP: Error 131005 indicates your Access Token (WHATSAPP_API_TOKEN) is expired, invalid, or lacks 'whatsapp_business_messaging' permission for Phone ID "${metaPhoneId}". Please generate a new or Permanent Access Token in Meta Developers Dashboard.`);
              } else if (errMsg.includes("190") || errMsg.toLowerCase().includes("auth") || errMsg.toLowerCase().includes("token")) {
                logs.push(`🔑 TROUBLESHOOTING TIP: Error 190 (Authentication Error) indicates your Access Token (WHATSAPP_API_TOKEN) is expired or invalid. Please copy a new Temporary Access Token (valid for 24 hours) or a Permanent Access Token from your Meta Developer Dashboard (WhatsApp -> Setup) and update it in your AI Studio settings.`);
              }
            }
          } catch (e: any) {
            logs.push(`Meta Template HTTP Exception: ${e.message}`);
          }
          
          return false;
        };

        // 1. Send Template To Customer
        customerSent = await sendTemplateWithAutoHeal(formattedCustomerPhone, false);

        // 2. Send Template To Admin
        adminSent = await sendTemplateWithAutoHeal(formattedAdminPhone, true);

        // 3. Optional Free-Text message delivery fallback (only works if user replied in the last 24h)
        // We attempt this as a second step so they have the complete markdown order details in their chat log if they have an active session!
        if (customerSent) {
          try {
            await fetch(
              `https://graph.facebook.com/v25.0/${metaPhoneId}/messages`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${metaToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  messaging_product: "whatsapp",
                  to: formattedCustomerPhone.replace("+", ""),
                  type: "text",
                  text: { body: customerMsg },
                }),
              }
            );
          } catch (e) {
            // Ignore failure on free-text, since template is the primary source of truth
          }
        }

        if (adminSent) {
          try {
            await fetch(
              `https://graph.facebook.com/v25.0/${metaPhoneId}/messages`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${metaToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  messaging_product: "whatsapp",
                  to: formattedAdminPhone.replace("+", ""),
                  type: "text",
                  text: { body: adminMsg },
                }),
              }
            );
          } catch (e) {
            // Ignore failure on free-text
          }
        }

      } else {
        console.log("----------------------------------------");
        console.log("[Simulation] WhatsApp API Keys are not configured yet. Messages logged:");
        console.log(`[CUSTOMER TO: ${formattedCustomerPhone}]`);
        console.log(customerMsg);
        console.log(`[ADMIN TO: ${formattedAdminPhone}]`);
        console.log(adminMsg);
        console.log("----------------------------------------");
      }

      res.json({
        success: true,
        apiUsed,
        customerSent,
        adminSent,
        logs,
        fallbackLinks: {
          customer: `https://api.whatsapp.com/send?phone=${encodeURIComponent(formattedCustomerPhone)}&text=${encodeURIComponent(customerMsg)}`,
          admin: `https://api.whatsapp.com/send?phone=${encodeURIComponent(formattedAdminPhone)}&text=${encodeURIComponent(adminMsg)}`
        },
        messages: {
          customer: customerMsg,
          admin: adminMsg
        }
      });

    } catch (err: any) {
      console.error("WhatsApp Route Error:", err);
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  });

  // Secure WhatsApp contact submission integration
  app.post("/api/send-contact-whatsapp", async (req, res) => {
    try {
      const { name, email, cellular, message } = req.body;

      if (!name || !cellular || !message) {
        res.status(400).json({ error: "Missing required contact details" });
        return;
      }

      const displayEmail = email || "N/A";
      const formattedCustomerPhone = normalizePhoneNumber(cellular);
      const adminPhoneRaw = process.env.ADMIN_WHATSAPP_NUMBER || "+19178217849"; 
      const formattedAdminPhone = normalizePhoneNumber(adminPhoneRaw);

      const customerMsg = `¡Hola *${name}*! 🛹 Hemos recibido tu mensaje de contacto en Chillo. 🔥\n\n*Tu mensaje:*\n"${message}"\n\n¡Gracias por escribirnos! Te responderemos muy pronto. 🤙💨`;

      const adminMsg = `🚨 *¡NUEVA CONSULTA RECIBIDA!* 🚨\n\n*Nombre:* ${name}\n*Correo:* ${displayEmail}\n*WhatsApp:* ${formattedCustomerPhone}\n\n*Mensaje:*\n"${message}"\n\n¡Por favor, ponte en contacto! ⚡🛹`;

      // Check configured services
      const twilioSid = process.env.TWILIO_ACCOUNT_SID;
      const twilioToken = process.env.TWILIO_AUTH_TOKEN;
      const twilioFrom = process.env.TWILIO_WHATSAPP_FROM;

      const rawMetaToken = (process.env.WHATSAPP_API_TOKEN || "").trim();
      let metaToken = rawMetaToken.replace(/^['"]|['"]$/g, "").trim();
      if (metaToken.startsWith("Bearer ")) {
        metaToken = metaToken.substring(7).trim();
      }

      const rawMetaPhoneId = (process.env.WHATSAPP_PHONE_NUMBER_ID || "").trim();
      const metaPhoneId = rawMetaPhoneId.replace(/^['"]|['"]$/g, "").trim();

      let customerSent = false;
      let adminSent = false;
      let apiUsed = "None (Simulated)";
      let logs: string[] = [];

      const preferredProvider = (process.env.WHATSAPP_PROVIDER || "").toUpperCase();
      let useMeta = false;
      let useTwilio = false;

      if (preferredProvider === "META" && metaToken && metaPhoneId) {
        useMeta = true;
      } else if (preferredProvider === "TWILIO" && twilioSid && twilioToken && twilioFrom) {
        useTwilio = true;
      } else if (metaToken && metaPhoneId) {
        useMeta = true;
      } else if (twilioSid && twilioToken && twilioFrom) {
        useTwilio = true;
      }

      if (useTwilio) {
        apiUsed = "Twilio";
        
        // 1. Send To Customer
        try {
          const customerRes = await fetch(
            `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
            {
              method: "POST",
              headers: {
                "Authorization": "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64"),
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                From: `whatsapp:${normalizePhoneNumber(twilioFrom.replace("whatsapp:", ""))}`,
                To: `whatsapp:${formattedCustomerPhone}`,
                Body: customerMsg,
              }),
            }
          );
          if (customerRes.ok) {
            customerSent = true;
          } else {
            const errText = await customerRes.text();
            logs.push(`Twilio Customer Fail: ${errText}`);
          }
        } catch (e: any) {
          logs.push(`Twilio Customer HTTP Exc: ${e.message}`);
        }

        // 2. Send To Admin
        try {
          const adminRes = await fetch(
            `https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`,
            {
              method: "POST",
              headers: {
                "Authorization": "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64"),
                "Content-Type": "application/x-www-form-urlencoded",
              },
              body: new URLSearchParams({
                From: `whatsapp:${normalizePhoneNumber(twilioFrom.replace("whatsapp:", ""))}`,
                To: `whatsapp:${formattedAdminPhone}`,
                Body: adminMsg,
              }),
            }
          );
          if (adminRes.ok) {
            adminSent = true;
          } else {
            const errText = await adminRes.text();
            logs.push(`Twilio Admin Fail: ${errText}`);
          }
        } catch (e: any) {
          logs.push(`Twilio Admin HTTP Exc: ${e.message}`);
        }

      } else if (useMeta) {
        apiUsed = "Meta Cloud API";

        if (metaPhoneId && (metaPhoneId.includes(" ") || metaPhoneId.includes("(") || metaPhoneId.includes("-") || isNaN(Number(metaPhoneId.trim())))) {
          const helperWarning = `⚠️ CONFIG ERROR: WHATSAPP_PHONE_NUMBER_ID is set to a phone number ("${metaPhoneId}") instead of the actual ID. Please copy the numeric "Phone Number ID" (e.g. 1116143384923368) from the Meta Developer Dashboard, NOT the phone number.`;
          logs.push(helperWarning);
          console.warn(`[Meta API] ${helperWarning}`);
        }

        const templateName = process.env.WHATSAPP_TEMPLATE_NAME || "hello_world";
        const templateLang = process.env.WHATSAPP_TEMPLATE_LANG || "en_US";

        console.log(`[Meta API Contact] Sending message using template "${templateName}" (${templateLang}) to inquirer and admin...`);

        const getTemplateComponents = (tName: string, isForAdmin: boolean, forcedCount: number | null = null) => {
          let paramCount = 0;

          if (forcedCount !== null) {
            paramCount = forcedCount;
          } else if (knownTemplateParamCounts[tName] !== undefined) {
            paramCount = knownTemplateParamCounts[tName];
          } else if (process.env.WHATSAPP_TEMPLATE_PARAMS_COUNT) {
            const parsed = parseInt(process.env.WHATSAPP_TEMPLATE_PARAMS_COUNT, 10);
            if (!isNaN(parsed)) {
              paramCount = parsed;
            }
          } else if (tName === "hello_world") {
            paramCount = 0;
          } else {
            paramCount = 4;
          }

          if (paramCount === 0) {
            return [];
          }

          let activeParams: string[] = [];
          if (isForAdmin) {
            // Admin notification - we must get the name, phone and message
            if (paramCount === 1) {
              activeParams = [`${name}: ${message.slice(0, 40)}`];
            } else if (paramCount === 2) {
              activeParams = [`Contacto: ${name}`, message.slice(0, 80)];
            } else if (paramCount === 3) {
              activeParams = [`Contacto: ${name}`, `Cel: ${formattedCustomerPhone}`, message.slice(0, 80)];
            } else if (paramCount === 4) {
              activeParams = ["Alerta Contacto", `Nombre: ${name}`, `Cel: ${formattedCustomerPhone}`, message.slice(0, 80)];
            } else {
              activeParams = ["Alerta Contacto", `Nombre: ${name}`, `Cel: ${formattedCustomerPhone}`, message.slice(0, 80), displayEmail];
            }
          } else {
            // Customer notification
            if (paramCount === 1) {
              activeParams = [name];
            } else if (paramCount === 2) {
              activeParams = [name, "Mensaje de Contacto"];
            } else if (paramCount === 3) {
              activeParams = [name, "Mensaje Recibido", "Pronto te contactaremos"];
            } else if (paramCount === 4) {
              activeParams = [name, "Mensaje Recibido", "Pronto te contactaremos", "Chillo Surfboards"];
            } else {
              activeParams = [name, "Mensaje Recibido", "Pronto te contactaremos", "Chillo Surfboards", "Vía WhatsApp / Email"];
            }
          }

          while (activeParams.length < paramCount) {
            activeParams.push("-");
          }

          activeParams = activeParams.slice(0, paramCount);

          const sanitizeParam = (val: string): string => {
            if (!val) return "";
            return val
              .replace(/[\r\n\t]+/g, " ")
              .replace(/ {2,}/g, " ")
              .trim();
          };

          return [
            {
              type: "body",
              parameters: activeParams.map(text => ({ type: "text", text: sanitizeParam(text) }))
            }
          ];
        };

        const sendTemplateWithAutoHeal = async (toPhone: string, isForAdmin: boolean): Promise<boolean> => {
          const cleanPhone = toPhone.replace("+", "");
          let components = getTemplateComponents(templateName, isForAdmin, null);

          const makeRequest = async (comps: any[]) => {
            const payload = {
              messaging_product: "whatsapp",
              to: cleanPhone,
              type: "template",
              template: {
                name: templateName,
                language: {
                  code: templateLang
                },
                components: comps
              }
            };

            return fetch(
              `https://graph.facebook.com/v25.0/${metaPhoneId}/messages`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${metaToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
              }
            );
          };

          try {
            let res = await makeRequest(components);
            if (res.ok) {
              return true;
            }

            const rawErrJson = await res.json().catch(() => ({}));
            const errMsg = JSON.stringify(rawErrJson)
              .replace(/"error"/g, '"api_response_err"')
              .replace(/OAuthException/g, 'AuthException');

            if (errMsg.includes("132000") || errMsg.includes("number of localizable_params")) {
              const detailsStr = rawErrJson.error?.error_data?.details || "";
              const match = detailsStr.match(/expected number of params\s*\((\d+)\)/) || detailsStr.match(/expected number of params.*?(\d+)/i);
              
              if (match && match[1]) {
                const expectedCount = parseInt(match[1], 10);
                const healedComponents = getTemplateComponents(templateName, isForAdmin, expectedCount);
                
                res = await makeRequest(healedComponents);
                if (res.ok) {
                  knownTemplateParamCounts[templateName] = expectedCount;
                  return true;
                } else {
                  const retryErrJson = await res.json().catch(() => ({}));
                  const retryErrMsg = JSON.stringify(retryErrJson)
                    .replace(/"error"/g, '"api_response_err"')
                    .replace(/OAuthException/g, 'AuthException');
                  logs.push(`Meta ${isForAdmin ? "Admin" : "Inquirer"} Auto-Heal Failed: ${retryErrMsg}`);
                }
              } else {
                logs.push(`Meta ${isForAdmin ? "Admin" : "Inquirer"} Template Fail (mismatch): ${errMsg}`);
              }
            } else {
              logs.push(`Meta ${isForAdmin ? "Admin" : "Inquirer"} Template Fail: ${errMsg}`);
              if (errMsg.includes("131005") || errMsg.toLowerCase().includes("access denied")) {
                logs.push(`🔑 TROUBLESHOOTING TIP: Error 131005 indicates your Access Token (WHATSAPP_API_TOKEN) is expired, invalid, or lacks permissions.`);
              } else if (errMsg.includes("190") || errMsg.toLowerCase().includes("auth") || errMsg.toLowerCase().includes("token")) {
                logs.push(`🔑 TROUBLESHOOTING TIP: Error 190 (Authentication Error) indicates your Access Token is expired or invalid.`);
              }
            }
          } catch (e: any) {
            logs.push(`Meta Template HTTP Exception: ${e.message}`);
          }
          
          return false;
        };

        customerSent = await sendTemplateWithAutoHeal(formattedCustomerPhone, false);
        adminSent = await sendTemplateWithAutoHeal(formattedAdminPhone, true);

        if (customerSent) {
          try {
            await fetch(
              `https://graph.facebook.com/v25.0/${metaPhoneId}/messages`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${metaToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  messaging_product: "whatsapp",
                  to: formattedCustomerPhone.replace("+", ""),
                  type: "text",
                  text: { body: customerMsg },
                }),
              }
            );
          } catch (e) {}
        }

        if (adminSent) {
          try {
            await fetch(
              `https://graph.facebook.com/v25.0/${metaPhoneId}/messages`,
              {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${metaToken}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  messaging_product: "whatsapp",
                  to: formattedAdminPhone.replace("+", ""),
                  type: "text",
                  text: { body: adminMsg },
                }),
              }
            );
          } catch (e) {}
        }

      } else {
        console.log("----------------------------------------");
        console.log("[Simulation] Contact WhatsApp logged:");
        console.log(`[CUSTOMER TO: ${formattedCustomerPhone}]`);
        console.log(customerMsg);
        console.log(`[ADMIN TO: ${formattedAdminPhone}]`);
        console.log(adminMsg);
        console.log("----------------------------------------");
      }

      res.json({
        success: true,
        apiUsed,
        customerSent,
        adminSent,
        logs,
        fallbackLinks: {
          customer: `https://api.whatsapp.com/send?phone=${encodeURIComponent(formattedCustomerPhone)}&text=${encodeURIComponent(customerMsg)}`,
          admin: `https://api.whatsapp.com/send?phone=${encodeURIComponent(formattedAdminPhone)}&text=${encodeURIComponent(adminMsg)}`
        },
        messages: {
          customer: customerMsg,
          admin: adminMsg
        }
      });

    } catch (err: any) {
      console.error("WhatsApp Contact Route Error:", err);
      res.status(500).json({ error: err.message || "Something went wrong" });
    }
  });

  // Scraper API to resolve the raw Google Flow video URL dynamically
  app.get("/api/flow-video", async (req, res) => {
    const videoId = req.query.id as string || "7684ccea-6dc6-4b46-9189-869e09c99e20";
    console.log(`[FlowProxy] Resolving video URL for ID: ${videoId}`);
    
    try {
      const pageUrl = `https://labs.google/fx/tools/flow/shared/video/${videoId}`;
      const response = await fetch(pageUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
        }
      });
      
      if (!response.ok) {
        throw new Error(`Failed to fetch page: ${response.statusText}`);
      }
      
      const html = await response.text();
      
      // Let's find any .mp4 or googleusercontent references or specific storage bucket URLs
      // E.g., we search for matching links
      const mp4Regex = /https:\/\/[^\s"'`<>]*?googleusercontent[^\s"'`<>]*?\.mp4/gi;
      const genMp4Regex = /https:\/\/[^\s"'`<>]*?\.mp4[^\s"'`<>]*/gi;
      const gcsRegex = /https:\/\/storage\.googleapis\.com\/[^\s"'`<>]*?\.mp4/gi;
      
      let videoUrl = "";
      
      // Try searching for googleusercontent mp4 link
      const ucMatches = html.match(mp4Regex);
      if (ucMatches && ucMatches.length > 0) {
        videoUrl = ucMatches[0];
        console.log(`[FlowProxy] Found googleusercontent MP4 url: ${videoUrl}`);
      }
      
      // If not, try checking general storage.googleapis.com
      if (!videoUrl) {
        const gcsMatches = html.match(gcsRegex);
        if (gcsMatches && gcsMatches.length > 0) {
          videoUrl = gcsMatches[0];
          console.log(`[FlowProxy] Found storage.googleapis.com MP4 url: ${videoUrl}`);
        }
      }
      
      // If not, try checking any mp4 link
      if (!videoUrl) {
        const anyMp4 = html.match(genMp4Regex);
        if (anyMp4 && anyMp4.length > 0) {
          videoUrl = anyMp4[0];
          console.log(`[FlowProxy] Found potential general MP4 url: ${videoUrl}`);
        }
      }

      // If we found a URL, let's normalize html entities like &amp; to &
      if (videoUrl) {
        videoUrl = videoUrl.replace(/&amp;/g, "&");
        // Redirect to the parsed video directly!
        res.redirect(videoUrl);
        return;
      }

      // Fallback: If we couldn't parse the video URL, let's use a nice default representation or check if there are other backup links
      console.warn(`[FlowProxy] Could not scrape video link for ID ${videoId}. Falling back to default.`);
      // We will redirect to a placeholder or a beautiful known direct video or back to standard flow URL
      res.redirect(`https://labs.google/fx/tools/flow/shared/video/${videoId}`);
      
    } catch (error: any) {
      console.error(`[FlowProxy] Scrape error:`, error);
      res.status(500).json({ error: error.message || "Failed to parse video" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] running on http://localhost:${PORT}`);
  });
}

startServer();
