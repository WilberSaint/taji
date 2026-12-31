import './styles.css';

// Respeta el tema claro u oscuro que se eligió en la portada
try {
  if (localStorage.getItem('ludo-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
} catch { /* sin almacenamiento */ }
