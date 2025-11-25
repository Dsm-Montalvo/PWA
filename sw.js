// Detectar cuando el navegador hace una solicitud (fetch)
self.addEventListener('fetch', (event) => {
  console.log('Fetching:', event.request.url);
});

