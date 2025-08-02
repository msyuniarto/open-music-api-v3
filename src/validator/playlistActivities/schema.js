const Joi = require('joi');

const PlaylistActivityPayloadSchema = Joi.object({
  playlistId: Joi.string().required(),
  songId: Joi.string().required(),
  userId: Joi.string().required(),
});

module.exports = { PlaylistActivityPayloadSchema };
