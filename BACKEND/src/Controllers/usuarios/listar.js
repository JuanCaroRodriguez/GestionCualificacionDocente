const usuariosRepository = require('../../Repositories/usuarios');
const constants = require('../../../constants');

async function handler(req, res, next) {
  try {
    // Extraer filtros de query parameters
    const filtros = {};
    if (req.query.id_empresa) {
      filtros.id_empresa = parseInt(req.query.id_empresa);
    }

    const response = await usuariosRepository.listar(filtros);

    if (response.usuarios) {
      res.status(200).json({
        status: response.status,
        usuarios: response.usuarios,
        filtros_aplicados: Object.keys(filtros).length > 0 ? filtros : null
      });
    } else {
      res.status(response.failure_code || 500).json({
        status: response.status,
        error: {
          code: response.failure_code || 500,
          message: response.failure_message || 'Error al obtener usuarios.',
        },
      });
    }
  } catch (error) {
    res.status(500).json({
      status: constants.INTERNAL_ERROR_MESSAGE,
      error: {
        code: error.code || 500,
        message: error.message || 'Error interno del servidor.',
      },
    });
  }
}

module.exports = [handler];
