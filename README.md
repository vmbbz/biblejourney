# 📖✨ BibleJourney AI: Divine Scripture Immersion

> *"Transform your Bible reading into an immersive, cinematic spiritual journey"* 🌟

---

## 🎯 The Vision

**Born on a Friday night** when I wanted something more engaging than watching a movie - I wanted to experience the Bible in a truly immersive, entertaining, and deeply personal way.

BibleJourney AI transforms ancient scripture into a living, breathing experience with:

- 🎨 **AI-generated sacred imagery** for every chapter
- 🎵 **Atmospheric music** that matches the mood
- 🎭 **Professional narration** with multiple voice options
- 🧠 **AI insights** that reveal deeper meanings
- 🙏 **Personalized prayers** for each passage
- 🎯 **Interactive quizzes** to test your knowledge
- 📱 **Modern, cinematic UI** with glass morphism effects

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Firebase account
- API keys (see below)

### 1. Clone & Install
```bash
git clone https://github.com/vmbbz/biblejourney.git
cd biblejourney
npm install
cd functions && npm install
```

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create new project or use existing
3. Enable **Blaze Plan** (required for external APIs)
4. Enable **Authentication** → Google & Phone
5. Create **Firestore Database** (Test Mode)
6. Install Firebase CLI: `npm install -g firebase-tools`

### 3. Environment Configuration
Create `.env` file in project root:
```env
# AI Services
GROQ_KEY=gsk_your_groq_key_here
ELEVENLABS_KEY=sk_your_elevenlabs_key_here
HUGGINGFACE_KEY=hf_your_huggingface_key_here
GEMINI_KEY=AIza_your_gemini_key_here

# Bible API
BIBLE_API_KEY=your_bible_api_key_here

# Optional
STRIPE_SECRET_KEY=sk_your_stripe_key_here
```

### 4. Deploy Functions
```bash
firebase login
firebase use your-project-id
cd functions
firebase deploy --only functions
```

### 5. Run Development
```bash
# Terminal 1: Functions
cd functions && npm run serve

# Terminal 2: Frontend
npm run dev
```

Visit `http://localhost:3000` and prepare for divine immersion! ✨

---

## 🔑 API Keys Setup

### Required Services

| Service | Purpose | Get Key Here |
|---------|---------|---------------|
| **Groq** | AI insights & analysis | [console.groq.com](https://console.groq.com) |
| **ElevenLabs** | Professional narration | [elevenlabs.io](https://elevenlabs.io) |
| **Hugging Face** | Image & music generation | [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens) |
| **Gemini** | Alternative AI insights | [aistudio.google.com](https://aistudio.google.com) |
| **API.Bible** | Scripture text | [scripture.api.bible](https://scripture.api.bible/register) |

### Pro Services (Optional)
| Service | Purpose | Get Key Here |
|---------|---------|---------------|
| **Stripe** | Payments & subscriptions | [dashboard.stripe.com](https://dashboard.stripe.com) |

---

## 🎨 Features Overview

### 📖 **Smart Reading Experience**
- **66 Books** of the Bible with all chapters
- **Swipe navigation** between chapters
- **Auto-scroll teleprompter** with adjustable speed
- **Multiple voice options** for narration

### 🎭 **AI-Powered Enhancements**
- **Chapter insights** with deep spiritual analysis
- **Personalized prayers** tailored to each passage
- **Interactive quizzes** to test understanding
- **Thematic music generation** for atmosphere

### 🖼️ **Visual Immersion**
- **AI-generated sacred art** for every chapter
- **Cinematic backgrounds** with subtle animations
- **Glass morphism UI** with blur effects
- **Light/dark theme switching**

### 💾 **Smart Features**
- **Local caching** for offline viewing
- **Gallery system** for saved content
- **Social sharing** capabilities
- **Progress tracking** across sessions

---

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Framer Motion** for animations
- **Tailwind CSS** for styling
- **React Query** for data management
- **Firebase Auth** for authentication

### Backend
- **Firebase Cloud Functions**
- **Firestore** for data storage
- **Multiple AI APIs** integration
- **Stripe** for payments

### AI Services
- **Groq (Llama)** for insights
- **ElevenLabs** for narration
- **Hugging Face** for images/music
- **Gemini** for alternative insights

---

## 📱 Mobile Experience

Fully responsive design with:
- **Touch gestures** for navigation
- **Mobile-optimized controls**
- **Adaptive layouts** for all screen sizes
- **Native-like animations**

---

## 🔧 Development

### Project Structure
```
biblejourney/
├── index.tsx              # Main React app
├── functions/
│   ├── src/
│   │   └── index.ts        # Cloud functions
│   └── package.json
├── .env                    # Environment variables
├── firebase.json           # Firebase config
└── package.json
```

### Common Commands
```bash
# Start development
npm run dev

# Deploy functions
firebase deploy --only functions

# View logs
firebase functions:log

# Open Firebase console
firebase open
```

---

## 🌟 Why BibleJourney?

Traditional Bible reading can feel static and disconnected from our modern, interactive world. BibleJourney bridges this gap by:

1. **Making scripture alive** through AI-generated art and music
2. **Personalizing the experience** with tailored insights and prayers
3. **Creating engagement** through interactive elements
4. **Building community** through sharing features
5. **Honoring tradition** while embracing technology

---

## 🙏 Acknowledgments

- **Sacred texts** from API.Bible
- **AI models** from Groq, ElevenLabs, Hugging Face
- **Inspiration** from the desire to make scripture accessible
- **Community** of believers and seekers

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and enhancement requests.

---

*"For where two or three gather in my name, there am I with them."* - Matthew 18:20

---

<div align="center">
  <p>Made with ❤️ and 🙏 on a Friday night</p>
  <p>Transforming ancient wisdom into modern experience</p>
</div>
