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
    const resultPlaylist = await this._pool.query(querPlaylist);

    if (!resultPlaylist.rows.length) {
      throw new NotFoundError('Playlist tidak ditemukan');
    }
    const playlist = resultPlaylist.rows[0];

    const queryActivities = {
      text: `SELECT users.username, songs.title, playlist_song_activities.action, playlist_song_activities.time
      FROM playlist_song_activities
      LEFT JOIN users ON playlist_song_activities.user_id = users.id
      LEFT JOIN songs ON playlist_song_activities.song_id = songs.id
      WHERE playlist_song_activities.playlist_id = $1
      ORDER BY time ASC`,
      values: [id],
    };

    const resultActivities = await this._pool.query(queryActivities);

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

    const result = await this._pool.query(query);

    if (!result.rows[0].id) {
      throw new InvariantError('Playlist Activity gagal ditambahkan');
    }

    return result.rows[0].id;
  }
}

module.exports = PlaylistActivities;
