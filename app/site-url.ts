// The live address. Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time to the project's production
// domain (your own domain once one is connected), so nothing needs changing when the domain changes.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";
