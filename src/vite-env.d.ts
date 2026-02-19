/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_URL: string
  readonly VITE_BIBLE_API_KEY: string
  readonly VITE_ELEVENLABS_KEY: string
  readonly VITE_HUGGINGFACE_KEY: string
  readonly VITE_GROQ_KEY: string
  readonly VITE_YOUTUBE_KEY: string
  readonly VITE_GOOGLE_SEARCH_KEY: string
  readonly VITE_GOOGLE_CX: string
  readonly VITE_GOOGLE_MAPS_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
