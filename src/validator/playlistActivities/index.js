const InvariantError = require('../../exceptions/InvariantError');
const { PlaylistActivityPayloadSchema } = require('./schema');

const PlaylistActivitiessValidator = {
  validatePlaylistActivityPayload: (payload) => {
    const validationResult = PlaylistActivityPayloadSchema.validate(payload);
    if (validationResult.error) {
      throw new InvariantError(validationResult.error.message);
    }
  },
};

module.exports = PlaylistActivitiessValidator;
