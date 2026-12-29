# Softneer Chat — Cloudflare Worker (Gemini API Proxy)

Ce Worker sert de proxy sécurisé entre le site statique Softneer (`https://softneer-dz.com`) et l’API Gemini (`gemini-2.5-flash`).
La clé `GEMINI_API_KEY` est stockée uniquement dans les secrets chiffrés Cloudflare — jamais dans le code du navigateur ni dans Git.

## Déploiement en 4 commandes

```bash
cd "workers/softneer-chat"
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Copiez ensuite l’URL retournée (ex. `https://softneer-chat.<votre-compte>.workers.dev`) dans `CHAT_API_URL` tout en haut de `src/chatbot.js`.

## Sécurité recommandée sur Cloudflare

- Le Worker applique une vérification stricte d’`Origin` (`https://softneer-dz.com`, `https://www.softneer-dz.com`, `localhost`), une limite de taille de requête (16 Ko), un timeout amont (15 s) et une limitation de débit par isolat (20 req/min par IP).
- Pour une protection globale multi-POP, ajoutez également une règle **WAF Rate Limiting** sur `softneer-chat.softneer-dz.workers.dev/chat` dans le tableau de bord Cloudflare.
