interface ImportMetaEnv {
  readonly PUBLIC_DEFAULT_TITLE: string;
  readonly PUBLIC_DEFAULT_DESCRIPTION: string;
  readonly PUBLIC_OG_IMAGE: string;
  readonly PUBLIC_POSTFIX: string;
  readonly PUBLIC_BASE_URL: string;
  readonly PUBLIC_DISCORD_ID: string;
  readonly PUBLIC_DISCORD_USERNAME: string;
  readonly PUBLIC_DISCORD_DISPLAY_NAME: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
