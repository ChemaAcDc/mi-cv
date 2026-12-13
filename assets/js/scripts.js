document.addEventListener('DOMContentLoaded', () => {
  // Mostrar/ocultar información adicional
  const toggleBtn = document.getElementById('mostrar-ocultar');
  const info = document.getElementById('info-adicional');
  if (!toggleBtn || !info) return;

  toggleBtn.addEventListener('click', () => {
    info.hidden = !info.hidden;
    toggleBtn.setAttribute('aria-expanded', String(!info.hidden));
    toggleBtn.textContent = info.hidden
      ? 'Mostrar información adicional'
      : 'Ocultar información adicional';
  });
});
