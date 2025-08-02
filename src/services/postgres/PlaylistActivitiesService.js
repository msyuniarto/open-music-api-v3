const { nanoid } = require('nanoid');
const { Pool } = require('pg');
const InvariantError = require('../../exceptions/InvariantError');
const NotFoundError = require('../../exceptions/NotFoundError');

class PlaylistActivities {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylistActivitiesById(id) {
    const querPlaylist = {
      text: `SELECT playlists.id
      FROM playlists
      WHERE playlists.id = $1`,
      values: [id],
    };
    // console.log('====');
    // console.log(querPlaylist);
    // console.log('====');

    // perlu validasi playlist owner?

    const resultPlaylist = await this._pool.query(querPlaylist);
    // console.log(resultPlaylist);

    if (!resultPlaylist.rows.length) {
      throw new NotFoundError('Playlist tidak ditemukan');
    }
    const playlist = resultPlaylist.rows[0];
    // console.log('=====');
    console.log(playlist.id);
    // console.log('=====');

    const queryActivities = {
      text: `SELECT users.username, songs.title, playlist_song_activities.action, playlist_song_activities.time
      FROM playlist_song_activities
      LEFT JOIN users ON playlist_song_activities.user_id = users.id
      LEFT JOIN songs ON playlist_song_activities.song_id = songs.id
      WHERE playlist_song_activities.playlist_id = $1`,
      values: [id],
    };
    // console.log('---------');
    // console.log(queryActivities);
    // console.log('---------');

    const resultActivities = await this._pool.query(queryActivities);
    // console.log('=====');
    // console.log(resultActivities);
    // console.log('=====');

    return {
      playlistId: playlist.id,
      activities: resultActivities.rows,
    };
  }

  async logActivity({
    playlistId,
    songId,
    userId,
    action,
    time,
  }) {
    const id = nanoid(16);

    const query = {
      text: 'INSERT INTO playlist_song_activities VALUES($1, $2, $3, $4, $5, $6) RETURNING id',
      values: [id, playlistId, songId, userId, action, time],
    };
    console.log(query);

    const result = await this._pool.query(query);

    if (!result.rows[0].id) {
      throw new InvariantError('Playlist Activity gagal ditambahkan');
    }

    return result.rows[0].id;
  }
}

module.exports = PlaylistActivities;
