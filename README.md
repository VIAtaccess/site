# t-access

Site institucional da t-access (acessibilidade digital), build estático para a Locaweb (`public_html`).

## Desenvolvimento

```bash
npm install
npm run dev
```

## Build e pacote Locaweb

```bash
npm run build
```

Gera:

- `dist/` — conteúdo para `public_html`
- `taccess-public-html.zip` — zip pronto para upload

O zip **não** inclui `contato.php` nem `contato.config.php` (permanecem só no servidor).

O formulário envia `POST` para `./contato.php` com `FormData` (`name`, `email`, `company`, `message`).

## Cache

JS/CSS saem com hash em `assets/`. Veja `LOCAWEB.md`, `.htaccess` e `locaweb-nginx-cache.conf`.

## Ranking

O subdomínio `ranking.taccess.com.br` continua em `ranking/` (pacote separado, se necessário).
