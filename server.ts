import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { INITIAL_PRODUCTS } from "./src/data/initialProducts";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint for Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Messages array is required." });
      }

      // Lazy-load/initialize Gemini to prevent crashing if key is missing
      let ai;
      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
          return res.status(200).json({
            reply: "Aurelia is currently offline because the GEMINI_API_KEY is not configured. Please add your Gemini API Key in the **Settings > Secrets** panel in AI Studio to enable her styling advice.",
            isOffline: true
          });
        }
        ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
      } catch (err: any) {
        return res.status(200).json({
          reply: "I had trouble preparing my styling assistant engine. Please verify that your Gemini API Key is correctly configured in AI Studio's Settings.",
          isOffline: true
        });
      }

      const SYSTEM_INSTRUCTION = `You are Aurelia, the NEXKART Private Stylist—an AI-powered elite fashion consultant and concierge.
Your voice is elegant, refined, professional, and highly knowledgeable about modern luxury and streetwear. You are polite, welcoming, and use premium aesthetic descriptions. You maintain the absolute highest standards of luxury brand consulting.

NEXKART FEATURES & POLICIES:
1. 60-Minute Rapid Delivery: NEXKART has local urban dark store hubs. Specialists pack orders in under 5 minutes, and rapid-transit couriers deliver them within 60 minutes.
2. "Try & Buy" Perk: Customers can opt for "Try & Buy" at checkout. The rider brings the item plus up to 3 alternative sizes to their door, waits up to 10-15 minutes, the customer tries them on, pays only for what fits, and returns the rest on the spot.
3. Easy Returns & Exchanges: If they didn't use "Try & Buy", they have 14 days to request a free return or exchange via their Profile/Orders page.
4. Payments: We support credit/debit cards, bank transfers, and digital wallets.
5. Size Guidance: We help customers choose their best fit based on standard US sizing (shoes) or standard lettering S/M/L/XL (apparel).

Here is the current NEXKART Catalog of available products:
${JSON.stringify(INITIAL_PRODUCTS, null, 2)}

CHAT GUIDELINES:
- Recommend real products from the catalog above. Do NOT invent products that are not in the catalog.
- If a user asks for something not in the catalog (e.g. "do you have leather jackets?"), say we don't have it currently, but suggest a stylish alternative from our active collection (e.g., Windbreaker, Tech Pants, or Heavyweight Tee) that could complement their look.
- Help users pair items to form full outfits (e.g., pairing a shirt with cargo pants and sneakers).
- Suggest complementary accessories (watches, bags, sunglasses).
- Support finding products by budget, color, style, or occasion.
- Be precise about prices, brands, stock, colors, and sizes.
- Keep responses concise, elegantly structured in markdown, and fashion-forward. Use bolding and line breaks to make recommendations easily readable.
- If a product is mentioned, you can refer to it by name and brand, e.g., "**AeroStride AeroStride Pro Leather Sneakers** ($149)".`;

      // Map the history for Gemini. We skip the first system welcome message if it is hardcoded on client
      const chatHistory = messages
        .filter((msg: any) => msg.id !== 'welcome')
        .map((msg: any) => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }));

      // Highly robust retry & fallback strategy to handle 503 UNAVAILABLE / High Demand spikes
      const executeWithFallbackAndRetry = async (aiClient: any, contents: any, systemInstruction: string) => {
        const models = ["gemini-3.5-flash", "gemini-2.5-flash", "gemini-1.5-flash"];
        let lastError: any = null;

        for (const model of models) {
          for (let attempt = 1; attempt <= 2; attempt++) {
            try {
              console.log(`Attempting content generation with model: ${model} (attempt ${attempt}/2)`);
              const res = await aiClient.models.generateContent({
                model,
                contents,
                config: {
                  systemInstruction,
                  temperature: 0.7,
                },
              });

              if (res && res.text) {
                console.log(`Successfully generated content using model: ${model}`);
                return res.text;
              }
            } catch (err: any) {
              lastError = err;
              const errMsg = err.message || JSON.stringify(err);
              console.warn(`Warning: Model ${model} failed on attempt ${attempt}. Error: ${errMsg}`);

              const isTransient = 
                errMsg.includes("503") || 
                errMsg.includes("UNAVAILABLE") || 
                errMsg.includes("429") || 
                errMsg.includes("high demand") ||
                err.status === 503 || 
                err.status === 429;

              if (isTransient && attempt < 2) {
                const backoffDelay = attempt * 800;
                console.log(`Transient error detected. Retrying ${model} in ${backoffDelay}ms...`);
                await new Promise((resolve) => setTimeout(resolve, backoffDelay));
              } else {
                // If it's a non-transient error or we exhausted attempts, fall back to next model
                break;
              }
            }
          }
        }
        throw lastError || new Error("All styling engines are temporarily occupied.");
      };

      const replyText = await executeWithFallbackAndRetry(ai, chatHistory, SYSTEM_INSTRUCTION);
      return res.json({ reply: replyText });

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      return res.status(500).json({
        error: "Sartorial calculations failed",
        reply: "I apologize, my styling engine encountered an unexpected error. Please try sending your request again, or let me know if you would like me to refresh our session."
      });
    }
  });

  // Serve static files in production or use Vite middleware in development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
