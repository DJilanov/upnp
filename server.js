const Server = require('upnpserver');
const path = require('path');

const moviesPath = path.join(process.env.HOME, 'Downloads/movies');

const config = {
  name: 'Mac Movie Server',
  dlnaSupport: true,
  httpPort: 10293
};

const server = new Server(config, [{ path: moviesPath }]);
server.start();
console.log('DLNA server running as "Mac Movie Server" serving:', moviesPath);
