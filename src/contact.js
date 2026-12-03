function msg(key, fallback) {
  return window.__taccessI18n?.t?.(key) ?? fallback;
}

export function initContactForm() {
  const form = document.getElementById('contato-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.dataset.state = 'sending';
    status.textContent = msg('formSending', 'Enviando mensagem…');

    try {
      const response = await fetch('./contato.php', {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        status.dataset.state = 'success';
        status.textContent = msg(
          'formSuccess',
          'Mensagem enviada! Obrigada pelo contato. Retornaremos em breve.',
        );
        form.reset();
      } else {
        status.dataset.state = 'error';
        status.textContent = msg(
          'formError',
          'Não foi possível enviar agora. Tente novamente ou escreva para contato@taccess.com.br.',
        );
      }
    } catch {
      status.dataset.state = 'error';
      status.textContent = msg(
        'formOffline',
        'Falha de conexão. Verifique sua rede e tente novamente.',
      );
    }
  });
}
