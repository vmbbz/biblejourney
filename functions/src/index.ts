import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import FormData from 'form-data';
import Stripe from 'stripe';
import cors from 'cors';

admin.initializeApp();
const db = admin.firestore();

// CORS configuration
const corsHandler = cors({ origin: true, credentials: true });

// Helper to get environment variables safely
const getEnv = (key: string): string => {
  const val = process.env[key] || '';
  if (!val) console.warn(`Warning: Environment variable ${key} is not set.`);
  return val;
};

// Initialize Stripe
const stripeSecretKey = getEnv('STRIPE_SECRET_KEY');
// Using the version provided in the user's reference code
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey, { apiVersion: '2023-10-16' }) : null;

/**
 * BIBLE API SERVICES (Crucial Source - Always Runs)
 */

// Simple in-memory cache for Bible chapters (since Functions are stateless)
const bibleCache = new Map<string, any>();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

export const fetchBible = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    console.log('fetchBible called');
    console.log('Method:', req.method);
    console.log('Body:', req.body);
    
    if (req.method !== 'POST') {
      res.status(405).send('Method not allowed');
      return;
    }
    
    const { book, chapter, bibleVersion = 'de4e12af7f28f599-01' } = req.body.data || req.body;
    const apiKey = getEnv('BIBLE_API_KEY');
    console.log('API Key exists:', !!apiKey);
    
    if (!apiKey) {
      console.error("Critical: BIBLE_API_KEY is missing.");
      res.status(500).json({ error: 'Scripture source is currently offline.' });
      return;
    }
    
    const cacheKey = `${book}-${chapter}-${bibleVersion}`;
    const now = Date.now();
    
    // Check cache first
    const cached = bibleCache.get(cacheKey);
    if (cached && (now - cached.timestamp) < CACHE_TTL) {
      console.log('Cache hit for:', cacheKey);
      res.json({ data: cached.data });
      return;
    }
    
    console.log('Cache miss, fetching from Bible API:', cacheKey);
    
    try {
      // Step 1: Find the correct book ID
      const booksUrl = `https://rest.api.bible/v1/bibles/${bibleVersion}/books`;
      console.log('Fetching books list from URL:', booksUrl);
      
      const booksResponse = await axios.get(booksUrl, {
        headers: { 'api-key': apiKey }
      });
      
      const booksList = booksResponse.data.data;
      const bookData = booksList.find((b: any) => b.id === book || b.id.toUpperCase() === book.toUpperCase());
      
      if (!bookData) {
        console.error(`Book ${book} not found in version ${bibleVersion}`);
        res.status(404).json({ error: `Book ${book} not found` });
        return;
      }
      
      console.log(`Found book: ${bookData.name} (${bookData.id})`);

      // Step 2: Get all chapters for this book to find the chapter ID
      const chaptersUrl = `https://rest.api.bible/v1/bibles/${bibleVersion}/books/${bookData.id}/chapters`;
      console.log('Fetching chapters list from URL:', chaptersUrl);
      
      const chaptersResponse = await axios.get(chaptersUrl, {
        headers: { 'api-key': apiKey }
      });
      
      const chapters = chaptersResponse.data.data;
      const chapterId = chapters.find((ch: any) => ch.number === chapter.toString())?.id;
      
      if (!chapterId) {
        console.error(`Chapter ${chapter} not found in book ${book}`);
        res.status(404).json({ error: 'Chapter not found' });
        return;
      }
      
      // Step 3: Get the chapter content
      const chapterUrl = `https://rest.api.bible/v1/bibles/${bibleVersion}/chapters/${chapterId}`;
      console.log('Fetching chapter content from URL:', chapterUrl);
      
      const chapterResponse = await axios.get(chapterUrl, {
        headers: { 'api-key': apiKey }
      });
      
      console.log('Chapter content API call successful, response status:', chapterResponse.status);
      
      // Cache the result
      const resultData = { data: chapterResponse.data };
      bibleCache.set(cacheKey, {
        data: resultData,
        timestamp: now
      });
      
      console.log('Cached new data for:', cacheKey);
      res.json(resultData);
    } catch (error: any) {
      console.error("Bible Fetch Error:", error.message);
      res.status(500).json({ error: 'Failed to fetch scripture.' });
    }
  });
});

export const fetchBibleBooks = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    console.log('fetchBibleBooks called');
    console.log('Method:', req.method);
    console.log('Body:', req.body);
    
    if (req.method !== 'POST') {
      console.log('Method not allowed, returning 405');
      res.status(405).send('Method not allowed');
      return;
    }
    
    const apiKey = getEnv('BIBLE_API_KEY');
    console.log('API Key exists:', !!apiKey);
    
    if (!apiKey) {
      console.log('API Key missing, returning 500');
      res.status(500).json({ error: 'Bible API Key missing' });
      return;
    }

    try {
      console.log('Making API call to Bible API...');
      const response = await axios.get('https://rest.api.bible/v1/bibles/de4e12af7f28f599-01/books', {
        headers: { 'api-key': apiKey }
      });
      console.log('API call successful, response status:', response.status);
      console.log('Response data length:', JSON.stringify(response.data).length);
      
      const result = { data: response.data };
      console.log('About to send result:', JSON.stringify(result).substring(0, 200) + '...');
      res.json(result);
      console.log('Response sent successfully');
    } catch (error: any) {
      console.error('Error fetching books:', error.message);
      console.error('Full error:', error);
      res.status(500).json({ error: 'Failed to fetch books', details: error.message });
    }
  });
});

/**
 * AI SERVICES (Groq Llama 3)
 */
export const aiInsight = functions.https.onCall(async (request) => {
  const { prompt } = request.data;
  const apiKey = getEnv('GROQ_KEY');

  if (!apiKey) {
    return { content: JSON.stringify({ summary: "Connect Groq API for spiritual insights.", imagePrompt: "ancient holy scrolls", musicMood: "Peaceful" }) };
  }

  try {
    const response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'You are a spiritual guide. Return a JSON object with "summary", "imagePrompt" (a visual description for AI art), and "musicMood".' },
        { role: 'user', content: prompt }
      ],
      response_format: { type: "json_object" }
    }, { headers: { Authorization: `Bearer ${apiKey}` } });
    
    return { content: response.data.choices[0].message.content };
  } catch (e: any) {
    console.error("Groq Error Details:", e.response?.data || e.message);
    return { content: JSON.stringify({ summary: "The spiritual guide is reflecting.", imagePrompt: "majestic mountains", musicMood: "Ambient" }) };
  }
});

export const extractTags = functions.https.onCall(async (request) => {
  const { text } = request.data;
  const apiKey = getEnv('GROQ_KEY');
  
  if (!apiKey) return { tags: [] };
  
  try {
    const response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
      model: 'llama-3.1-8b-instant',
      messages: [
        { role: 'system', content: 'Extract 5-10 relevant tags/keywords from the Bible text as JSON array, e.g. ["#faith", "#anxiety"].' },
        { role: 'user', content: text }
      ],
      response_format: { type: "json_object" }
    }, { headers: { Authorization: `Bearer ${apiKey}` } });

    const content = JSON.parse(response.data.choices[0].message.content);
    return { tags: content.tags || [] };
  } catch (e) {
    console.error(e);
    return { tags: [] };
  }
});

/**
 * AUDIO & VOICE (ElevenLabs)
 */
export const tts = functions.https.onCall(async (request) => {
  // Removed authentication requirement for demo purposes
  const { text, voiceId } = request.data;
  console.log('TTS called with text:', text?.substring(0, 100) + '...');
  const apiKey = getEnv('ELEVENLABS_KEY');

  if (!apiKey) return { error: 'ElevenLabs key missing', audio: null };
  if (!text) return { error: 'No text provided', audio: null };

  // Check if text is too short to waste credits
  if (text.length < 10) {
    console.log('Text too short, skipping TTS to save credits');
    return { audio: null, skipped: 'Text too short' };
  }

  try {
    // Use provided voice or default to Gorge
    const activeVoiceId = voiceId || 'JBFqnCBsd6RMkjVDRZzb'; // Gorge - default voice
    console.log('Making ElevenLabs TTS call with voice:', activeVoiceId);

    const response = await axios.post(`https://api.elevenlabs.io/v1/text-to-speech/${activeVoiceId}`, { text }, {
      headers: { 'xi-api-key': apiKey },
      responseType: 'arraybuffer'
    });
    
    console.log('ElevenLabs TTS response status:', response.status);
    console.log('ElevenLabs response data length:', response.data.byteLength);
    
    const audioBase64 = Buffer.from(response.data).toString('base64');
    console.log('Audio base64 length:', audioBase64.length);
    
    return { audio: audioBase64, isPcm: false };
  } catch (e: any) {
    console.error('TTS Error Details:', e.response?.data || e.message);
    
    // Try to decode error if it's a Buffer (HTTP error response)
    if (e.response?.data && Buffer.isBuffer(e.response.data)) {
      try {
        const errorText = e.response.data.toString('utf8');
        console.error('Decoded ElevenLabs error:', errorText);
        
        // Check for quota exceeded
        if (errorText.includes('quota_exceeded') || errorText.includes('credits remaining')) {
          console.error('ElevenLabs quota exceeded - stopping TTS calls');
          return { audio: null, error: 'Quota exceeded', quotaExceeded: true };
        }
      } catch (decodeError) {
        console.error('Could not decode error buffer:', decodeError);
      }
    }
    
    return { audio: null };
  }
});

export const cloneVoice = functions.https.onCall(async (request) => {
  const { audioBase64, name } = request.data;
  const apiKey = getEnv('ELEVENLABS_KEY');
  
  if (!apiKey) throw new functions.https.HttpsError('failed-precondition', 'ElevenLabs key missing');

  try {
    const form = new FormData();
    form.append('name', name);
    form.append('files', Buffer.from(audioBase64, 'base64'), { filename: 'voice.webm' });

    const response = await axios.post('https://api.elevenlabs.io/v1/voices/add', form, {
      headers: { ...form.getHeaders(), 'xi-api-key': apiKey }
    });

    const voiceId = response.data.voice_id;
    return { voiceId };
  } catch (e) {
    throw new functions.https.HttpsError('internal', 'Voice cloning failed');
  }
});

/**
 * MEDIA GENERATION (HuggingFace)
 */
export const generateImage = functions.https.onCall(async (request) => {
  const { prompt } = request.data;
  const hfKey = getEnv('HUGGINGFACE_KEY');

  console.log('GenerateImage called with prompt:', prompt);
  if (!hfKey) {
    console.error('HuggingFace key missing');
    return { image: null };
  }

  try {
    console.log('Calling HuggingFace Router HF-Inference API with FLUX.1-dev...');
    const response = await axios.post(
      'https://router.huggingface.co/hf-inference/models/black-forest-labs/FLUX.1-dev',
      { 
        inputs: prompt,
        parameters: {
          num_inference_steps: 28,
          guidance_scale: 3.5,
          width: 1024,
          height: 1024
        }
      },
      { 
        headers: { 
          Authorization: `Bearer ${hfKey}`,
          'Content-Type': 'application/json',
          'Accept': 'image/png'
        }, 
        responseType: 'arraybuffer',
        timeout: 60000 
      }
    );
    const base64Image = Buffer.from(response.data).toString('base64');
    return { image: base64Image };
  } catch (e: any) {
    console.error('Image generation error:', e.response?.data || e.message);
    return { image: null };
  }
});


export const generateMusic = functions.https.onCall(async (request) => {
  const { theme } = request.data;
  const hfKey = getEnv('HUGGINGFACE_KEY');

  if (!hfKey) return { music: null };

  try {
    console.log('Calling HuggingFace Music API...');
    // For now, let's try a simpler approach - disable music generation temporarily
    // since the HuggingFace music API might also be deprecated
    console.log('Music generation temporarily disabled due to API changes');
    console.log('Theme requested:', theme);
    return { music: null };
    
    // TODO: Update music generation when HuggingFace music API is stable
    /*
    const response = await axios.post(
      'https://router.huggingface.co/fal-ai/models/facebook/musicgen-small',
      { 
        inputs: theme,
        parameters: {
          max_new_tokens: 512
        }
      },
      { 
        headers: { 
          Authorization: `Bearer ${hfKey}`,
          'Content-Type': 'application/json'
        }, 
        responseType: 'arraybuffer',
        timeout: 30000
      }
    );
    console.log('HuggingFace Music response status:', response.status);
    console.log('Music response data length:', response.data.byteLength);
    
    const base64Music = Buffer.from(response.data).toString('base64');
    console.log('Music base64 length:', base64Music.length);
    console.log('RAW MUSIC DATA (first 100 chars):', base64Music.substring(0, 100));
    
    return { music: base64Music };
    */
  } catch (e: any) {
    console.error('Music generation error:', e.response?.data || e.message);
    
    // Try to decode error if it's a Buffer (HTTP error response)
    if (e.response?.data && Buffer.isBuffer(e.response.data)) {
      try {
        const errorText = e.response.data.toString('utf8');
        console.error('Decoded HuggingFace music error:', errorText);
      } catch (decodeError) {
        console.error('Could not decode error buffer:', decodeError);
      }
    }
    
    return { music: null };
  }
});

/**
 * RELATED MEDIA & GROUPS
 */
const mediaCache = new Map<string, { videos: any[], social: any[], timestamp: number }>();
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

export const fetchRelatedMedia = functions.https.onCall(async (request) => {
  const { tags, book, chapter } = request.data;
  const cacheKey = `${book}-${chapter}-${tags.slice(0, 3).join('-')}`;
  
  const cached = mediaCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return { videos: cached.videos, social: cached.social };
  }
  
  const youtubeKey = getEnv('YOUTUBE_KEY');
  const videos: any[] = [];
  const social: any[] = [];

  if (youtubeKey) {
    try {
      const searchTags = tags.slice(0, 2).join(' ');
      const query = `bible ${book} ${chapter} ${searchTags}`;
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          part: 'snippet',
          q: query,
          type: 'video',
          key: youtubeKey,
          maxResults: 3
        }
      });
      videos.push(...response.data.items.map((item: any) => ({
        id: item.id.videoId,
        title: item.snippet.title,
        url: `https://www.youtube.com/watch?v=${item.id.videoId}`
      })));
    } catch (e) {
      console.error('YouTube fetch failed', e);
    }
  }
  
  try {
    const socialTags = tags.slice(0, 2).join(' ');
    const socialQuery = `site:instagram.com OR site:tiktok.com bible ${book} ${chapter} ${socialTags}`;
    const googleKey = getEnv('GOOGLE_SEARCH_KEY');
    const cx = getEnv('GOOGLE_CX');
    if (googleKey && cx) {
      const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
        params: { key: googleKey, cx, q: socialQuery, num: 2 }
      });
      social.push(...response.data.items.map((item: any) => ({
        id: item.link,
        title: item.title,
        url: item.link
      })));
    }
  } catch (e) {
    console.error('Social fetch failed', e);
  }

  mediaCache.set(cacheKey, { videos, social, timestamp: Date.now() });
  return { videos, social };
});

export const fetchExternalGroups = functions.https.onCall(async (request) => {
  const { tags, book, chapter } = request.data;
  const groups: any[] = [];
  try {
    const query = `bible ${book} ${chapter} ${tags.join(' ')} (telegram OR whatsapp) group link`;
    const googleKey = getEnv('GOOGLE_SEARCH_KEY');
    const cx = getEnv('GOOGLE_CX');
    if (googleKey && cx) {
      const response = await axios.get('https://www.googleapis.com/customsearch/v1', {
        params: { key: googleKey, cx, q: query, num: 5 }
      });
      groups.push(...response.data.items.map((item: any, i: number) => ({
        id: `ext-${i}`,
        name: item.title,
        link: item.link,
        type: 'external'
      })));
    }
  } catch (e) {
    console.error('External groups fetch failed', e);
  }
  return { groups };
});

export const createGroup = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  const { name, book, chapter, tags, creatorLocation } = request.data;
  const groupRef = await db.collection('groups').add({
    name, book, chapter, tags,
    creatorId: request.auth.uid,
    creatorLocation,
    members: [request.auth.uid],
    type: 'internal',
    timestamp: admin.firestore.FieldValue.serverTimestamp()
  });
  return { groupId: groupRef.id };
});

export const addMessage = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  let { groupId, text } = request.data;
  const badWords = ['fuck', 'shit', 'ass', 'bitch', 'damn'];
  badWords.forEach(word => { text = text.replace(new RegExp(word, 'gi'), '***'); });
  const messageRef = await db.collection(`groups/${groupId}/messages`).add({
    userId: request.auth.uid,
    text,
    timestamp: admin.firestore.FieldValue.serverTimestamp()
  });
  return { messageId: messageRef.id };
});

/**
 * STRIPE & UTILITY
 */
export const generateKey = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  const userRef = db.doc(`users/${request.auth.uid}`);
  const userSnap = await userRef.get();
  let user = userSnap.data();
  if (!user?.apiKey) {
    await userRef.set({ apiKey: uuidv4() }, { merge: true });
    user = (await userRef.get()).data();
  }
  return { apiKey: user?.apiKey };
});

export const createSubscription = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  if (!stripe) throw new functions.https.HttpsError('failed-precondition', 'Stripe is not configured.');
  const session = await stripe.checkout.sessions.create({
    customer_email: request.auth.token.email || undefined,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price: getEnv('STRIPE_PRO_PRICE_ID'), quantity: 1 }],
    success_url: `${getEnv('APP_URL')}/success`,
    cancel_url: `${getEnv('APP_URL')}/cancel`,
    client_reference_id: request.auth.uid,
  });
  return { id: session.id };
});

export const buyCredits = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  if (!stripe) throw new functions.https.HttpsError('failed-precondition', 'Stripe is not configured.');
  const { amount } = request.data;
  const userRef = db.doc(`users/${request.auth.uid}`);
  await userRef.update({ credits: admin.firestore.FieldValue.increment(amount * 10000) });
  return { success: true };
});

export const getUserStatus = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  const userSnap = await db.doc(`users/${request.auth.uid}`).get();
  const user = userSnap.data();
  return { 
    credits: user?.credits || 0, 
    customVoiceId: user?.customVoiceId || null,
    subscriptionActive: user?.subscriptionActive || false
  };
});

export const saveProgress = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  const { book, chapter } = request.data;
  await db.doc(`users/${request.auth.uid}`).set({ progress: { book, chapter } }, { merge: true });
  return { success: true };
});

export const checkBookCompletion = functions.https.onCall(async (request) => {
  if (!request.auth) throw new functions.https.HttpsError('unauthenticated', 'Unauthorized');
  const { bookId, chapter } = request.data;
  const artifact = {
    bookId,
    chapter,
    timestamp: admin.firestore.FieldValue.serverTimestamp(),
    imageUrl: 'https://images.unsplash.com/photo-1501286353178-1ec881218838?auto=format&fit=crop&w=1200&q=80'
  };
  await db.doc(`users/${request.auth.uid}`).collection('heavenly_gallery').add(artifact);
  return { success: true };
});

export const stripeWebhook = functions.https.onRequest(async (req: any, res: any) => {
  const stripeSecret = process.env.STRIPE_WEBHOOK_SECRET as string;
  const sig = req.headers['stripe-signature'] as string;
  if (!stripe) return;
  try {
    const event = stripe.webhooks.constructEvent((req as any).rawBody, sig, stripeSecret);
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.client_reference_id) await db.doc(`users/${session.client_reference_id}`).update({ subscriptionActive: true });
    }
  } catch (err) {}
  res.json({ received: true });
});