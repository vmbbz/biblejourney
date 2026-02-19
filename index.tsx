
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider, RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged } from 'firebase/auth';
import { getFunctions, httpsCallable, connectFunctionsEmulator } from 'firebase/functions';
import { getFirestore, doc, onSnapshot, setDoc, collection, query, orderBy, addDoc, updateDoc, arrayUnion, where, getDocs, GeoPoint, Timestamp } from 'firebase/firestore';
import { useQuery, useQueryClient, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import { Camera, Mic, Users, Trophy, Sparkles, X, Play, Volume2, RefreshCw, Pause, ChevronUp, FastForward, Search, Info, Share, Moon, Sun, Image, Music, Heart, MessageCircle, BookOpen, MapPin, Plus, Bookmark, History, VolumeX, WifiOff, Headphones, Zap, CreditCard, CheckCircle, ExternalLink, Building, Eye } from 'lucide-react';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// --- CONFIG & INIT ---
const firebaseConfig = {
  apiKey: "AIzaSyA942oDufvbGQouzJcdsGKT7IGgzFu7Xao",
  authDomain: "biblejourney-9c4db.firebaseapp.com",
  projectId: "biblejourney-9c4db",
  storageBucket: "biblejourney-9c4db.firebasestorage.app",
  messagingSenderId: "142195831890",
  appId: "1:142195831890:web:94e7b094469ad42d1a5b8b",
  measurementId: "G-D99B9DDQ02"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const functions = getFunctions(app);
const firestore = getFirestore(app);
const queryClient = new QueryClient();
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

if (window.location.hostname === 'localhost') {
  connectFunctionsEmulator(functions, 'localhost', 5001);
}

const App: React.FC = () => (
  <QueryClientProvider client={queryClient}>
    <Elements stripe={stripePromise}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/gallery" element={<HeavenlyVault />} />
          <Route path="/group/:id" element={<GroupChat />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />
        </Routes>
      </Router>
    </Elements>
  </QueryClientProvider>
);

// --- COMPONENTS ---

const Home: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const userRef = doc(firestore, 'users', u.uid);
        await setDoc(userRef, {
          email: u.email,
          displayName: u.displayName || 'Seeker',
          photoURL: u.photoURL,
          createdAt: Timestamp.now(),
          credits: 10,
          bookmarks: [],
          history: [],
          joinedGroups: []
        }, { merge: true });
        navigate('/journey');
      }
    });
    return unsubscribe;
  }, [navigate]);

  const signInGmail = async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
  };

  const signInPhone = async () => {
    const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
    const confirmation = await signInWithPhoneNumber(auth, phone, verifier);
    setConfirmationResult(confirmation);
  };

  const verifyCode = async () => {
    if (confirmationResult) await confirmationResult.confirm(code);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* ANGELIC WHITE SMOKE SPIRIT WITH GLOWING CENTER */}
      <div className="absolute inset-0">
        {/* Central Angelic Spirit Orb - White Smoke with Divine Glow */}
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1], 
            opacity: [0.4, 0.8, 0.4],
            rotate: [0, 180, 360]
          }} 
          transition={{ 
            duration: 12, 
            repeat: Infinity,
            ease: "easeInOut"
          }} 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
        >
          {/* Divine White Smoke Effect */}
          <div className="absolute inset-0 bg-gradient-radial from-white/20 via-white/5 to-transparent rounded-full blur-[150px] animate-pulse" />
          <div className="absolute inset-0 bg-gradient-radial from-amber-100/10 via-transparent to-transparent rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-gradient-radial from-blue-100/5 via-transparent to-transparent rounded-full blur-[80px]" />
          
          {/* Glowing Core */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white rounded-full blur-[40px] shadow-[0_0_120px_rgba(255,255,255,0.8)]"
          />
          
          {/* Angelic Light Rays */}
          <motion.div
            animate={{
              rotate: [0, 360],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-full bg-gradient-to-b from-white/30 via-transparent to-transparent" />
            <div className="absolute top-1/2 left-0 -translate-y-1/2 h-1 w-full bg-gradient-to-r from-white/30 via-transparent to-transparent" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/20 via-transparent to-transparent rotate-45" />
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/20 via-transparent to-transparent -rotate-45" />
          </motion.div>
        </motion.div>

        {/* Supporting Ethereal Orbs */}
        <motion.div 
          animate={{ 
            scale: [1, 1.4, 1], 
            opacity: [0.2, 0.4, 0.2],
            y: [0, -30, 0]
          }} 
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut"
          }} 
          className="absolute top-20 left-20 w-80 h-80 bg-blue-900/8 rounded-full blur-[140px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.4, 1, 1.4], 
            opacity: [0.15, 0.35, 0.15],
            x: [0, 40, 0]
          }} 
          transition={{ 
            duration: 18, 
            repeat: Infinity,
            ease: "easeInOut"
          }} 
          className="absolute bottom-20 right-20 w-[400px] h-[400px] bg-indigo-900/8 rounded-full blur-[160px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1], 
            opacity: [0.1, 0.25, 0.1],
            y: [0, 40, 0],
            x: [0, -20, 0]
          }} 
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "easeInOut"
          }} 
          className="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-900/6 rounded-full blur-[120px]" 
        />
      </div>
      
      <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center mb-12 relative z-10 max-w-4xl">
        <h1 className="text-7xl md:text-9xl font-serif italic mb-6 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-white to-blue-200">BibleJourney</h1>
        <div className="flex items-center justify-center gap-6 mb-10">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
          <p className="text-amber-400 uppercase tracking-[0.6em] text-[11px] font-black">Sacred Sanctuary</p>
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['AI Art', 'Sacred Music', 'Smart Insights', 'Personal Prayers', 'Interactive Quizzes'].map((feature, i) => (
            <motion.span key={feature} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 + i * 0.1 }} className="px-4 py-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-white/70 shadow-2xl">
              {feature}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {!user ? (
        <div className="flex flex-col gap-6 w-full max-w-sm relative z-10">
          <motion.button onClick={signInGmail} whileHover={{ scale: 1.05 }} className="bg-white text-slate-900 p-6 rounded-[2.5rem] shadow-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-4 transition-all">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5" />
            Sign in with Google
          </motion.button>
          
          <div className="flex items-center gap-4">
            <div className="h-px bg-white/10 flex-1" />
            <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">or Spirit Link</span>
            <div className="h-px bg-white/10 flex-1" />
          </div>

          {!confirmationResult ? (
            <>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" className="w-full bg-white/5 border border-white/10 p-6 rounded-[2.5rem] text-white outline-none focus:ring-2 focus:ring-amber-500/50 transition-all text-center font-bold tracking-wider" />
              <button onClick={signInPhone} className="bg-amber-500 text-black p-6 rounded-[2.5rem] font-black text-[10px] tracking-widest uppercase shadow-xl hover:scale-105 transition-all">Request Divine Key</button>
            </>
          ) : (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <input value={code} onChange={e => setCode(e.target.value)} placeholder="000000" className="w-full bg-emerald-500/10 border border-emerald-500/30 p-6 rounded-[2.5rem] text-emerald-400 text-center tracking-[1em] text-2xl font-black outline-none shadow-inner" />
              <button onClick={verifyCode} className="w-full bg-emerald-500 text-black p-6 rounded-[2.5rem] font-black uppercase text-xs shadow-xl transition-all hover:scale-105">Verify Key</button>
            </motion.div>
          )}
          <div id="recaptcha-container" />
        </div>
      ) : (
        <button onClick={() => navigate('/journey')} className="bg-amber-500 p-8 rounded-[3rem] px-24 font-black uppercase tracking-[0.5em] text-black hover:scale-105 transition-all shadow-2xl">Re-Enter Sanctuary</button>
      )}

      <div className="absolute bottom-10 text-center opacity-20 pointer-events-none px-6">
        <p className="text-xs italic font-serif">"For where two or three gather in my name, there am I with them."</p>
        <p className="text-[8px] mt-2 uppercase font-black tracking-widest">Matthew 18:20 • Born on a Friday Night</p>
      </div>
    </motion.div>
  );
};

const Journey: React.FC = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { book: queryBook, chapter: queryChapter } = useParams();
  
  // -- STATE --
  const [book, setBook] = useState('GEN');
  const [chapter, setChapter] = useState(1);
  const [bibleVersion, setBibleVersion] = useState('de4e12af7f28f599-01');
  const [text, setText] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [musicUrl, setMusicUrl] = useState('');
  const [insights, setInsights] = useState('');
  const [selectedVoice, setSelectedVoice] = useState('JBFqnCBsd6RMkjVDRZzb');
  const [customVoices, setCustomVoices] = useState<{id: string, name: string}[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [ttsStatus, setTtsStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [lastProcessedText, setLastProcessedText] = useState('');
  const [manualScrollMode, setManualScrollMode] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollSpeed, setScrollSpeed] = useState(1);
  const [tags, setTags] = useState<string[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number, city?: string} | null>(null);

  // Modal State
  const [showPicker, setShowPicker] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showPrayer, setShowPrayer] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showCommand, setShowCommand] = useState(false);
  const [commandText, setCommandText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [voiceCloneMode, setVoiceCloneMode] = useState(false);
  const [quiz, setQuiz] = useState<any>(null);
  const [prayer, setPrayer] = useState('');
  const [arMode, setArMode] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [relatedVideos, setRelatedVideos] = useState<any[]>([]);
  const [relatedSocial, setRelatedSocial] = useState<any[]>([]);
  const [relatedGroups, setRelatedGroups] = useState<any[]>([]);
  const [externalGroups, setExternalGroups] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  // Bible versions
  const bibleVersions = [
    { id: 'de4e12af7f28f599-01', name: 'King James Version (KJV)', abbreviation: 'KJV' },
    { id: '06125adad2d5898a-01', name: 'New International Version (NIV)', abbreviation: 'NIV' },
    { id: '9879dbb7cfe39e4d-01', name: 'English Standard Version (ESV)', abbreviation: 'ESV' },
    { id: '01b29f4d52f6a8c1-01', name: 'New Living Translation (NLT)', abbreviation: 'NLT' },
    { id: 'c24e4fd8e7e577c6-01', name: 'New King James Version (NKJV)', abbreviation: 'NKJV' }
  ];

  // Voice options
  const voices = [
    { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'Gorge' },
    { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Sarah' },
    { id: 'SOYHLrjzK2X1ezoPC6cr', name: 'Harry' },
    { id: 'cgSgspJ2msm6clMCkdW9', name: 'Jessica' }
  ];

  // Refs
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const musicRef = useRef<HTMLAudioElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // -- CACHE ENGINE --
  const getCache = (type: 'image' | 'music', key: string) => {
    const cached = localStorage.getItem(`bible-${type}-${key}`);
    return cached ? JSON.parse(cached) : null;
  };

  const setCache = (type: 'image' | 'music', key: string, data: string) => {
    try {
      const cacheData = { data, timestamp: Date.now(), book, chapter };
      localStorage.setItem(`bible-${type}-${key}`, JSON.stringify(cacheData));
    } catch (e) {
      console.warn('Cache failed:', e);
    }
  };

  const cleanupCache = (type: 'image' | 'music') => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(`bible-${type}-`));
    if (keys.length > 12) {
      const items = keys.map(k => {
        try {
          return { k, t: JSON.parse(localStorage.getItem(k)!).timestamp };
        } catch(e) { return { k, t: 0 }; }
      }).sort((a, b) => a.t - b.t);
      items.slice(0, items.length - 12).forEach(item => localStorage.removeItem(item.k));
    }
  };

  // Advanced Cache Functions from Backup
  const getCachedImage = (key: string) => {
    const shortKey = `${book}-${chapter}-${key.substring(0, 20)}`;
    const cached = localStorage.getItem(`bible-image-${shortKey}`);
    return cached ? JSON.parse(cached) : null;
  };

  const setCachedImage = (key: string, imageData: string) => {
    const shortKey = `${book}-${chapter}-${key.substring(0, 20)}`;
    const cacheData = {
      data: imageData,
      timestamp: Date.now(),
      book,
      chapter,
      key: shortKey
    };
    
    try {
      localStorage.setItem(`bible-image-${shortKey}`, JSON.stringify(cacheData));
      cleanupOldImages();
    } catch (error) {
      console.error('LocalStorage quota exceeded, cleaning old cache...');
      cleanupOldImages();
      try {
        localStorage.setItem(`bible-image-${shortKey}`, JSON.stringify(cacheData));
      } catch (retryError) {
        console.error('Still cannot cache image:', retryError);
      }
    }
  };

  const cleanupOldImages = () => {
    const images = getAllCachedImages();
    const sortedImages = images.sort((a, b) => b.timestamp - a.timestamp);
    
    if (sortedImages.length > 12) {
      const toRemove = sortedImages.slice(12);
      toRemove.forEach(img => {
        try {
          localStorage.removeItem(`bible-image-${img.key}`);
        } catch (e) {
          console.error('Error removing old image:', e);
        }
      });
      console.log(`Cleaned up ${toRemove.length} old images`);
    }
  };

  const getCachedMusic = (key: string) => {
    const cached = localStorage.getItem(`bible-music-${key}`);
    return cached ? JSON.parse(cached) : null;
  };

  const setCachedMusic = (key: string, musicData: string) => {
    const cacheData = {
      data: musicData,
      timestamp: Date.now(),
      book,
      chapter,
      key: key
    };
    localStorage.setItem(`bible-music-${key}`, JSON.stringify(cacheData));
    cleanupOldMusic();
  };

  const cleanupOldMusic = () => {
    const music = getAllCachedMusic();
    const sortedMusic = music.sort((a, b) => b.timestamp - a.timestamp);
    
    if (sortedMusic.length > 12) {
      const toRemove = sortedMusic.slice(12);
      toRemove.forEach(music => {
        try {
          localStorage.removeItem(`bible-music-${music.key}`);
        } catch (e) {
          console.error('Error removing old music:', e);
        }
      });
      console.log(`Cleaned up ${toRemove.length} old music files`);
    }
  };

  const getAllCachedImages = () => {
    const images: any[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('bible-image-')) {
        try {
          const cached = JSON.parse(localStorage.getItem(key) || '{}');
          images.push(cached);
        } catch (e) {
          console.error('Error parsing cached image:', e);
        }
      }
    }
    return images.sort((a, b) => b.timestamp - a.timestamp);
  };

  const getAllCachedMusic = () => {
    const music: any[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('bible-music-')) {
        try {
          const cached = JSON.parse(localStorage.getItem(key) || '{}');
          music.push(cached);
        } catch (e) {
          console.error('Error parsing cached music:', e);
        }
      }
    }
    return music.sort((a, b) => b.timestamp - a.timestamp);
  };

  // Fallback images for when generation fails
  const getFallbackImage = (book: string, chapter: number) => {
    const fallbacks = {
      'GEN': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
      'EXO': 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920&h=1080&fit=crop',
      'LEV': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
      'NUM': 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&h=1080&fit=crop',
      'DEU': 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1920&h=1080&fit=crop',
      'default': 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&h=1080&fit=crop'
    };
    return fallbacks[book as keyof typeof fallbacks] || fallbacks.default;
  };

  // -- DATA FETCHING --
  useEffect(() => {
    if (queryBook) setBook(queryBook.toUpperCase());
    if (queryChapter) setChapter(parseInt(queryChapter));
  }, [queryBook, queryChapter]);

  const { data: books } = useQuery({
    queryKey: ['bibleBooks'],
    queryFn: async () => {
      const res = await fetch('http://localhost:5001/biblejourney-9c4db/us-central1/fetchBibleBooks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: {} })
      });
      return await res.json();
    },
  });

  const { data: chapterData, isLoading: chapterLoading } = useQuery({
    queryKey: ['bible', book, chapter, bibleVersion],
    queryFn: async () => {
      const res = await fetch('http://localhost:5001/biblejourney-9c4db/us-central1/fetchBible', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: { book, chapter, bibleVersion } })
      });
      return await res.json();
    },
    staleTime: Infinity,
  });

  useEffect(() => {
    if (chapterData) {
      const data = chapterData as any;
      console.log('Chapter data received:', data);
      console.log('Data structure:', Object.keys(data));
      
      // Try multiple possible paths for the content
      let content = '';
      if (data.data?.content) {
        content = data.data.content;
      } else if (data.data?.data?.content) {
        content = data.data.data.content;
      } else if (data.content) {
        content = data.content;
      } else if (typeof data.data === 'string') {
        content = data.data;
      } else {
        console.log('Trying to find content in:', data);
        // Log the entire structure to debug
      }
      
      const cleanText = content.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim();
      console.log('Raw content:', content);
      console.log('Cleaned text length:', cleanText.length);
      console.log('Cleaned text preview:', cleanText.substring(0, 200));
      setText(cleanText);
      setIsPlaying(false);
      setTtsStatus('loading');
      if (cleanText) {
        triggerSacredEnhancements(cleanText);
      }
      if (scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
      saveJourneyLog(book, chapter);
    }
  }, [chapterData]);

  const triggerSacredEnhancements = async (txt: string) => {
    if (!txt || txt === lastProcessedText) {
      console.log('Skipping duplicate processing for text:', txt?.substring(0, 50));
      return;
    }
    
    console.log('Processing new text:', txt.substring(0, 100) + '...');
    setLastProcessedText(txt);
    
    try {
      // Use enhanced AI parsing from backup
      const insightRes = await httpsCallable(functions, 'aiInsight')({
        prompt: `Provide a structured JSON response for ${book} ${chapter}: {
          "summary": "Brief summary for image prompt",
          "musicTheme": "Theme for music like spiritual calm", 
          "insights": "Key insights",
          "quiz": {"question": "Quiz question", "options": ["A", "B", "C"], "answer": "A"},
          "prayer": "Personalized prayer",
          "imagePrompt": "Visual description for sacred image",
          "tags": ["relevant", "tags"]
        }`
      });
      console.log('AI Insight received:', insightRes.data);
      
      let parsed = { summary: "", imagePrompt: "sacred temple", musicMood: "Ethereal", musicTheme: "Ethereal", insights: "", quiz: null, prayer: "", tags: [book] };
      try {
        const content = (insightRes.data as any).content;
        parsed = typeof content === 'string' ? JSON.parse(content) : content;
        
        // Handle different AI response formats (from backup)
        if (typeof parsed.summary === 'object' && parsed.summary !== null) {
          const summaryObj = parsed.summary as any;
          if (summaryObj.summary) {
            parsed.summary = summaryObj.summary;
          } else if (summaryObj.message) {
            parsed.summary = summaryObj.message;
          } else if (summaryObj.theme) {
            parsed.summary = `Theme: ${summaryObj.theme}. ${summaryObj.message || ''} ${summaryObj.lesson || ''}`;
          } else {
            parsed.summary = JSON.stringify(summaryObj);
          }
        }
      } catch (e) {
        // Handle nested objects by extracting the summary properly
        const content = (insightRes.data as any).content;
        if (typeof content === 'object' && content !== null && content.summary) {
          parsed.summary = typeof content.summary === 'string' ? content.summary : JSON.stringify(content.summary);
        } else {
          parsed.summary = (insightRes.data as any).content || "No insight available.";
        }
      }
      
      // Ensure summary is always a string
      if (typeof parsed.summary !== 'string' || parsed.summary === null) {
        parsed.summary = JSON.stringify(parsed.summary) || "No insight available.";
      }
      
      setInsights(parsed.insights);
      setQuiz(parsed.quiz);
      setPrayer(parsed.prayer);
      setTags(parsed.tags || [book]);

      // Extract additional tags from the text
      extractTags(txt);

      // Check cache first for image
      const imageKey = `${book}-${chapter}-${parsed.imagePrompt || "sacred temple"}`;
      const cachedImage = getCachedImage(imageKey);
      
      if (cachedImage) {
        console.log('Using cached image for:', imageKey);
        const imageUrl = `data:image/png;base64,${cachedImage.data}`;
        setImageUrl(imageUrl);
      } else {
        console.log('Generating new image for:', imageKey);
        try {
          const res = await httpsCallable(functions, 'generateImage')({ prompt: parsed.imagePrompt || "sacred temple" });
          const imageData = res.data as any;
          console.log('GenerateImage response:', imageData);
          console.log('Response has image:', !!imageData.image);
          console.log('Image data length:', imageData.image ? imageData.image.length : 'N/A');
          
          if (imageData.image) {
            const imageUrl = `data:image/png;base64,${imageData.image}`;
            console.log('Setting image URL, length:', imageUrl.length);
            setImageUrl(imageUrl);
            
            // Cache the image
            console.log('About to cache image with key:', imageKey);
            try {
              setCachedImage(imageKey, imageData.image);
              console.log('Image cached successfully');
              
              // Verify it was cached
              const verifyCache = getCachedImage(imageKey);
              console.log('Cache verification - image found:', !!verifyCache);
              
              // Save to Firestore heavenly_gallery
              if (auth.currentUser) {
                const galleryRef = doc(firestore, `users/${auth.currentUser.uid}/heavenly_gallery`, `${book}-${chapter}-${Date.now()}`);
                await setDoc(galleryRef, {
                  bookId: book,
                  chapter: chapter,
                  imageUrl: imageUrl,
                  timestamp: Date.now(),
                  imagePrompt: parsed.imagePrompt || "sacred temple"
                });
                console.log('Image saved to Firestore gallery');
              }
            } catch (cacheError) {
              console.error('Failed to cache image:', cacheError);
            }
          } else {
            console.warn('No image in response. Full response:', imageData);
          }
        } catch (error) {
          console.error('GenerateImage call failed:', error);
        }
      }

      // Check cache first for music
      const musicKey = `${book}-${chapter}-${parsed.musicTheme || "Ethereal"}`;
      const cachedMusic = getCachedMusic(musicKey);
      
      if (cachedMusic) {
        console.log('Using cached music for:', musicKey);
        const musicUrl = `data:audio/mp3;base64,${cachedMusic.data}`;
        setMusicUrl(musicUrl);
      } else {
        console.log('Generating new music for:', musicKey);
        try {
          const res = await httpsCallable(functions, 'generateMusic')({ theme: parsed.musicTheme });
          const musicData = res.data as any;
          if (musicData.music) {
            const musicUrl = `data:audio/mp3;base64,${musicData.music}`;
            setMusicUrl(musicUrl);
            // Cache the music
            setCachedMusic(musicKey, musicData.music);
          }
        } catch (error) {
          console.error('GenerateMusic call failed:', error);
        }
      }

      // TTS Engine Sync with Enhanced Error Handling
      try {
        const r = await httpsCallable(functions, 'tts')({ text: txt.substring(0, 3000), voiceId: selectedVoice });
        const ttsData = r.data as any;
        if (ttsData && ttsData.audio) { 
          setAudioUrl(`data:audio/mpeg;base64,${ttsData.audio}`); 
          setTtsStatus('ready');
          setManualScrollMode(false); // Auto-disable manual mode when TTS works
        } else { 
          console.warn('TTS: No audio data received');
          setTtsStatus('unavailable');
          setManualScrollMode(true); // Auto-enable manual mode when TTS fails
        }
      } catch (error) { 
        console.error('TTS Error:', error);
        setTtsStatus('unavailable');
        setManualScrollMode(true); // Auto-enable manual mode on error
      }

      // Sidebar Channels
      try {
        const r = await httpsCallable(functions, 'fetchRelatedMedia')({ tags: parsed.tags || [book], book, chapter });
        const mediaData = r.data as any;
        setRelatedVideos(mediaData.videos || []);
        setRelatedSocial(mediaData.social || []);
      } catch (error) {
        console.error('Failed to fetch related media:', error);
      }

      try {
        const r = await httpsCallable(functions, 'fetchExternalGroups')({ tags: parsed.tags || [book], book, chapter });
        const groupsData = r.data as any;
        setExternalGroups(groupsData.groups || []);
      } catch (error) {
        console.error('Failed to fetch external groups:', error);
      }
    } catch (error: any) {
      console.warn('AI Insight unavailable (this is optional):', error.message);
      // Don't throw error - AI insights are optional
      setTtsStatus('unavailable');
    }
  };

  const saveJourneyLog = async (bk: string, ch: number) => {
    if (auth.currentUser) {
      const ref = doc(firestore, 'users', auth.currentUser.uid);
      await updateDoc(ref, { 
        history: arrayUnion({ book: bk, chapter: ch, timestamp: Date.now() }),
        lastRead: { book: bk, chapter: ch }
      });
      await httpsCallable(functions, 'saveProgress')({ book: bk, chapter: ch });
    }
  };

  const extractTags = async (txt: string) => {
    try {
      const extractTagsFn = httpsCallable(functions, 'extractTags');
      const result = await extractTagsFn({ text: txt });
      setTags((result.data as any).tags || [book]);
      console.log('Extracted tags:', (result.data as any).tags);
    } catch (e) {
      console.error('Tag extraction failed', e);
      setTags([book]); // Fallback to book name
    }
  };

  const saveToHistory = async (bk: string, ch: number) => {
    if (auth.currentUser) {
      const userRef = doc(firestore, 'users', auth.currentUser.uid);
      try {
        await updateDoc(userRef, {
          history: arrayUnion({ book: bk, chapter: ch, timestamp: Date.now() })
        });
      } catch (error: any) {
        if (error.message.includes('No document to update')) {
          await setDoc(userRef, { history: [{ book: bk, chapter: ch, timestamp: Date.now() }] }, { merge: true });
        } else {
          throw error;
        }
      }
    }
  };

  const addBookmark = async (verse: string) => {
    if (auth.currentUser) {
      const ref = doc(firestore, 'users', auth.currentUser.uid);
      await updateDoc(ref, { bookmarks: arrayUnion({ book, chapter, verse, timestamp: Date.now() }) });
    }
  };

  const createGroup = async () => {
    if (auth.currentUser && userLocation) {
      const createGroupFn = httpsCallable(functions, 'createGroup');
      const result = await createGroupFn({
        name: newGroupName,
        book,
        chapter,
        location: userLocation
      });
      joinGroup((result.data as any).groupId);
      setShowCreateGroup(false);
    }
  };

  const joinGroup = async (groupId: string) => {
    if (auth.currentUser) {
      const groupRef = doc(firestore, 'groups', groupId);
      await updateDoc(groupRef, { members: arrayUnion(auth.currentUser.uid) });
      const userRef = doc(firestore, 'users', auth.currentUser.uid);
      try {
        await updateDoc(userRef, { joinedGroups: arrayUnion(groupId) });
      } catch (error: any) {
        if (error.message.includes('No document to update')) {
          await setDoc(userRef, { joinedGroups: [groupId] }, { merge: true });
        } else {
          throw error;
        }
      }
    }
  };

  // Voice Recording Functions
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const audioChunks: Blob[] = [];

      recorder.ondataavailable = (event) => {
        audioChunks.push(event.data);
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Audio = reader.result as string;
          setRecordedAudio(base64Audio.split(',')[1]); // Remove data URL prefix
        };
        reader.readAsDataURL(audioBlob);
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      setMediaRecorder(recorder);
      recorder.start();
      setIsRecording(true);
      setRecordingTime(0);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Please allow microphone access to record your voice.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  const cloneVoice = async () => {
    if (!recordedAudio || !auth.currentUser) return;
    
    try {
      const cloneVoiceFn = httpsCallable(functions, 'cloneVoice');
      const result = await cloneVoiceFn({
        audioBase64: recordedAudio,
        name: `Custom Voice ${new Date().toLocaleDateString()}`
      });
      
      const voiceId = (result.data as any).voiceId;
      if (voiceId) {
        // Save to user profile
        const userRef = doc(firestore, 'users', auth.currentUser.uid);
        await updateDoc(userRef, { customVoiceId: voiceId });
        
        // Add to custom voices list
        const newVoice = { id: voiceId, name: `Custom Voice ${new Date().toLocaleDateString()}` };
        setCustomVoices(prev => [...prev, newVoice]);
        setSelectedVoice(voiceId);
        setVoiceCloneMode(false);
        setRecordedAudio(null);
        alert('Voice cloned successfully! You can now use it for TTS.');
      }
    } catch (error) {
      console.error('Voice cloning failed:', error);
      alert('Voice cloning failed. Please try again.');
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  // Cleanup media recorder on unmount
  useEffect(() => {
    return () => {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [mediaRecorder]);

  // -- PROPHETIC READER ENGINE (Centering & Locking) --
  useEffect(() => {
    const audio = audioRef.current;
    const container = scrollContainerRef.current;
    
    if (!audio || !isPlaying || ttsStatus !== 'ready') return;
    
    const words = text.split(/\s+/);
    const update = () => {
      if (audio.duration) {
        const index = Math.floor((audio.currentTime / audio.duration) * words.length);
        setCurrentWordIndex(index);
        const el = wordRefs.current[index];
        if (el && container) {
          const rect = el.getBoundingClientRect();
          const cRect = container.getBoundingClientRect();
          // Precise Viewport Centering Logic
          const scrollOffset = rect.top - cRect.top - (cRect.height / 2) + (rect.height / 2);
          container.scrollBy({ top: scrollOffset, behavior: 'smooth' });
        }
      }
    };
    audio.ontimeupdate = update;
    return () => { audio.ontimeupdate = null; };
  }, [isPlaying, text, audioUrl, ttsStatus]);

  // -- MANUAL SCROLL ENGINE --
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (manualScrollMode || ttsStatus === 'unavailable') {
        // Calculate scroll progress
        const scrollTop = container.scrollTop;
        const scrollHeight = container.scrollHeight - container.clientHeight;
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        setScrollProgress(Math.min(100, Math.max(0, progress)));

        // Update word highlighting based on scroll position
        const words = container.querySelectorAll('.word-highlight');
        const containerRect = container.getBoundingClientRect();
        const centerY = containerRect.top + containerRect.height / 2;
        
        let activeIndex = -1;
        words.forEach((word, index) => {
          const wordRect = word.getBoundingClientRect();
          if (wordRect.top <= centerY && wordRect.bottom >= centerY) {
            activeIndex = index;
          }
        });
        setCurrentWordIndex(activeIndex);
      }
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [manualScrollMode, ttsStatus]);

  // Lock manual scroll only during TTS playback
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const prevent = (e: any) => { 
        if (isPlaying && ttsStatus === 'ready' && !manualScrollMode) e.preventDefault(); 
      };
      container.addEventListener('wheel', prevent, { passive: false });
      container.addEventListener('touchmove', prevent, { passive: false });
      return () => {
        container.removeEventListener('wheel', prevent);
        container.removeEventListener('touchmove', prevent);
      };
    }
  }, [isPlaying, ttsStatus, manualScrollMode]);

  const navigateChapter = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setChapter(c => c + 1);
    } else {
      setChapter(c => Math.max(1, c - 1));
    }
    // Reset scroll position
    setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
    }, 100);
  };

  const scrollToPosition = (percentage: number) => {
    const container = scrollContainerRef.current;
    if (container && (manualScrollMode || ttsStatus === 'unavailable')) {
      const scrollHeight = container.scrollHeight - container.clientHeight;
      const targetScrollTop = (percentage / 100) * scrollHeight;
      container.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
    }
  };

  const toggleExperience = () => {
    if (isPlaying) { audioRef.current?.pause(); musicRef.current?.pause(); setIsPlaying(false); }
    else {
      if (audioRef.current && ttsStatus === 'ready') audioRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(true));
      else setIsPlaying(true);
      musicRef.current?.play().catch(() => {});
    }
  };

  const handlers = useSwipeable({
    onSwipedLeft: () => {
      // Navigate to next chapter
      navigateChapter('next');
    },
    onSwipedRight: () => {
      // Navigate to previous chapter  
      navigateChapter('prev');
    },
    preventScrollOnSwipe: true,
    // Only allow swipe navigation when not playing TTS or in manual mode
    delta: 30, // Minimum swipe distance
  });

  const isLight = theme === 'light';

  return (
    <div className={`min-h-screen ${isLight ? 'bg-amber-50 text-slate-900 theme-light' : 'bg-slate-950 text-white'} flex flex-col relative overflow-hidden transition-colors duration-700 font-sans`}>
      
      {/* CINEMATIC BACKGROUND LAYER */}
      <AnimatePresence mode="wait">
        <motion.div key={imageUrl} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-0">
          {imageUrl && <img src={imageUrl} className="w-full h-full object-cover fixed opacity-30 blur-[2px] animate-ken-burns scale-110" alt="Sacred Vision" />}
          <div className={`absolute inset-0 ${isLight ? 'bg-white/40' : 'bg-slate-950/40'}`} />
        </motion.div>
      </AnimatePresence>

      {/* SACRED HEADER DOCK */}
      <header className="relative z-30 p-3 flex justify-between items-center glass-morphism/80 border-b border-white/5">
        <button onClick={() => setShowPicker(true)} className="flex items-center gap-2 px-4 py-2 glass-morphism/60 rounded-full border border-white/10 shadow-xl hover:bg-amber-500/10 transition-all">
          <BookOpen size={16} className="text-amber-500" />
          <div className="text-left">
            <span className="text-[9px] uppercase font-black tracking-widest text-amber-500 block">Sacred Library</span>
            <span className="text-base font-serif italic font-bold">{book} {chapter}</span>
          </div>
          <ChevronUp size={12} className="text-amber-400 ml-1" />
        </button>

        <div className="flex gap-2">
          <button onClick={() => setShowMobileSidebar(!showMobileSidebar)} className="lg:hidden w-10 h-10 glass-morphism/60 rounded-full flex items-center justify-center hover:text-amber-400 transition-all shadow-lg">
            <MessageCircle size={18} />
          </button>
          <button onClick={() => setTheme(isLight ? 'dark' : 'light')} className="w-10 h-10 glass-morphism/60 rounded-full flex items-center justify-center hover:bg-amber-500/10 transition-all shadow-lg">
            {isLight ? <Moon size={18} className="text-slate-800" /> : <Sun size={18} className="text-amber-400" />}
          </button>
          <button onClick={() => setShowSidebar(true)} className="hidden lg:block w-10 h-10 glass-morphism/60 rounded-full flex items-center justify-center hover:text-amber-400 transition-all shadow-lg">
            <MessageCircle size={18} />
          </button>
          <button onClick={() => navigate('/profile')} className="w-10 h-10 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg">
            <Users size={18} />
          </button>
        </div>
      </header>

      {/* PROPHETIC CANVAS */}
      <main className="relative z-10 flex-1 flex flex-col overflow-hidden">
        {/* Manual Indicator Badge */}
        {ttsStatus === 'unavailable' && (
          <motion.div initial={{ y: -50 }} animate={{ y: 0 }} className="absolute top-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-8 py-3 bg-rose-500/20 border border-rose-500/30 rounded-full backdrop-blur-md shadow-2xl">
            <WifiOff size={14} className="text-rose-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-400">Silent Sanctuary - Manual Entry Enabled</span>
          </motion.div>
        )}

        <div ref={scrollContainerRef} className={`flex-1 ${(isPlaying && ttsStatus === 'ready' && !manualScrollMode) ? 'scroll-locked' : 'overflow-y-auto'} px-6 md:px-40 py-32 no-scrollbar relative`}>
          {/* Scroll Navigation Boundaries */}
          <AnimatePresence>
            {!isPlaying && (
              <>
                <motion.button onClick={() => navigateChapter('prev')} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} whileHover={{ opacity: 1 }} className="absolute top-10 left-1/2 -translate-x-1/2 px-10 py-3 glass-morphism rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 border border-amber-500/20">
                  Previous Revelation
                </motion.button>
                {/* Mobile Swipe Indicators */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 text-xs font-black uppercase tracking-widest md:hidden">
                  <ChevronUp size={20} className="rotate-90" />
                  <span className="block text-[8px] mt-1">Swipe</span>
                </div>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 text-xs font-black uppercase tracking-widest md:hidden">
                  <ChevronUp size={20} className="-rotate-90" />
                  <span className="block text-[8px] mt-1">Swipe</span>
                </div>
              </>
            )}
          </AnimatePresence>

          <div className="max-w-4xl mx-auto text-center">
            {chapterLoading ? (
              <div className="flex flex-col items-center gap-6 py-40 opacity-30">
                <RefreshCw className="animate-spin" size={64} />
                <span className="text-xs font-black uppercase tracking-widest">Gathering Word...</span>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-24">
                {text ? (
                  <p className={`text-4xl md:text-7xl font-serif italic leading-[1.6] ${isLight ? 'text-slate-900' : 'text-white'} drop-shadow-2xl`}>
                    {text.split(/\s+/).map((word, i) => {
                      try {
                        // Ensure word is a string, not an object
                        const wordText = typeof word === 'string' ? word : String(word || '');
                        return (
                          <span key={i} ref={el => { wordRefs.current[i] = el; }} className={`word-highlight ${i === currentWordIndex ? 'word-active' : isPlaying && currentWordIndex !== -1 ? 'word-dimmed' : ''}`}>
                            {wordText}{' '}
                            {i % 25 === 0 && !isPlaying && <Bookmark size={10} onClick={() => addBookmark(wordText)} className="inline cursor-pointer text-amber-500/30 hover:text-amber-500 ml-1" />}
                          </span>
                        );
                      } catch (error) {
                        console.error('Error rendering word:', error, word);
                        return <span key={i}>[error]</span>;
                      }
                    })}
                  </p>
                ) : (
                  <div className="text-center py-8 opacity-30">
                    <p className="text-xl font-serif italic">No scripture content available</p>
                    <p className="text-sm mt-4 opacity-50">Check console for debugging information</p>
                  </div>
                )}
                {insights && !isPlaying && (
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="glass-morphism p-12 rounded-[4rem] text-left border-amber-500/10 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
                    <Sparkles size={24} className="text-amber-500 mb-4" />
                    <p className="text-xl italic leading-relaxed opacity-80">{insights}</p>
                  </motion.div>
                )}
                <div className="py-20">
                  <button onClick={() => navigate('/gallery')} className="glass-morphism border-white/10 px-20 py-10 rounded-full text-[10px] font-black uppercase tracking-[0.5em] hover:bg-amber-500/10 transition-all shadow-2xl">Enter Sacred Vault</button>
                </div>
              </motion.div>
            )}
          </div>

          <AnimatePresence>
            {!isPlaying && (
              <motion.button onClick={() => navigateChapter('next')} initial={{ opacity: 0 }} animate={{ opacity: 0.3 }} whileHover={{ opacity: 1 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 px-10 py-3 glass-morphism rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-amber-500 border border-amber-500/20">Next Revelation</motion.button>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* DIVINE STATUS DOCK */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 p-3 md:p-4 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-4 glass-morphism/40 p-3 md:p-4 rounded-[2rem] border-white/5 shadow-2xl backdrop-blur-xl">
          
          <div className="flex items-center gap-4 px-6 border-r border-white/10 min-w-[140px]">
            {ttsStatus === 'loading' ? (
              <div className="flex gap-1 animate-pulse"><div className="w-1 h-4 bg-amber-500 rounded-full" /><span className="text-[10px] font-black uppercase text-amber-500/50">Syncing</span></div>
            ) : ttsStatus === 'ready' ? (
              <div className="flex gap-1">
                {isPlaying ? [1,2,3,4,5].map(i => <motion.div key={i} className="waveform-bar" />) : <Volume2 size={16} className="text-emerald-400" />}
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-tighter ml-1">Ready</span>
              </div>
            ) : (
              <div className="flex gap-1 opacity-60"><VolumeX size={16} className="text-rose-500" /><span className="text-[10px] font-black text-rose-500 uppercase ml-1 tracking-tighter">Manual</span></div>
            )}
          </div>

          <div className="flex items-center gap-6 flex-1 justify-center">
            <button onClick={toggleExperience} className={`w-16 h-16 rounded-full ${isPlaying ? 'bg-white/10 text-white' : 'bg-amber-500 text-black'} flex items-center justify-center hover:scale-110 transition-all shadow-xl active:scale-95`}>
              {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
            </button>

            {/* Manual Scroll Controls */}
            {(manualScrollMode || ttsStatus === 'unavailable') && (
              <div className="flex lg:hidden items-center gap-2 bg-white/5 p-2 px-3 rounded-full border border-white/5 shadow-xl mb-3">
                <button onClick={() => navigateChapter('prev')} className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center">
                  <ChevronUp size={10} className="rotate-180" />
                </button>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: `${scrollProgress}%` }} 
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-amber-400 to-amber-500" 
                    />
                  </div>
                  <span className="text-[5px] font-black text-white/40 uppercase tracking-wider">Progress</span>
                </div>
                <button onClick={() => navigateChapter('next')} className="w-5 h-5 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center">
                  <ChevronUp size={10} />
                </button>
              </div>
            )}
            
            {(manualScrollMode || ttsStatus === 'unavailable') && (
              <div className="hidden lg:flex items-center gap-3 bg-white/5 p-2 px-4 rounded-full border border-white/5 shadow-xl">
                <button onClick={() => navigateChapter('prev')} className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center">
                  <ChevronUp size={12} className="rotate-180" />
                </button>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-24 h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ width: `${scrollProgress}%` }} 
                      transition={{ duration: 0.3 }}
                      className="h-full bg-gradient-to-r from-amber-400 to-amber-500" 
                    />
                  </div>
                  <span className="text-[6px] font-black text-white/40 uppercase tracking-wider">Progress</span>
                </div>
                <button onClick={() => navigateChapter('next')} className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 transition-all flex items-center justify-center">
                  <ChevronUp size={12} />
                </button>
              </div>
            )}

            {/* TTS Speed Controls */}
            {!manualScrollMode && ttsStatus === 'ready' && (
              <div className="hidden lg:flex items-center gap-4 bg-white/5 p-2 px-6 rounded-full border border-white/5">
                <span className="text-[10px] font-black text-white/40 uppercase">Pace</span>
                <div className="flex gap-3">
                  {[0.8, 1, 1.2].map(s => (
                    <button key={s} onClick={() => setScrollSpeed(s)} className={`text-xs font-bold w-10 h-10 rounded-full transition-all ${scrollSpeed === s ? 'bg-amber-500 text-black shadow-lg' : 'hover:bg-white/10'}`}>{s}x</button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2">
              <Headphones size={16} className="opacity-40" />
              <select value={selectedVoice} onChange={e => setSelectedVoice(e.target.value)} className="bg-transparent text-xs font-black uppercase text-amber-400 outline-none cursor-pointer hover:text-amber-300 transition-all">
                <option value="JBFqnCBsd6RMkjVDRZzb" className="bg-slate-900">Gorge</option>
                <option value="EXAVITQu4vr4xnSDxMaL" className="bg-slate-900">Sarah</option>
                <option value="cgSgspJ2msm6clMCkdW9" className="bg-slate-900">Jessica</option>
                {customVoices.map(voice => (
                  <option key={voice.id} value={voice.id} className="bg-slate-900">
                    {voice.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-2">
             <button onClick={() => setShowGallery(true)} className="w-9 h-9 glass-morphism/60 rounded-full flex items-center justify-center text-purple-400 hover:bg-purple-500 hover:text-white transition-all shadow-lg"><Image size={16} /></button>
             <button onClick={() => setShowQuiz(true)} className="w-9 h-9 glass-morphism/60 rounded-full flex items-center justify-center text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all shadow-lg"><Trophy size={16} /></button>
             <button onClick={() => setShowPrayer(true)} className="w-9 h-9 glass-morphism/60 rounded-full flex items-center justify-center text-rose-400 hover:bg-rose-500 hover:text-white transition-all shadow-lg"><Heart size={16} /></button>
             <button onClick={() => setShowShare(true)} className="w-9 h-9 glass-morphism/60 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-all shadow-lg"><Share size={16} /></button>
             <button onClick={() => setShowCommand(true)} className="w-9 h-9 bg-amber-500 rounded-full flex items-center justify-center text-black shadow-xl hover:scale-110 transition-all"><Mic size={16} /></button>
             {ttsStatus === 'ready' && (
               <button 
                 onClick={() => setManualScrollMode(!manualScrollMode)} 
                 className={`w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-xl ${
                   manualScrollMode 
                     ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30' 
                     : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                 }`}
               >
                 <FastForward size={16} className={manualScrollMode ? '' : 'rotate-90'} />
               </button>
             )}
          </div>
        </div>
      </footer>

      {/* 4-CHANNEL INSIGHT SIDEBAR */}
      <AnimatePresence>
        {showSidebar && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowSidebar(false)} className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-md" />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28 }} className="fixed top-0 right-0 bottom-0 w-full max-w-md z-[120] revelation-panel p-10 overflow-y-auto no-scrollbar shadow-2xl flex flex-col gap-10 border-l border-amber-500/20">
               <div className="flex justify-between items-center border-b border-white/5 pb-6">
                 <h3 className="text-3xl font-serif italic text-amber-400">Divine Echoes</h3>
                 <button onClick={() => setShowSidebar(false)} className="p-3 hover:bg-white/5 rounded-full"><X /></button>
               </div>
               <div className="space-y-12">
                 <section>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500 mb-6 flex items-center gap-2"><Play size={10} /> SERMONS & TEACHINGS</h4>
                   <div className="space-y-4">
                     {relatedVideos.map(v => (
                       <a key={v.id} href={v.url} target="_blank" rel="noreferrer" className="block p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-400/40 transition-all shadow-lg group">
                         <p className="text-sm font-bold line-clamp-2 text-white/80 group-hover:text-white">{v.title}</p>
                         <div className="flex items-center gap-2 mt-2 opacity-40"><Play size={10} /><span className="text-[8px] font-black uppercase tracking-widest">Gather Wisdom</span></div>
                       </a>
                     ))}
                   </div>
                 </section>
                 <section>
                   <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 mb-6 flex items-center gap-2"><FastForward size={10} /> SOCIAL VITALITY</h4>
                   <div className="space-y-4">
                     {relatedSocial.map(s => (
                       <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="block p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 hover:bg-emerald-500/10 transition-all text-xs font-bold text-emerald-400 flex justify-between items-center">
                         {s.title.slice(0, 40)}... <ExternalLink size={10} />
                       </a>
                     ))}
                   </div>
                 </section>
                 <section>
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-violet-500 flex items-center gap-2"><Users size={10} /> SACRED CIRCLES</h4>
                      <button onClick={() => { if(!userLocation) navigator.geolocation.getCurrentPosition(p => setUserLocation({lat: p.coords.latitude, lng: p.coords.longitude})); }} className="text-[9px] font-black text-amber-500/60 uppercase hover:text-amber-500 transition-all">Near Me</button>
                    </div>
                    <div className="space-y-4">
                      {relatedGroups.map(g => (
                        <div key={g.id} className="p-5 rounded-3xl bg-white/5 border border-white/10 flex justify-between items-center shadow-lg">
                          <div>
                            <p className="text-sm font-bold text-white/90">{g.name}</p>
                            <p className="text-[9px] text-white/30 uppercase mt-1 tracking-tighter">Discussing {g.book} {g.chapter}</p>
                          </div>
                          <button onClick={() => navigate(`/group/${g.id}`)} className="p-3 bg-violet-500/20 text-violet-400 rounded-2xl hover:bg-violet-500 hover:text-white transition-all"><Plus size={16} /></button>
                        </div>
                      ))}
                      <div className="h-px bg-white/5 my-6" />
                      <button onClick={() => setShowCreateGroup(true)} className="w-full p-4 rounded-3xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 hover:border-amber-500/30 transition-all flex items-center justify-center gap-2 font-bold text-sm">
                        <Plus size={16} /> Create Sacred Circle
                      </button>
                      <h5 className="text-[8px] font-black text-white/20 uppercase tracking-widest mb-3">GLOBAL COMMUNITIES</h5>
                      {externalGroups.map(g => (
                        <a key={g.id} href={g.link} target="_blank" rel="noreferrer" className="block p-4 rounded-2xl bg-blue-500/5 border border-blue-500/10 hover:bg-blue-500/10 transition-all text-xs font-medium text-blue-400 italic flex justify-between items-center">
                          {g.name.slice(0, 30)}... <ExternalLink size={10} />
                        </a>
                      ))}
                    </div>
                 </section>
               </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {showMobileSidebar && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowMobileSidebar(false)}
              className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }} 
              animate={{ x: 0 }} 
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="lg:hidden fixed top-0 right-0 bottom-0 z-50 w-80 bg-black/90 backdrop-blur-xl border-l border-white/20 p-6 flex flex-col gap-6 shadow-2xl overflow-y-auto no-scrollbar"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif italic text-white">Related Content</h3>
                <button onClick={() => setShowMobileSidebar(false)} className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20">
                  <X size={16} />
                </button>
              </div>

              {/* Related Videos */}
              {relatedVideos.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-amber-300">Related Videos</h4>
                  <div className="space-y-2">
                    {relatedVideos.map((video: any) => (
                      <a key={video.id} href={video.url} target="_blank" rel="noopener noreferrer" className="block p-3 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all text-sm">
                        {video.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Social */}
              {relatedSocial.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-amber-300">Social Media</h4>
                  <div className="space-y-2">
                    {relatedSocial.map((social: any) => (
                      <a key={social.id} href={social.url} target="_blank" rel="noopener noreferrer" className="block p-3 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all text-sm">
                        {social.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Groups */}
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider mb-3 text-amber-300">Study Groups</h4>
                <div className="space-y-2">
                  {relatedGroups.map((group: any) => (
                    <div key={group.id} className="p-3 rounded-lg bg-white/10 text-white">
                      <div className="font-semibold text-sm">{group.name}</div>
                      <div className="text-xs opacity-70">{group.members?.length || 0} members</div>
                      <button onClick={() => joinGroup(group.id)} className="text-xs mt-2 text-amber-300 hover:text-amber-200">Join</button>
                    </div>
                  ))}
                </div>
                <button onClick={() => setShowCreateGroup(true)} className="w-full p-3 mt-3 rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-all flex items-center justify-center gap-2 text-sm">
                  <Plus size={16} /> Create Group
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* OVERLAY MODALS */}
      <AnimatePresence>
        {showPicker && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-6">
            <div className="w-full max-w-5xl glass-morphism p-12 rounded-[4rem] max-h-[85vh] overflow-y-auto no-scrollbar shadow-2xl border-white/5">
               <div className="flex justify-between items-center mb-10 border-b border-white/5 pb-8">
                 <h2 className="text-5xl font-serif italic">Divine Library</h2>
                 <button onClick={() => setShowPicker(false)} className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center border border-white/10 hover:scale-110 transition-all"><X /></button>
               </div>
               <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                 {books?.data?.data?.map((b: any) => (
                   <button key={b.id} onClick={() => { setBook(b.id); setChapter(1); setShowPicker(false); }} className={`p-6 rounded-[2rem] border transition-all text-left group ${book === b.id ? 'bg-amber-500 border-amber-400 text-black shadow-2xl scale-105' : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'}`}>
                     <span className="text-[10px] font-black uppercase opacity-40 block mb-1">{b.id}</span>
                     <div className="font-bold text-sm leading-tight">{b.name}</div>
                   </button>
                 ))}
               </div>
            </div>
          </motion.div>
        )}

        {showQuiz && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-3xl flex items-center justify-center p-6">
            <div className="glass-morphism p-12 rounded-[4rem] border-white/10 w-full max-w-md space-y-10 text-center relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
               <h2 className="text-3xl font-serif italic text-emerald-400">Divine Wisdom</h2>
               {quiz ? (
                 <div className="space-y-8">
                   <p className="text-lg text-white/90 leading-relaxed font-medium">{quiz.question}</p>
                   <div className="space-y-3">
                     {quiz.options.map((opt: string, i: number) => (
                       <button key={i} onClick={() => { alert(opt === quiz.answer ? '✅ Faith!' : '❌ Seek again.'); setShowQuiz(false); }} className="w-full bg-white/5 border border-white/10 p-5 rounded-[2rem] hover:bg-emerald-500/20 hover:border-emerald-500/40 transition-all font-bold text-sm tracking-tight">{opt}</button>
                     ))}
                   </div>
                 </div>
               ) : <div className="py-20 opacity-30 italic">Seeking revelation...</div>}
               <button onClick={() => setShowQuiz(false)} className="text-[9px] font-black uppercase text-white/20 tracking-[0.4em] hover:text-white transition-all">Dismiss Quiz</button>
            </div>
          </motion.div>
        )}

        {showPrayer && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-3xl flex items-center justify-center p-6">
            <div className="glass-morphism p-12 rounded-[4rem] border-white/10 w-full max-w-md space-y-12 text-center shadow-2xl relative">
               <div className="absolute -top-12 left-1/2 -translate-x-1/2"><Heart className="text-rose-500 animate-pulse" size={80} /></div>
               <h2 className="text-3xl font-serif italic text-rose-400 pt-8">The Altar of Prayer</h2>
               <p className="text-2xl italic text-white/80 leading-relaxed font-light">"{prayer || "Ask and it shall be given..."}"</p>
               <button onClick={() => setShowPrayer(false)} className="w-full bg-rose-500 text-white p-7 rounded-[2.5rem] font-black uppercase text-xs tracking-[0.4em] shadow-xl hover:scale-105 transition-all">Amen</button>
            </div>
          </motion.div>
        )}

      {/* Share Modal */}
      <AnimatePresence>
        {showShare && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-md flex items-center justify-center p-6">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 p-8 rounded-[3rem] max-w-md w-full shadow-2xl text-center">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-serif italic text-white">Share Journey</h2>
                <button onClick={() => setShowShare(false)} className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-all">
                  <X size={16} className="text-white" />
                </button>
              </div>
              <div className="space-y-6">
                <p className="text-slate-300">Share your sacred journey with others</p>
                <button onClick={() => {
                  // Share functionality - copy current URL to clipboard
                  navigator.clipboard.writeText(window.location.href);
                  alert('Journey link copied to clipboard!');
                  setShowShare(false);
                }} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-4 rounded-2xl font-bold uppercase text-xs tracking-widest transition-all">
                  Share Link
                </button>
                <button onClick={() => setShowShare(false)} className="w-full mt-6 bg-slate-700 hover:bg-slate-600 text-white p-4 rounded-2xl font-bold uppercase text-xs tracking-widest transition-all">
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

        {showCommand && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-8">
            <div className="w-full max-w-2xl text-center space-y-8">
               <div className="flex justify-between items-center mb-8">
                 <h2 className="text-4xl font-serif italic text-amber-400">
                   {voiceCloneMode ? 'Voice Cloning' : 'Divine Command'}
                 </h2>
                 <button onClick={() => setShowCommand(false)} className="p-3 hover:bg-white/5 rounded-full transition-all">
                   <X size={20} className="text-white/60" />
                 </button>
               </div>

               {/* Mode Toggle */}
               <div className="flex justify-center gap-4 mb-8">
                 <button
                   onClick={() => setVoiceCloneMode(false)}
                   className={`px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${
                     !voiceCloneMode 
                       ? 'bg-amber-500 text-black shadow-xl' 
                       : 'bg-white/10 text-white/60 hover:bg-white/20'
                   }`}
                 >
                   Voice Command
                 </button>
                 <button
                   onClick={() => setVoiceCloneMode(true)}
                   className={`px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${
                     voiceCloneMode 
                       ? 'bg-purple-500 text-black shadow-xl' 
                       : 'bg-white/10 text-white/60 hover:bg-white/20'
                   }`}
                 >
                   Clone Voice
                 </button>
               </div>

               {!voiceCloneMode ? (
                 // Voice Command Mode
                 <div className="space-y-8">
                   <motion.div 
                     animate={{ scale: isRecording ? [1, 1.1, 1] : 1 }} 
                     transition={{ repeat: isRecording ? Infinity : 0, duration: 2 }} 
                     className="inline-block p-12 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400"
                   >
                     <Mic size={80} className={isRecording ? 'text-red-400' : ''} />
                   </motion.div>
                   
                   <div className="space-y-4">
                     <p className="text-white/60 text-sm">
                       {isRecording ? 'Listening...' : 'Tap the microphone to speak'}
                     </p>
                     {isRecording && (
                       <div className="text-2xl font-mono text-amber-400">
                         {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                       </div>
                     )}
                   </div>

                   <div className="flex justify-center gap-4">
                     {!isRecording ? (
                       <button
                         onClick={startRecording}
                         className="px-8 py-4 bg-amber-500 text-black rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
                       >
                         Start Recording
                       </button>
                     ) : (
                       <button
                         onClick={stopRecording}
                         className="px-8 py-4 bg-red-500 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
                       >
                         Stop Recording
                       </button>
                     )}
                   </div>

                   <input 
                     autoFocus 
                     value={commandText} 
                     onChange={e => setCommandText(e.target.value)} 
                     onKeyDown={e => e.key === 'Enter' && httpsCallable(functions, 'aiInsight')({ prompt: `Navigate Bible to: ${commandText}` }).then((r:any) => { const p = JSON.parse(r.data.content); setBook(p.book); setChapter(p.chapter); setShowCommand(false); setCommandText(''); })} 
                     placeholder="Or type your command here..." 
                     className="w-full bg-transparent border-b border-white/10 py-4 text-xl text-center outline-none focus:border-amber-500 transition-all font-serif italic text-white placeholder:opacity-30" 
                   />
                 </div>
               ) : (
                 // Voice Cloning Mode
                 <div className="space-y-8">
                   <motion.div 
                     animate={{ scale: isRecording ? [1, 1.2, 1] : 1 }} 
                     transition={{ repeat: isRecording ? Infinity : 0, duration: 1.5 }} 
                     className="inline-block p-12 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400"
                   >
                     <Mic size={80} className={isRecording ? 'text-red-400 animate-pulse' : ''} />
                   </motion.div>
                   
                   <div className="space-y-4">
                     <p className="text-white/80 text-sm">
                       {isRecording ? 'Recording your voice...' : 'Record 30 seconds of your voice'}
                     </p>
                     <p className="text-white/50 text-xs">
                       Speak clearly and naturally for best results
                     </p>
                     {isRecording && (
                       <div className="text-2xl font-mono text-purple-400">
                         {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                       </div>
                     )}
                   </div>

                   {recordedAudio && !isRecording && (
                     <div className="space-y-4">
                       <audio 
                         src={`data:audio/webm;base64,${recordedAudio}`} 
                         controls 
                         className="w-full max-w-sm mx-auto"
                       />
                       <p className="text-green-400 text-sm">Recording complete! Ready to clone.</p>
                     </div>
                   )}

                   <div className="flex justify-center gap-4">
                     {!recordedAudio && !isRecording && (
                       <button
                         onClick={startRecording}
                         className="px-8 py-4 bg-purple-500 text-black rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
                       >
                         Start Recording
                       </button>
                     )}
                     
                     {isRecording && (
                       <button
                         onClick={stopRecording}
                         className="px-8 py-4 bg-red-500 text-white rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
                       >
                         Stop Recording
                       </button>
                     )}
                     
                     {recordedAudio && !isRecording && (
                       <>
                         <button
                           onClick={cloneVoice}
                           className="px-8 py-4 bg-green-500 text-black rounded-full font-black text-xs uppercase tracking-widest shadow-xl hover:scale-105 transition-all"
                         >
                           Clone Voice
                         </button>
                         <button
                           onClick={() => setRecordedAudio(null)}
                           className="px-8 py-4 bg-white/10 text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all"
                         >
                           Re-record
                         </button>
                       </>
                     )}
                   </div>
                 </div>
               )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Group Modal */}
      <AnimatePresence>
        {showCreateGroup && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-md flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 p-8 rounded-[3rem] max-w-md w-full shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif italic text-white">Create Sacred Group</h2>
                <button onClick={() => setShowCreateGroup(false)} className="w-10 h-10 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-all">
                  <X size={16} className="text-white" />
                </button>
              </div>
              <input 
                value={newGroupName} 
                onChange={e => setNewGroupName(e.target.value)} 
                placeholder="Group Name" 
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white mb-4 outline-none focus:ring-2 focus:ring-amber-500/50"
              />
              <div className="flex gap-4">
                <button onClick={createGroup} className="flex-1 bg-amber-500/20 border border-amber-400/30 text-amber-400 p-4 rounded-xl font-bold hover:bg-amber-500/30 hover:border-amber-400/50 transition-all">Create</button>
                <button onClick={() => setShowCreateGroup(false)} className="flex-1 bg-white/10 text-white p-4 rounded-xl hover:bg-white/20 transition-all">Cancel</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Complete Gallery Modal from Backup */}
      <AnimatePresence>
        {showGallery && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex items-center justify-center p-6">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-600 p-8 rounded-[3rem] max-w-6xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-serif italic text-white">Sacred Gallery</h2>
                <button onClick={() => setShowGallery(false)} className="w-12 h-12 bg-slate-700 hover:bg-slate-600 rounded-full flex items-center justify-center transition-all">
                  <X size={20} className="text-white" />
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Image size={20} className="text-blue-400" />
                    <h3 className="text-xl font-bold text-white">Cached Images</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {getAllCachedImages().map((img, i) => (
                      <div key={i} className="relative group cursor-pointer" onClick={() => setImageUrl(`data:image/png;base64,${img.data}`)}>
                        <img src={`data:image/png;base64,${img.data}`} className="w-full h-24 object-cover rounded-lg" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-end justify-center pb-1">
                          <span className="text-white text-xs font-bold">{img.book} {img.chapter}</span>
                        </div>
                        {i === 0 && (
                          <div className="absolute top-1 left-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                            NEWEST
                          </div>
                        )}
                        <div className="absolute top-1 right-1 bg-amber-500 text-black text-xs px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          Set BG
                        </div>
                      </div>
                    ))}
                    {getAllCachedImages().length === 0 && (
                      <p className="text-slate-400 col-span-full text-center py-8">No cached images yet</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Music size={20} className="text-amber-400" />
                    <h3 className="text-xl font-bold text-white">Cached Music</h3>
                  </div>
                  <div className="space-y-2">
                    {getAllCachedMusic().map((music, i) => (
                      <div key={i} className="flex items-center justify-between bg-slate-700/50 p-3 rounded-xl relative">
                        <div className="flex items-center gap-2">
                          {i === 0 && (
                            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                              NEWEST
                            </div>
                          )}
                          <span className="text-white text-sm">{music.book} {music.chapter}</span>
                        </div>
                        <audio src={`data:audio/mp3;base64,${music.data}`} controls className="h-8" />
                      </div>
                    ))}
                    {getAllCachedMusic().length === 0 && (
                      <p className="text-slate-400 text-center py-8">No cached music yet</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <audio ref={musicRef} src={musicUrl} loop className="hidden" />
      <audio ref={audioRef} src={audioUrl} className="hidden" />
    </div>
  );
};

const HeavenlyVault: React.FC = () => {
  const navigate = useNavigate();
  const [artifacts, setArtifacts] = useState<any[]>([]);
  const [cachedItems, setCachedItems] = useState<any[]>([]);

  useEffect(() => {
    if (auth.currentUser) {
      // Sync with Firestore heavenly_gallery collection
      const q = query(collection(firestore, `users/${auth.currentUser?.uid}/heavenly_gallery`), orderBy('timestamp', 'desc'));
      const unsubscribe = onSnapshot(q, (snap) => {
        const firestoreArtifacts = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setArtifacts(firestoreArtifacts);
        
        // Also get localStorage cached items
        const local = [];
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith('bible-image-')) {
            try { 
              const cached = JSON.parse(localStorage.getItem(key)!);
              // Only add if not already in Firestore
              if (!firestoreArtifacts.some((art: any) => art.bookId === cached.book && art.chapter === cached.chapter)) {
                local.push({...cached, id: key}); 
              }
            } catch(e) {}
          }
        }
        setCachedItems(local);
      });
      
      return unsubscribe;
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10 md:p-24 overflow-y-auto no-scrollbar">
      <header className="flex justify-between items-end mb-24 max-w-7xl mx-auto">
        <div>
          <h1 className="text-7xl font-serif italic tracking-tighter">Sacred Vault</h1>
          <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.6em] mt-2">Forged Revelations & Local Artifacts</p>
        </div>
        <button onClick={() => navigate('/journey')} className="w-16 h-16 glass-morphism rounded-full flex items-center justify-center hover:scale-110 transition-all shadow-2xl border border-white/10"><X size={28} /></button>
      </header>

      <div className="max-w-7xl mx-auto">
        {[...artifacts, ...cachedItems].length === 0 ? (
          <div className="min-h-[60vh] flex flex-col items-center justify-center">
            <div className="h-[50vh] bg-white/5 rounded-[4rem] border-2 border-dashed border-white/5 flex flex-col items-center justify-center text-slate-700 gap-8 max-w-2xl mx-auto">
              <Trophy size={64} opacity={0.2} />
              <span className="text-[10px] font-black uppercase tracking-[0.5em] opacity-40">Thy sanctuary is yet silent.</span>
              <button onClick={() => navigate('/journey')} className="mt-8 bg-amber-500 text-black px-12 py-6 rounded-[2rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-xl hover:bg-amber-400 transition-all">
                Begin Sacred Journey
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-40">
            {[...artifacts, ...cachedItems].map((art, i) => (
              <motion.div key={art.id || i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }} className="group relative aspect-[4/5] rounded-[4rem] overflow-hidden glass-morphism border-white/5 shadow-2xl">
                <img src={art.imageUrl || (art.data ? `data:image/png;base64,${art.data}` : '')} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Artifact" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-12 left-12">
                   <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest block mb-2">Divine Artifact</span>
                   <h3 className="text-3xl font-serif italic">{art.book || art.bookId} Chapter {art.chapter}</h3>
                   <p className="text-[9px] opacity-30 mt-1 uppercase">Saved {new Date(art.timestamp).toLocaleDateString()}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();
  const [status, setStatus] = useState<any>(null);
  const [amount, setAmount] = useState(10);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const isLight = theme === 'light';

  useEffect(() => {
    if (auth.currentUser) {
      return onSnapshot(doc(firestore, 'users', auth.currentUser.uid), snap => setStatus(snap.data()));
    }
  }, []);

  const handleBuyCredits = async (e: React.FormEvent) => {
    e.preventDefault();
    const card = elements?.getElement(CardElement);
    if (!card || !stripe) return;
    const { paymentMethod } = await stripe.createPaymentMethod({ type: 'card', card });
    if (paymentMethod) {
      await httpsCallable(functions, 'buyCredits')({ amount, paymentMethodId: paymentMethod.id });
      alert('Energy Recharged!');
    }
  };

  return (
    <div className={`h-screen ${theme === 'light' ? 'bg-white' : 'bg-slate-900'} ${theme === 'light' ? 'text-slate-900' : 'text-white'} p-6 md:p-10 overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-slate-200`}>
      <div className="max-w-7xl mx-auto space-y-8 pb-20">
          <header className="flex justify-between items-end mb-8">
             <div>
               <h1 className={`text-6xl md:text-7xl font-serif italic tracking-tighter ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Seeker Profile</h1>
               <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.5em] mt-2">Identity within the Sanctuary</p>
             </div>
             <div className="flex gap-3">
               <button onClick={() => setTheme(isLight ? 'dark' : 'light')} className={`w-12 h-12 ${theme === 'light' ? 'bg-slate-100 border-slate-300' : 'bg-slate-800 border-slate-600'} rounded-full flex items-center justify-center hover:scale-110 transition-all border`}>
                 {isLight ? <Moon size={18} className="text-slate-600" /> : <Sun size={18} className="text-amber-500" />}
               </button>
               <button onClick={() => navigate('/journey')} className={`w-12 h-12 ${theme === 'light' ? 'bg-slate-100 border-slate-300' : 'bg-slate-800 border-slate-600'} rounded-full flex items-center justify-center hover:scale-110 transition-all border`}><X className={theme === 'light' ? 'text-slate-600' : 'text-white'} /></button>
             </div>
          </header>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Left Column - User Info & Subscription */}
            <div className="xl:col-span-1 space-y-6">
              <div className={`${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-800 border-slate-600'} p-6 rounded-2xl text-center space-y-6 border h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-amber-500 scrollbar-track-slate-200`}>
                 <div className="w-24 h-24 bg-amber-500 rounded-full mx-auto p-1 border-4 border-amber-600 overflow-hidden flex-shrink-0">
                   <img src={auth.currentUser?.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=seeker'} className="w-full h-full rounded-full object-cover" alt="User" />
                 </div>
                 <div className="space-y-2">
                   <h2 className={`text-2xl font-serif italic ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>{status?.displayName || 'Seeker'}</h2>
                   <p className={`${theme === 'light' ? 'text-slate-500' : 'text-slate-400'} text-xs font-medium`}>{auth.currentUser?.email || auth.currentUser?.phoneNumber}</p>
                 </div>
                 <div className="space-y-1">
                   <span className={`text-[10px] font-black uppercase ${theme === 'light' ? 'text-slate-400' : 'text-slate-500'} tracking-widest block`}>Energy Essence</span>
                   <p className="text-4xl font-black text-amber-500 tracking-tighter">{status?.credits?.toLocaleString() || 0}</p>
                 </div>
                 <button onClick={() => auth.signOut().then(() => navigate('/'))} className="w-full bg-red-500 text-white py-3 rounded-xl font-black uppercase text-[9px] tracking-widest hover:bg-red-600 transition-all">Depart Sanctuary</button>
              </div>

              {/* Donations Section */}
              <div className={`${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-800 border-slate-600'} p-6 rounded-2xl border`}>
                <h2 className={`text-lg font-bold mb-4 flex items-center gap-3 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}><Heart className="text-red-500" /> Support Our Mission</h2>
                <p className={`${theme === 'light' ? 'text-slate-600' : 'text-slate-400'} text-sm mb-4 leading-relaxed`}>BibleJourney is free for everyone. Your donations help us bring God's word to more seekers worldwide.</p>
                <button onClick={() => window.open('https://donate.biblejourney.app', '_blank')} className="w-full bg-amber-500 text-white p-4 rounded-xl font-black uppercase text-[9px] tracking-[0.2em] hover:bg-amber-600 transition-all">Make Donation</button>
              </div>
            </div>

            {/* Right Column - Journey Data */}
            <div className="xl:col-span-3 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className={`${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-800 border-slate-600'} p-6 rounded-2xl border h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-slate-200`}>
                  <h2 className={`text-xl font-serif italic mb-4 flex items-center gap-3 text-amber-500 sticky top-0 ${theme === 'light' ? 'bg-white' : 'bg-slate-800'} py-2 px-2 -mx-2`}><Bookmark /> Bookmarks</h2>
                  <div className="space-y-3">
                    {status?.bookmarks?.map((b: any, i: number) => (
                      <div key={i} className={`p-4 ${theme === 'light' ? 'bg-slate-100/80 border-slate-200' : 'bg-white/5'} rounded-2xl border ${theme === 'light' ? 'border-slate-200' : 'border-white/5'} text-sm italic opacity-70 hover:opacity-100 transition-all shadow-inner`}>
                        <div className="text-[9px] font-black uppercase tracking-widest mb-1 text-amber-500/60">{b.book} {b.chapter}</div>
                        "{b.verse.slice(0, 80)}..."
                      </div>
                    ))}
                    {(!status?.bookmarks || status.bookmarks.length === 0) && (
                      <p className={`${theme === 'light' ? 'text-slate-400' : 'text-slate-500'} text-center py-8 italic`}>No bookmarks yet</p>
                    )}
                  </div>
                </div>
                
                <div className={`${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-800 border-slate-600'} p-6 rounded-2xl border h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-slate-200`}>
                  <h2 className={`text-xl font-serif italic mb-4 flex items-center gap-3 text-amber-500 sticky top-0 ${theme === 'light' ? 'bg-white' : 'bg-slate-800'} py-2 px-2 -mx-2`}><History /> Journey Log</h2>
                  <div className="space-y-3">
                    {status?.history?.slice(0, 20).map((h: any, i: number) => (
                      <div key={i} className={`p-4 ${theme === 'light' ? 'bg-slate-100/80 border-slate-200' : 'bg-white/5'} rounded-2xl border ${theme === 'light' ? 'border-slate-200' : 'border-white/5'} text-sm flex justify-between items-center group`}>
                        <div>
                          <p className={`font-bold ${theme === 'light' ? 'text-slate-800' : 'text-white'}`}>{h.book} Ch {h.chapter}</p>
                          <p className={`text-[9px] ${theme === 'light' ? 'text-slate-500' : 'opacity-40'}`}>{new Date(h.timestamp).toLocaleDateString()}</p>
                        </div>
                        <button onClick={() => navigate(`/journey?book=${h.book}&chapter=${h.chapter}`)} className="p-2 bg-amber-500/20 text-amber-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all"><ChevronUp className="rotate-90" size={16} /></button>
                      </div>
                    ))}
                    {(!status?.history || status.history.length === 0) && (
                      <p className={`${theme === 'light' ? 'text-slate-400' : 'text-slate-500'} text-center py-8 italic`}>No journey history yet</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Energy Recharge Section */}
              <section className={`${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-800 border-slate-600'} p-8 rounded-2xl border`}>
                <h2 className={`text-2xl font-serif italic mb-6 flex items-center gap-3 text-green-500 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}><CreditCard /> Recharge Energy</h2>
                <form onSubmit={handleBuyCredits} className="space-y-6">
                  <div className={`flex items-center gap-4 ${theme === 'light' ? 'bg-slate-100 border-slate-200' : 'bg-slate-700 border-slate-600'} p-4 rounded-xl border`}>
                    <span className={`${theme === 'light' ? 'text-slate-600' : 'text-slate-400'} font-bold text-xl`}>$</span>
                    <input type="number" value={amount} onChange={e => setAmount(+e.target.value)} className={`bg-transparent text-2xl font-black ${theme === 'light' ? 'text-slate-900' : 'text-white'} flex-1 outline-none`} />
                    <span className={`text-xs ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'} uppercase font-black tracking-widest`}>USD Energy</span>
                  </div>
                  <div className={`${theme === 'light' ? 'bg-slate-100 border-slate-200' : 'bg-slate-700 border-slate-600'} p-6 rounded-xl border`}>
                    <CardElement options={{ style: { base: { fontSize: '16px', color: theme === 'light' ? '#1e293b' : '#fff', '::placeholder': { color: theme === 'light' ? '#64748b' : '#444' } } } }} />
                  </div>
                  <button type="submit" className="w-full bg-green-500 text-white py-6 rounded-xl font-black uppercase text-xs tracking-[0.4em] hover:bg-green-600 transition-all active:scale-95">Recharge {amount * 10000} Energy</button>
                </form>
              </section>

              {/* Comprehensive Donations Section */}
              <section className={`${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-800 border-slate-600'} p-8 rounded-2xl border`}>
                <h2 className={`text-3xl font-serif italic mb-8 flex items-center gap-3 text-amber-500 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}><Heart /> Support Our Ministry</h2>
                <div className="space-y-8">
                  {/* Mission Statement */}
                  <div className={`p-6 ${theme === 'light' ? 'bg-amber-50 border-amber-200' : 'bg-amber-500/10 border-amber-500/20'} rounded-xl border`}>
                    <h3 className={`text-xl font-bold mb-3 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>Our Mission</h3>
                    <p className={`${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} leading-relaxed`}>
                      BibleJourney is completely free for everyone. We believe God's word should be accessible to all seekers, regardless of financial situation. Your generous donations help us maintain servers, develop new features, and reach more people worldwide with interactive Bible experiences.
                    </p>
                  </div>

                  {/* Corporate Donors Section */}
                  <div>
                    <h3 className={`text-xl font-bold mb-4 flex items-center gap-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}><Building className="text-blue-500" /> Corporate Partners</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className={`p-4 ${theme === 'light' ? 'bg-blue-50 border-blue-200' : 'bg-blue-500/10 border-blue-500/20'} rounded-lg border`}>
                        <h4 className="font-bold text-blue-500 mb-2">ElevenLabs</h4>
                        <p className={`text-sm ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} mb-3`}>AI Voice Technology Partner</p>
                        <p className={`text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                          We're seeking voice credits through their corporate social responsibility program to provide free TTS narration for all users.
                        </p>
                      </div>
                      <div className={`p-4 ${theme === 'light' ? 'bg-green-50 border-green-200' : 'bg-green-500/10 border-green-500/20'} rounded-lg border`}>
                        <h4 className="font-bold text-green-500 mb-2">HuggingFace</h4>
                        <p className={`text-sm ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} mb-3`}>AI Model Infrastructure Partner</p>
                        <p className={`text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                          Seeking compute credits and model access through their community grant program for Christian educational applications.
                        </p>
                      </div>
                      <div className={`p-4 ${theme === 'light' ? 'bg-amber-50 border-amber-200' : 'bg-amber-500/10 border-amber-500/20'} rounded-lg border`}>
                        <h4 className="font-bold text-amber-500 mb-2">OpenAI</h4>
                        <p className={`text-sm ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} mb-3`}>AI Insights Partner</p>
                        <p className={`text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                          Requesting API credits through their nonprofit program to provide free AI-generated insights and reflections.
                        </p>
                      </div>
                      <div className={`p-4 ${theme === 'light' ? 'bg-slate-100 border-slate-300' : 'bg-slate-700 border-slate-600'} rounded-lg border`}>
                        <h4 className="font-bold text-slate-500 mb-2">Your Company?</h4>
                        <p className={`text-sm ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'} mb-3`}>Partner With Us</p>
                        <p className={`text-xs ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
                          Join us in spreading God's word through technology. Contact partnerships@biblejourney.app
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Transparency Section */}
                  <div className={`p-6 ${theme === 'light' ? 'bg-slate-100 border-slate-200' : 'bg-slate-700 border-slate-600'} rounded-xl border`}>
                    <h3 className={`text-lg font-bold mb-3 flex items-center gap-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}><Eye className="text-amber-500" /> Transparency</h3>
                    <ul className={`space-y-2 ${theme === 'light' ? 'text-slate-700' : 'text-slate-300'}`}>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">100% free access to all Bible content and features</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">No premium features or paywalls</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Corporate partnerships used solely for operational costs</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">Quarterly impact reports published for all donors</span>
                      </li>
                    </ul>
                  </div>

                  {/* Donation Options */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <button onClick={() => window.open('https://donate.biblejourney.app', '_blank')} className="bg-amber-500 text-white p-6 rounded-xl font-black uppercase text-xs tracking-[0.2em] hover:bg-amber-600 transition-all transform hover:scale-105">
                      <Heart className="mx-auto mb-2" size={24} />
                      Personal Donation
                    </button>
                    <button onClick={() => window.open('mailto:partnerships@biblejourney.app', '_blank')} className="bg-blue-500 text-white p-6 rounded-xl font-black uppercase text-xs tracking-[0.2em] hover:bg-blue-600 transition-all transform hover:scale-105">
                      <Building className="mx-auto mb-2" size={24} />
                      Corporate Partnership
                    </button>
                  </div>
                </div>
              </section>
            </div>
        </div>
      </div>
    </div>
  );
};

const Success: React.FC = () => (
  <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-8 text-center space-y-8">
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-32 h-32 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/40">
       <CheckCircle size={64} className="text-emerald-400" />
    </motion.div>
    <div className="space-y-2">
      <h1 className="text-5xl font-serif italic">Divine Alignment Successful!</h1>
      <p className="text-white/40 max-w-md mx-auto">Thy offering has been accepted. Unlimited immersion and deep artifacts now await thy presence.</p>
    </div>
    <button onClick={() => window.location.href = '/#/journey'} className="bg-emerald-500 text-black px-16 py-6 rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all">Re-Enter Sanctuary</button>
  </div>
);

const Cancel: React.FC = () => (
  <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-8 text-center space-y-8">
    <X size={64} className="text-rose-500 opacity-20" />
    <h1 className="text-4xl font-serif italic opacity-40">Immersion Postponed</h1>
    <Link to="/profile" className="bg-white/5 border border-white/10 px-12 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest">Return to Profile</Link>
  </div>
);

const GroupChat: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [group, setGroup] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    onSnapshot(doc(firestore, 'groups', id), snap => setGroup(snap.data()));
    const q = query(collection(firestore, `groups/${id}/messages`), orderBy('timestamp'));
    return onSnapshot(q, snap => setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() }))));
  }, [id]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !id || !auth.currentUser) return;
    await httpsCallable(functions, 'addMessage')({ groupId: id, text: newMessage });
    setNewMessage('');
  };

  if (!group) return <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-6"><RefreshCw className="animate-spin text-amber-500/30" size={64} /><span className="uppercase font-black text-xs opacity-20 tracking-widest">Aligning The Circle...</span></div>;

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 flex flex-col items-center">
      <div className="w-full max-w-4xl flex-1 flex flex-col glass-morphism rounded-[4rem] p-10 md:p-14 border-white/5 shadow-2xl relative overflow-hidden">
        <header className="flex justify-between items-center mb-12 pb-8 border-b border-white/5 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-violet-500/20 rounded-full flex items-center justify-center border border-violet-500/30 shadow-lg"><Users className="text-violet-400" /></div>
            <div>
              <h1 className="text-4xl font-serif italic text-amber-400 leading-none">{group.name}</h1>
              <p className="text-[10px] font-black uppercase text-white/30 mt-2 tracking-widest">Gathered in {group.book} Ch {group.chapter}</p>
            </div>
          </div>
          <button onClick={() => navigate('/journey')} className="w-14 h-14 glass-morphism rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-xl border border-white/10"><X size={24} /></button>
        </header>

        <div className="flex-1 overflow-y-auto space-y-6 mb-10 no-scrollbar pr-4 custom-scrollbar relative z-10">
          {messages.map(m => (
            <div key={m.id} className={`flex flex-col ${m.userId === auth.currentUser?.uid ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[80%] p-6 rounded-[2.5rem] shadow-xl ${m.userId === auth.currentUser?.uid ? 'bg-amber-500 text-black rounded-tr-none' : 'bg-white/5 border border-white/10 rounded-tl-none'}`}>
                <p className="text-sm font-medium leading-relaxed">{m.text}</p>
              </div>
              <span className="text-[8px] font-black opacity-30 mt-3 uppercase tracking-widest">Seeker {m.userId.slice(0,6)}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-4 p-4 glass-morphism rounded-[3rem] border-white/10 shadow-2xl relative z-10">
          <input value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder="Share thy revelation with the Circle..." className="flex-1 bg-transparent px-8 outline-none text-sm font-medium placeholder:text-white/20" />
          <button onClick={sendMessage} className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center text-black shadow-xl hover:scale-105 active:scale-95 transition-all">
             <Sparkles size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
