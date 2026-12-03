export function loadVLibras() {
  if (document.querySelector('script[data-vlibras]')) return;

  const host = document.getElementById('vlibras-root');
  if (host && !host.querySelector('[vw]')) {
    host.innerHTML = `
      <div vw class="enabled">
        <div vw-access-button class="active"></div>
        <div vw-plugin-wrapper>
          <div class="vw-plugin-top-wrapper"></div>
        </div>
      </div>
    `;
  }

  const script = document.createElement('script');
  script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
  script.async = true;
  script.defer = true;
  script.dataset.vlibras = 'true';
  script.onload = () => {
    if (window.VLibras?.Widget) {
      new window.VLibras.Widget('https://vlibras.gov.br/app');
    }
  };
  document.body.appendChild(script);
}
