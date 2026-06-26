import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

   app.use(express.json());
 
  // Strip subpath /seo from incoming requests to make the application work perfectly
  // when deployed under a subpath on custom domains like https://www.tfsbd.com/seo/
  app.use((req, res, next) => {
    if (req.url === '/seo' || req.url.startsWith('/seo/') || req.url.startsWith('/seo?')) {
      const oldUrl = req.url;
      req.url = req.url.substring(4);
      if (req.url.startsWith('?')) {
        req.url = '/' + req.url;
      } else if (!req.url.startsWith('/')) {
        req.url = '/' + req.url;
      }
      console.log(`Rewrote subpath: ${oldUrl} -> ${req.url}`);
    }
    next();
  });
   // Initialize the Gemini SDK client with 'User-Agent' set to 'aistudio-build'
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // Server-Side endpoint for handling complex SEO & social media recommendations
  app.post("/api/gemini/agent", async (req, res) => {
    try {
      const { prompt, conversationHistory, action, pageContext } = req.body;

      if (!process.env.GEMINI_API_KEY) {
        return res.status(401).json({
          error: "To activate the AI Agent, please go to Settings > Secrets in the top-right and add your GEMINI_API_KEY. This will dynamically unlock real-time intelligence!"
        });
      }

      // Use gemini-3.5-flash for standard quick AI content suggestions or agent responses
      const modelName = "gemini-3.5-flash";

      let systemInstruction = `You are a professional, highly specialized SEO & Social Media Optimization (SMO) AI Agent.
Your role of expertise is assisting web developers and designers in preparing and auditing production-ready robots.txt, sitemap.xml files, Open Graph (OG) tags, and Twitter/X card metadata.

When asked for suggestions or revisions, focus on details like:
- Writing highly engaging meta titles (between 50-60 characters) and meta descriptions (between 120-155 characters) that guarantee brilliant click-through-rates.
- Suggesting highly specific, crawlable pathways for robots.txt rules.
- Writing social media post copies optimized for specific platforms (Facebook, X, LinkedIn, Instagram, WhatsApp) to share the URL.
- Outputting high-performance keyword tags list.

Context of user's current project values:
${JSON.stringify(pageContext || {})}

IMPORTANT INSTRUCTIONS:
- Keep responses clean, descriptive, supportive, and formatted using Markdown list structures.
- Do NOT mention physical file paths (e.g., /src/types.ts) or developer infrastructure coordinates.
- If the user selects a quick option or asks for meta configs, provide clear metadata suggestions and explain why they suit best.
- If asked to output a completed recommendations set, you can also output a JSON block wrapped in standard markdown triple-ticks (\`\`\`json ... \`\`\`) with fields: 'title', 'description', 'keywords', 'siteName', 'imageAlt' so the client UI can parse and automatically "Apply" them with one click!
`;

      if (action === "suggest") {
        systemInstruction += "\nFocus specifically on drafting multiple unique creative headline and descriptive options optimized for social feeds and search engine crawlers.";
      } else if (action === "audit") {
        systemInstruction += "\nFocus specifically on auditing their current meta config. Point out length warnings, missing ALT descriptions on social sharing previews, and give clear compliance grades.";
      }

      const response = await ai.models.generateContent({
        model: modelName,
        contents: [
          ...(conversationHistory || []),
          { role: "user", parts: [{ text: prompt }] }
        ],
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error in /api/gemini/agent:", error);
      res.status(500).json({ error: error.message || "Internal server error communicating with custom SEO Gemini AI models." });
    }
  });

  // Manage Vite server in development mode vs Static Build in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    // Support fallback rendering for development mode so any subpath also loads transformed index.html
    app.get('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await fs.promises.readFile(
          path.resolve(process.cwd(), 'index.html'),
          'utf-8'
        );
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
