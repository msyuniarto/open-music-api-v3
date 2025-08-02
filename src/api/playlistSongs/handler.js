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

  // playlist_songs
  async postPlaylistSongsHandler(request, h) {
    // console.log('DEBUG VALIDATOR', this._validator);
    this._validator.validatePlaylistSongPayload(request.payload);
    const { id } = request.params;
    const { songId } = request.payload;
    const { id: credentialId } = request.auth.credentials;

    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    await this._playlistSongsService.addPlaylistSongs({
      playlistId: id, songId, userId: credentialId,
    });
    await this._playlistActivitiesService.logActivity({
      playlistId: id, songId, userId: credentialId, action: 'add', time: new Date().toISOString(),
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
    // console.log(33333);
    this._validator.validatePlaylistSongPayload(request.payload);
    const { id } = request.params;
    const { songId } = request.payload;
    const { id: credentialId } = request.auth.credentials;

    // console.log(22222);
    await this._playlistsService.verifyPlaylistAccess(id, credentialId);
    // console.log(111111);
    await this._playlistSongsService.deletePlaylistSongsById({ playlistId: id, songId });

    await this._playlistActivitiesService.logActivity({
      playlistId: id, songId, userId: credentialId, action: 'delete', time: new Date().toISOString(),
    });

    return {
      status: 'success',
      message: 'Playlist lagu berhasil dihapus',
    };
  }
}

module.exports = PlaylistSongsHandler;
