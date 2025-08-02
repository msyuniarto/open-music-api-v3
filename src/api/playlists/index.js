const PlaylistsHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'playlists',
  version: '1.0.0',
  register: async (server, { playlistsService, collaborationService, validator }) => {
    const playlistsHandler = new PlaylistsHandler(
      playlistsService,
      collaborationService,
      validator,
    );
    server.route(routes(playlistsHandler));
  },
};
