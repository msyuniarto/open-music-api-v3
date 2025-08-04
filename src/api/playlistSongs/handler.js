class PlaylistSongsHandler {
  constructor(playlistSongsService, playlistsService, playlistActivitiesService, validator) {
    this._playlistSongsService = playlistSongsService;
    this._playlistsService = playlistsService;
    this._playlistActivitiesService = playlistActivitiesService;
    this._validator = validator;

    this.postPlaylistSongsHandler = this.postPlaylistSongsHandler.bind(this);
    this.getPlaylistSongsByIdHandler = this.getPlaylistSongsByIdHandler.bind(this);
    this.deletePlaylistSongsByIdHandler = this.deletePlaylistSongsByIdHandler.bind(this);
  }

  async postPlaylistSongsHandler(request, h) {
    this._validator.validatePlaylistSongPayload(request.payload);
    const { id } = request.params;
    const { songId } = request.payload;
    const { id: credentialId } = request.auth.credentials;

    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    await this._playlistSongsService.addPlaylistSongs({
      playlistId: id, songId, userId: credentialId,
    });

    const time = new Date().toISOString();
    await this._playlistActivitiesService.logActivity({
      playlistId: id, songId, userId: credentialId, action: 'add', time,
    });

    const response = h.response({
      status: 'success',
      message: 'Playlist lagu berhasil ditambahkan',
    });
    response.code(201);
    return response;
  }

  async getPlaylistSongsByIdHandler(request) {
    const { id } = request.params;
    const { id: credentialId } = request.auth.credentials;

    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    const playlist = await this._playlistSongsService.getPlaylistSongsById(id);

    return {
      status: 'success',
      data: {
        playlist,
      },
    };
  }

  async deletePlaylistSongsByIdHandler(request) {
    this._validator.validatePlaylistSongPayload(request.payload);
    const { id } = request.params;
    const { songId } = request.payload;
    const { id: credentialId } = request.auth.credentials;

    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    await this._playlistSongsService.deletePlaylistSongsById({ playlistId: id, songId });

    const time = new Date().toISOString();
    await this._playlistActivitiesService.logActivity({
      playlistId: id, songId, userId: credentialId, action: 'delete', time,
    });

    return {
      status: 'success',
      message: 'Playlist lagu berhasil dihapus',
    };
  }
}

module.exports = PlaylistSongsHandler;
