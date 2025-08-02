class PlaylistActivitiesHandler {
  constructor(playlistActivitiesService, playlistsService, collaborationsService, validator) {
    this._playlistActivitiesService = playlistActivitiesService;
    this._playlistsService = playlistsService;
    this._collaborationsService = collaborationsService;
    this._validator = validator;

    this.postPlaylistActivitiesHandler = this.postPlaylistActivitiesHandler.bind(this);
    this.getPlaylistActivitiesByIdHandler = this.getPlaylistActivitiesByIdHandler.bind(this);
  }

  async postPlaylistActivitiesHandler(request, h) {
    // console.log('DEBUG VALIDATOR', this._validator);
    this._validator.validatePlaylistActivityPayload(request.payload);
    const { id } = request.params;
    const { songId, action } = request.payload;
    const { id: credentialId } = request.auth.credentials;

    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    await this._playlistActivitiesService.logActivity({
      playlist_id: id, song_id: songId, owner: credentialId, action,
    });

    const response = h.response({
      status: 'success',
      message: 'Playlist lagu berhasil ditambahkan',
    });
    response.code(201);
    return response;
  }

  async getPlaylistActivitiesByIdHandler(request) {
    const { id } = request.params;
    const { id: credentialId } = request.auth.credentials;

    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    const {
      playlistId,
      activities,
    } = await this._playlistActivitiesService.getPlaylistActivitiesById(id);

    return {
      status: 'success',
      data: {
        playlistId,
        activities,
      },
    };
  }
}

module.exports = PlaylistActivitiesHandler;
