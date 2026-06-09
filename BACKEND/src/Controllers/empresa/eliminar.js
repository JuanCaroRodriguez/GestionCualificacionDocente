const repo = require('../../Repositories/empresa');
const constants = require('../../../constants');

async function handler(req, res) {
  try {
    const { id } = req.params;
    const response = await repo.eliminar(id);
    return res.status(200).json(response);
  } catch (error) {
    console.error("Error en eliminar:", error);
    return res.status(500).json({
      status: constants.INTERNAL_ERROR_MESSAGE,
      failure_message: 'Error interno al eliminar empresa.'
    });
  }
}

module.exports = handler;
