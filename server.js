const { PeerServer } = require('peer');

const port = parseInt(process.env.PORT, 10) || 9000;

PeerServer({
  host: '0.0.0.0',
  port,
  path: '/',
  proxied: true, // Railway pone un proxy HTTPS delante
  allow_discovery: false,
  corsOptions: { origin: true }
}, () => console.log('PeerServer escuchando en el puerto ' + port));
