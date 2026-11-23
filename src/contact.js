export function initContactForm() {
  const form = document.getElementById('contato-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.dataset.state = 'sending';
    status.textContent = 'Enviando mensagem…';

    try {
      const response = await fetch('./contato.php', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        status.dataset.state = 'success';
        status.textContent =
          'Mensagem enviada! Obrigada pelo contato. Retornaremos em breve.';
        form.reset();
      } else {
        status.dataset.state = 'error';
        status.textContent =
          'Não foi possível enviar agora. Tente novamente ou escreva para contato@taccess.com.br.';
      }
    } catch {
      status.dataset.state = 'error';
      status.textContent =
        'Falha de conexão. Verifique sua rede e tente novamente.';
    }
  });
}
