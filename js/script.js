// script.js - comportamentos simples: data no rodapé, menu mobile e confirmação de formulário

document.addEventListener('DOMContentLoaded', function () {
  // Ano no rodapé
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      const visible = nav.style.display === 'flex';
      nav.style.display = visible ? 'none' : 'flex';
      nav.style.flexDirection = 'column';
      nav.style.background = '#fff';
      nav.style.position = 'absolute';
      nav.style.right = '1rem';
      nav.style.top = '64px';
      nav.style.padding = '0.5rem';
      nav.style.boxShadow = '0 6px 18px rgba(0,0,0,0.08)';
    });
  }

  // Botões de "Quero adotar": preenche o formulário de contato com assunto
  document.querySelectorAll('.pet-card button').forEach(btn => {
    btn.addEventListener('click', () => {
      const pet = btn.dataset.pet || '';
      location.hash = '#contato';
      // se quiser, pode autopreencher o campo assunto (se existir)
      const assunto = document.querySelector('input[name="assunto"]');
      if(assunto) assunto.value = `Interesse em adoção: ${pet}`;
    });
  });

  // Feedback ao submeter o formulário (enquanto não há backend local)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e) => {
      // Se estiver usando Formspree (ou outro serviço), o envio seguirá.
      // Aqui exibimos uma mensagem UX enquanto o serviço processa.
      alert('Obrigado! Sua mensagem será enviada. Entraremos em contato em breve.');
      // Nota: não fazemos preventDefault para permitir o submit real.
    });
  }
});
