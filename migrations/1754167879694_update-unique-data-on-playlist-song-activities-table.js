/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  // Hapus unique constraint lama
  pgm.dropConstraint('playlist_song_activities', 'unique_playlist_id_song_id_and_user_id');

  // Tambahkan constraint baru dengan action
  pgm.addConstraint('playlist_song_activities', 'unique_playlist_id_song_id_user_id_and_action', {
    unique: ['playlist_id', 'song_id', 'user_id', 'action'],
  });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  // Rollback: hapus constraint dengan action
  pgm.dropConstraint('playlist_song_activities', 'unique_playlist_id_song_id_user_id_and_action');

  // Tambahkan kembali constraint sebelumnya
  pgm.addConstraint('playlist_song_activities', 'unique_playlist_id_song_id_and_user_id', {
    unique: ['playlist_id', 'song_id', 'user_id'],
  });
};
