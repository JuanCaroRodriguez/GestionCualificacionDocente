const repo = require('../../Repositories/empresa');
const constants = require('../../../constants');

async function handler(req, res) {
  try {
    const { id } = req.params;
    const datos = req.body;
    const response = await repo.actualizar(id, datos);
    return res.status(200).json(response);
  } catch (error) {
    console.error("Error en actualizar:", error);
    return res.status(500).json({
      status: constants.INTERNAL_ERROR_MESSAGE,
      failure_message: 'Error interno al actualizar empresa.'
    });
  }
}

module.exports = handler;
