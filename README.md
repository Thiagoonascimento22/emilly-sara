# Site — Emilly Sara Lash Designer

Site de uma página só (HTML + imagens) com um servidor Node sem dependências (`server.js`).

## Publicar no Railway
1. Suba estes arquivos num repositório do GitHub (pode ser privado).
2. No Railway: **New Project → Deploy from GitHub repo** → escolha o repositório.
   O Railway detecta o Node sozinho e roda `npm start`. Não precisa de variável nenhuma.
3. No serviço: **Settings → Networking → Generate Domain** (se pedir a porta, use **8080**).
4. Pronto: o link fica tipo `https://nome-do-servico.up.railway.app`. Dá pra editar o começo do link ali mesmo.

## Trocar contatos
No fim do `index.html`, no começo do `<script>`:
- `WHATSAPP` = DDI + DDD + número, só números (ex.: 5545999738479)
- `INSTAGRAM` = @ sem a arroba
