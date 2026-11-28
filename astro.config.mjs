// Astro 설정 — 사이트 주소와 사이트맵
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jangwoocheon.github.io',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // 개발 모드 화면 아래의 Astro 도구 막대 끄기 (공개 사이트와 무관)
  devToolbar: { enabled: false },
});
