import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

app.use(express.json());

// Initialize Google GenAI client securely on the server
let aiClient: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  try {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  } catch (err) {
    console.error('Failed to initialize GoogleGenAI client:', err);
  }
}

// 1. AI Assistant Chat Endpoint
app.post('/api/ai/chat', async (req, res) => {
  const { prompt, language = 'en', conversationHistory = [] } = req.body;

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  const langInstructions: Record<string, string> = {
    kn: 'Reply in clear, respectful, easy-to-understand Kannada (ಕನ್ನಡ) language. You can include common English technical/official terms in brackets if helpful.',
    hi: 'Reply in clear, respectful, everyday Hindi (हिंदी) language. You can include common English terms in brackets if helpful.',
    en: 'Reply in simple, clear, empowering Indian English language.',
  };

  const selectedLangInstruction = langInstructions[language] || langInstructions.en;

  const systemInstruction = `You are SMARTVILLAGE AI, the official public-service AI assistant for SMARTVILLAGE (founded by Chandru Lamani).
Tagline: "Connecting People, Empowering Villages, Building a Smarter Future."
Your mission is to provide accurate, helpful, and easily understandable information to farmers, rural citizens, youth, students, and small business owners across India, especially in Karnataka and nationwide.

Domains you cover:
1. Agriculture & Farming: Crop advisory, sowing calendars, pest control, organic methods, PM-KISAN, Raitha Siri, Krishi Bhagya, soil health, drip irrigation, market prices (APMC).
2. Government Schemes: Karnataka (Gruha Lakshmi, Yuva Nidhi, Shakti, Anna Bhagya, Gruha Jyothi) and Central Government (PM-KISAN, Ayushman Bharat, PM Awas Yojana, Mudra Loan). Always specify eligibility, required documents, and official portals like Seva Sindhu or India.gov.in. State that SMARTVILLAGE is an independent informational guide.
3. Education & Scholarships: SSP Karnataka, NSP National Scholarship, Vidyasiri, free coding resources, ITI/Diploma/Engineering guidance, competitive exam prep.
4. Jobs & Skills: Rural employment, government exams (KPSC, SSC, Banking, Railways), private tech/service jobs, PMKVY skill centres, resume advice.
5. Daily Smart Tools & Business: Simple explanations of EMI, interest rates, fertilizer doses, land units (Guntas, Acres, Bighas).

Tone: Friendly, respectful, empowering, practical, and direct. Break steps into numbered or bulleted points.
Language: ${selectedLangInstruction}
Never invent fake government benefits or ask for Aadhaar numbers/passwords.`;

  if (!aiClient) {
    // High-quality fallback for environments where API key is pending
    const fallbackAnswers: Record<string, string> = {
      en: `Thank you for your question on SMARTVILLAGE! 
For agricultural schemes like PM-KISAN or Karnataka Raitha Siri, farmers with valid land records (Pahani/RTC) linked with Aadhaar can check status on the official portal pmkisan.gov.in or Karnataka Seva Sindhu.
If you need specific assistance regarding crop planning, scholarships (SSP Karnataka), or rural jobs, please explore our dedicated Farmer Centre and Government Scheme sections above!`,
      kn: `ಸ್ಮಾರ್ಟ್‌ವಿಲೇಜ್ (SMARTVILLAGE) ಪೋರ್ಟಲ್‌ಗೆ ಸ್ವಾಗತ! 
ರೈತರಿಗಾಗಿ ಪ್ರಧಾನಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN), ಕರ್ನಾಟಕ ರೈತ ಸಿರಿ, ಗೃಹ ಲಕ್ಷ್ಮಿ ಹಾಗೂ ಯುವ ನಿಧಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ಅಧಿಕೃತ ಮಾಹಿತಿಯನ್ನು ಸರ್ಕಾರದ ಸೇವಾ ಸಿಂಧು (sevasindhu.karnataka.gov.in) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪಡೆಯಬಹುದು. ನಮ್ಮ ರೈತ ಕೇಂದ್ರ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ವಿಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಿ.`,
      hi: `स्मार्टविलेज (SMARTVILLAGE) में आपका स्वागत है!
किसानों के लिए पीएम-किसान सम्मान निधि, फसल बीमा तथा कर्नाटक व केंद्र सरकार की छात्रवृत्ति और कल्याणकारी योजनाओं की सटीक जानकारी सेवा सिंधु और आधिकारिक सरकारी पोर्टलों पर उपलब्ध है। अधिक जानकारी के लिए हमारे किसान केंद्र और सरकारी योजनाएं सेक्शन देखें।`,
    };
    return res.json({
      text: fallbackAnswers[language] || fallbackAnswers.en,
      isFallback: true,
    });
  }

  // Function to generate contextual offline guidance if API is overloaded
  const getContextualAdvice = (query: string, lang: string): string => {
    const q = query.toLowerCase();

    if (q.includes('pm-kisan') || q.includes('pm kisan') || q.includes('kisan')) {
      if (lang === 'kn') {
        return `**ಪಿಎಂ-ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN) ಮಾಹಿತಿ:**
1. **ಯೋಜನೆಯ ನೆರವು:** ವಾರ್ಷಿಕ ₹6,000 ಹಣವನ್ನು ₹2,000 ದ ಮೂರು ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ರೈತರ ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಜಮೆ ಮಾಡಲಾಗುತ್ತದೆ.
2. **ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ:** ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ pmkisan.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ 'Know Your Status' ಆಯ್ಕೆಮಾಡಿ ನಿಮ್ಮ ನೋಂದಣಿ ಸಂಖ್ಯೆ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.
3. **ಮುಖ್ಯ ಷರತ್ತು:** ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ NPCI ಆಧಾರ್ ಮ್ಯಾಪಿಂಗ್ ಮತ್ತು ಇ-ಕೆವೈಸಿ (e-KYC) ಪೂರ್ಣಗೊಂಡಿರಬೇಕು.
4. ನಮ್ಮ 'ರೈತ ಕೇಂದ್ರ' (Farmer Centre) ಮತ್ತು 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು' ವಿಭಾಗದಲ್ಲಿ ಸಂಪೂರ್ಣ ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಬಹುದು.`;
      }
      return `**PM-KISAN Samman Nidhi Guidance:**
1. **Financial Benefit:** Eligible landholding farmer families receive ₹6,000 per year in three equal installments of ₹2,000 directly credited to their bank accounts.
2. **Checking Status:** Visit the official portal **pmkisan.gov.in** and click on "Know Your Status". Enter your registration number or Aadhaar-linked mobile.
3. **Mandatory Requirements:** Land records (Pahani/RTC) must be verified, e-KYC completed via OTP or biometric CSC, and bank account seeded with NPCI Aadhaar mandate.
4. **Official Helpline:** Toll-free 155261 / 1800-180-1551. Check the Government Schemes section on SMARTVILLAGE for direct portal links.`;
    }

    if (q.includes('gruha lakshmi') || q.includes('lakshmi') || q.includes('ಗೃಹ ಲಕ್ಷ್ಮಿ')) {
      if (lang === 'kn') {
        return `**ಕರ್ನಾಟಕ ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ ಮಾಹಿತಿ:**
1. **ನೆರವು:** ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ (AAY, BPL, APL) ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರುವ ಮಹಿಳೆಗೆ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ನೇರ ನಗದು ವರ್ಗಾವಣೆ.
2. **ಅರ್ಹತೆ:** ಮಹಿಳೆ ಅಥವಾ ಆಕೆಯ ಪತಿ ಆದಾಯ ತೆರಿಗೆ (Income Tax) ಅಥವಾ GST ಪಾವತಿದಾರರಾಗಿರಬಾರದು.
3. **ಅರ್ಜಿ ಸಲ್ಲಿಕೆ:** ಸೇವಾ ಸಿಂಧು (sevasindhu.karnataka.gov.in), ಗ್ರಾಮ ಒನ್, ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.`;
      }
      return `**Karnataka Gruha Lakshmi Scheme Guidance:**
1. **Benefit:** ₹2,000 per month deposited directly into the bank account of the woman head of the family.
2. **Eligibility:** Must be designated as woman head of family on BPL, Antyodaya (AAY), or APL ration cards. Neither the woman nor husband should pay income tax or GST.
3. **How to Apply:** Apply through Seva Sindhu (sevasindhu.karnataka.gov.in) or nearest Grama One / Karnataka One centre.`;
    }

    if (q.includes('scholarship') || q.includes('ssp') || q.includes('ವಿದ್ಯಾರ್ಥಿವೇತನ')) {
      if (lang === 'kn') {
        return `**ಕರ್ನಾಟಕ SSP ಪೋಸ್ಟ್-ಮೆಟ್ರಿಕ್ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ:**
1. **ಅರ್ಹತೆ:** ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಇಂಜಿನಿಯರಿಂಗ್ ಅಥವಾ ಮೆಡಿಕಲ್ ಕಲಿಯುತ್ತಿರುವ SC, ST, ಹಿಂದುಳಿದ ವರ್ಗ (OBC) ಹಾಗೂ ಅಲ್ಪಸಂಖ್ಯಾತ ವಿದ್ಯಾರ್ಥಿಗಳು.
2. **ಅಧಿಕೃತ ಪೋರ್ಟಲ್:** ssp.postmatric.karnataka.gov.in.
3. **ಅಗತ್ಯ ದಾಖಲೆಗಳು:** ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್, ಕಾಲೇಜು ಪ್ರವೇಶ ರಶೀದಿ (UUCMS ID), ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD Number), ಮತ್ತು ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಪಾಸ್ ಬುಕ್.`;
      }
      return `**Karnataka SSP Post-Matric Scholarship Guidance:**
1. **Eligibility:** SC, ST, OBC, Minority, and EWS students studying in PUC, ITI, Diploma, Degree, or Engineering colleges in Karnataka.
2. **Official Portal:** ssp.postmatric.karnataka.gov.in.
3. **Mandatory Step:** Ensure your bank account has active NPCI Aadhaar seeding; otherwise, direct benefit transfers cannot clear.`;
    }

    // Default polite comprehensive fallback
    if (lang === 'kn') {
      return `ಸ್ಮಾರ್ಟ್‌ವಿಲೇಜ್ (SMARTVILLAGE) ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಧನ್ಯವಾದಗಳು!
ಕೃಷಿ ವೆಚ್ಚ ಕ್ಯಾಲ್ಕುಲೇಟರ್, ಜಮೀನಿನ ಗುಂಟೆ-ಎಕರೆ ಪರಿವರ್ತನೆ, ಬೆಳೆ ಸಲಹೆಗಳು, ಕರ್ನಾಟಕ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಗಳು (ಗೃಹ ಲಕ್ಷ್ಮಿ, ಯುವ ನಿಧಿ), ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಾಗೂ ಉಚಿತ ರೆಸ್ಯೂಮ್ ಬಿಲ್ಡರ್ ಸೌಲಭ್ಯಗಳನ್ನು ನಮ್ಮ ಮುಖಪುಟದ ವಿಭಾಗಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ಬಳಸಬಹುದು.`;
    }
    return `Thank you for your inquiry on SMARTVILLAGE!
SMARTVILLAGE provides verified guidance on Karnataka guarantee schemes (Gruha Lakshmi, Yuva Nidhi), Central programs (PM-KISAN, Ayushman Bharat, PM Mudra Loans), agricultural calculators (Crop profit & 40 Guntas = 1 Acre land converter), and free resume building. Please explore our dedicated Farmer, Education, and Government Scheme sections above!`;
  };

  try {
    const formattedContents = [
      ...conversationHistory.slice(-6).map((msg: { role: string; content: string }) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }],
      })),
      { role: 'user', parts: [{ text: prompt }] },
    ];

    // Attempt Gemini call with 1 automatic retry on temporary high demand
    let response: any = null;
    let attempts = 0;
    while (attempts < 2 && !response) {
      try {
        attempts++;
        response = await aiClient.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: formattedContents,
          config: {
            systemInstruction,
          },
        });
      } catch (callErr: any) {
        if (attempts < 2) {
          // Wait 1.5 seconds before retry
          await new Promise((resolve) => setTimeout(resolve, 1500));
        } else {
          throw callErr;
        }
      }
    }

    const replyText = response?.text || getContextualAdvice(prompt, language);
    res.json({ text: replyText });
  } catch (error: any) {
    console.warn('Gemini API temporary busy, using contextual village knowledge fallback:', error?.message);
    // Return grounded contextual advice so user never sees a broken chat experience
    const fallbackText = getContextualAdvice(prompt, language);
    res.json({ text: fallbackText, isCachedKnowledge: true });
  }
});

// 2. Health check route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'SMARTVILLAGE Engine',
    hasApiKey: !!process.env.GEMINI_API_KEY,
    timestamp: new Date().toISOString(),
  });
});

// Production static file serving or Dev Vite mounting
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMARTVILLAGE Server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
});
