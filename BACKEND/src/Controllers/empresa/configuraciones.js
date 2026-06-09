const empresaRepository = require('../../Repositories/empresa');

async function handler(req, res, next) {
  try {
    const { id_empresa } = req.params;

    if (!id_empresa) {
      return res.status(400).json({
        status: 'error',
        message: 'El id_empresa es requerido'
      });
    }

    const response = await empresaRepository.getConfiguraciones(id_empresa);

    if (response.status === 'SUCCEEDED') {
      res.status(200).json({
        status: response.status,
        configuraciones: response.configuraciones
      });
    } else {
      res.status(404).json({
        status: response.status,
        message: response.failure_message || 'No se encontraron configuraciones'
      });
    }
  } catch (error) {
    console.error('Error al obtener configuraciones:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
}

module.exports = handler;
