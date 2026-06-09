const Empresa = require('../../Models/empresa');
const constants = require('../../../constants');

const repo = {
  listar: async () => {
    try {
      const data = await Empresa.findAll();
      return { status: constants.SUCCEEDED_MESSAGE, data };
    } catch (error) {
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        failure_code: error.code || 500,
        failure_message: error.message || 'Error al listar empresas.'
      };
    }
  },

  insertar: async (datos) => {
    try {
      const nueva = await Empresa.create({
        nombre_empresa: datos.nombre_empresa,
        sede_empresa: datos.sede_empresa,
        numero_identificacion: datos.numero_identificacion,
        razon_social: datos.razon_social,
        pais: datos.pais,
        ciudad: datos.ciudad,
        departamento: datos.departamento,
        direccion: datos.direccion,
        telefono: datos.telefono,
        correo_electronico: datos.correo_electronico,
        url_logo: datos.url_logo,
        pagina_web: datos.pagina_web,
        aws_config: datos.aws_config
      });

      return {
        status: constants.SUCCEEDED_MESSAGE,
        mensaje: 'Empresa registrada correctamente',
        data: nueva
      };
    } catch (error) {
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        failure_code: error.code || 500,
        failure_message: error.message || 'Error al insertar empresa.'
      };
    }
  },

  actualizar: async (id, datos) => {
    try {
      const item = await Empresa.findByPk(id);
      if (!item) {
        return {
          status: constants.FAILED_MESSAGE,
          failure_code: 404,
          failure_message: 'Empresa no encontrada.'
        };
      }

      await item.update(datos);
      return {
        status: constants.SUCCEEDED_MESSAGE,
        mensaje: 'Empresa actualizada correctamente'
      };
    } catch (error) {
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        failure_code: error.code || 500,
        failure_message: error.message || 'Error al actualizar empresa.'
      };
    }
  },

  eliminar: async (id) => {
    try {
      const item = await Empresa.findByPk(id);
      if (!item) {
        return {
          status: constants.FAILED_MESSAGE,
          failure_code: 404,
          failure_message: 'Empresa no encontrada.'
        };
      }

      await item.destroy();
      return {
        status: constants.SUCCEEDED_MESSAGE,
        mensaje: 'Empresa eliminada correctamente'
      };
    } catch (error) {
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        failure_code: error.code || 500,
        failure_message: error.message || 'Error al eliminar empresa.'
      };
    }
  },

  buscarPorId: async (id) => {
    try {
      const item = await Empresa.findByPk(id);
      if (!item) {
        return {
          status: constants.FAILED_MESSAGE,
          failure_code: 404,
          failure_message: 'Empresa no encontrada.'
        };
      }

      return {
        status: constants.SUCCEEDED_MESSAGE,
        data: item
      };
    } catch (error) {
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        failure_code: error.code || 500,
        failure_message: error.message || 'Error al buscar empresa.'
      };
    }
  },

  getConfiguraciones: async (id_empresa) => {
    try {
      const empresa = await Empresa.findByPk(id_empresa, {
        attributes: ['id_empresa', 'colores_empresa']
      });
      
      if (!empresa) {
        return {
          status: constants.FAILED_MESSAGE,
          failure_code: 404,
          failure_message: 'Empresa no encontrada.'
        };
      }

      // Configuraciones por defecto si no existen
      const configuracionesPorDefecto = {
        sidebar: { light: "#FFE18D", dark: "#FACC45" },
        logoBox: { light: "#FFE18D", dark: "#FACC45" }
      };

      const configuraciones = empresa.colores_empresa || configuracionesPorDefecto;

      return {
        status: constants.SUCCEEDED_MESSAGE,
        configuraciones: configuraciones
      };
    } catch (error) {
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        failure_code: error.code || 500,
        failure_message: error.message || 'Error al obtener configuraciones de la empresa.'
      };
    }
  }
};

module.exports = repo;
