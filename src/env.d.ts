/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly GRAPH_INSTAGRAN_API_URL: string;
  readonly INSTAGRAM_ACCESS_TOKEN: string;
  readonly INSTAGRAM_LINK: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
