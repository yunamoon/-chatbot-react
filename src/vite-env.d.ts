/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_KEY: string;
  readonly VITE_API_URL: string;
  // 필요하면 다른 VITE_ 접두사 env 변수도 추가
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
