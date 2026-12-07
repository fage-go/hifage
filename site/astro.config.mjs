import { defineConfig } from 'astro/config';
const base = process.env.SITE_BASE || '/';
export default defineConfig({
 output:'static',
 site:process.env.SITE_URL || undefined,
 base,
 trailingSlash:'always',
 redirects:{'/skills/fage-science-animation-v1-0-0/':`${base.replace(/\/$/,'')}/skills/science-animation/`},
});
