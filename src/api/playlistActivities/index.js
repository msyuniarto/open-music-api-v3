const PlaylistActivitiesHandler = require('./handler');
const routes = require('./routes');

module.exports = {
  name: 'playlistActivities',
  version: '1.0.0',
  register: async (server, {
    playlistActivitiesService,
    playlistsService,
    collaborationsService,
    validator,
  }) => {
    const playlistActivitiesHandler = new PlaylistActivitiesHandler(
      playlistActivitiesService,
      playlistsService,
      collaborationsService,
      validator,
    );
    server.route(routes(playlistActivitiesHandler));
  },
};
