const CACHE_NAME = 'nubank-clone-v1';
// Coloque aqui todos os arquivos que seu app precisa para funcionar offline
const urlsToCache = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  // Adicione aqui o caminho de TODAS as imagens que você usar no projeto
  // ex: './icone-pix.png', './icone-perfil.png'
];

// Instalando o Service Worker e salvando os arquivos no cache
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Arquivos em cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Interceptando as requisições para servir os arquivos do cache quando estiver offline
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Retorna o arquivo do cache, se existir. Senão, busca na rede.
        return response || fetch(event.request);
      })
  );
});