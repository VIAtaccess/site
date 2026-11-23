# Publicação na Locaweb (taccess.com.br)

## Pacote

O build gera `taccess-public-html.zip` com o conteúdo de `dist/` para extrair em `public_html`.

**Não** inclui `contato.php` nem `contato.config.php` — esses arquivos ficam só no servidor.

## Cache

Os arquivos JS/CSS saem com hash no nome (`assets/index-….js`). Podem ter cache longo.

O `index.html` **não** deve ter cache longo. O pacote inclui:

- `.htaccess` — para Apache na Locaweb
- `locaweb-nginx-cache.conf` — trecho sugerido se o vhost for nginx

## Formulário

O front envia `POST` para `./contato.php` com `FormData` nos campos `name`, `email`, `company` e `message`.
