# 🌸 MaataShakti AI
### AI-Powered Maternal Health & Social Welfare Platform for India

---

## 🚀 Deploy to Vercel in 5 Minutes

### Step 1 — Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2 — Get a free Anthropic API Key
1. Go to → https://console.anthropic.com
2. Sign up (free tier available)
3. Click **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-...`)

### Step 3 — Deploy
```bash
cd maatashakti
vercel
```
Follow the prompts:
- Set up and deploy? → **Y**
- Which scope? → your username
- Link to existing project? → **N**
- Project name → `maatashakti-ai` (or any name)
- Directory → `.` (current)
- Override settings? → **N**

### Step 4 — Add API Key as Environment Variable
```bash
vercel env add GEMINI_API_KEY
```
When prompted, paste your API key.

### Step 5 — Redeploy with the env variable
```bash
vercel --prod
```

✅ Your website is LIVE at: `https://maatashakti-ai.vercel.app`

---

## 🌐 Alternative: Deploy via GitHub (No Terminal Needed)

1. Create a free account at https://github.com
2. Create a new repository named `maatashakti-ai`
3. Upload all these files to the repository
4. Go to https://vercel.com → **New Project** → Import from GitHub
5. Select your repository → Deploy
6. In **Settings → Environment Variables**, add:
   - Key: `GEMINI_API_KEY`
   - Value: your API key from console.anthropic.com
7. Click **Redeploy** → Done!

---

## 📁 Project Structure
```
maatashakti/
├── public/
│   └── index.html       ← Main website (all languages, voice, 3D)
├── api/
│   └── chat.js          ← Claude AI chatbot serverless function
├── vercel.json          ← Vercel routing config
├── package.json         ← Project metadata
└── README.md            ← This file
```

## ✨ Features
- 🌐 12 Indian Languages (Hindi, Telugu, Tamil, Bengali, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, Urdu, English)
- 🎤 Voice AI Assistant with Text-to-Speech in regional languages
- 🤖 Claude AI chatbot for health Q&A
- 🏛️ 6 Government Schemes (PMMVY, JSY, JSSK, Ayushman Bharat, ICDS, PM-KISAN)
- 🌍 BRICS collaboration framework
- ✨ 3D animations (spinning globe, DNA helix, floating cards, star field)
- 📱 Mobile responsive
- 🆘 Emergency helpline integration (112, 1800-180-1104)
