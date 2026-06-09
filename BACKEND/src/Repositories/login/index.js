const constants = require('../../../constants');
const jwt = require("jsonwebtoken");
const bcrypt = require('bcrypt');
const { Usuario, Rol, Empresa } = require('../../Models'); // Usa el index que define las asociaciones


const login = {
  loginInfo: async ({ Login, Clave }) => {
    try {
      // Buscar usuario por nombre_usuario con empresa asociada
      const user = await Usuario.findOne({
        where: { nombre_usuario: Login }, 
        include: [
          {
            model: Rol, 
            attributes: ['nombre'],
          },
          {
            model: Empresa,
            as: 'Empresa',
            attributes: ['url_logo', 'colores_empresa', 'estado_activo'],
            required: false // LEFT JOIN para permitir usuarios sin empresa
          }
        ],
        attributes: {
          include: ['id_empresa']
        }
      });

      if (!user) {
        return {
          status: constants.SUCCEEDED_MESSAGE,
          usuario: [],
          token: null,
          failure_code: 401,
          failure_message: "Usuario o contraseña incorrectos."
        };
      }

      // Validar contraseña
      const validPassword = await bcrypt.compare(Clave, user.contraseña);
      if (!validPassword) {
        return {
          status: 'error',
          usuario: null,
          token: null,
          failure_code: 401,
          failure_message: "Usuario o contraseña incorrectos."
        };

      }

      // Extraer datos de empresa antes de la validación
      const { contraseña, Rol: rolData, Empresa: empresaData, ...userSinPassword } = user.toJSON();
      
      // Debug: Verificar datos de empresa
      console.log('Datos de empresa:', empresaData);
      console.log('Estado activo:', empresaData?.estado_activo);

      // Validar que la empresa esté activa
      if (empresaData && empresaData.estado_activo === false) {
        console.log('Empresa inactiva detectada, bloqueando login');
        const response = {
          status: 'error',
          usuario: null,
          token: null,
          failure_code: 403,
          failure_message: "Su empresa se encuentra inactiva. Por favor, contacte al administrador."
        };
        console.log('Respuesta de empresa inactiva:', response);
        return response;
      }

      // Generar token JWT
      const token = jwt.sign(
        {
          id: user.id_usuario,
          usuario: user.nombre_usuario,
          rol: user.id_rol
        },
        constants.TOKEN_SECRET,
        { expiresIn: "2h" }
      );

      return {
        status: constants.SUCCEEDED_MESSAGE,
        usuario: {
          ...userSinPassword,
          rol_nombre: rolData?.nombre || null,
          url_logo: empresaData?.url_logo || null
        },
        token,
        failure_code: null,
        failure_message: null
      };

    } catch (error) {
      console.error("Error en loginInfo:", error);
      return {
        status: constants.INTERNAL_ERROR_MESSAGE,
        usuario: [],
        token: null,
        failure_code: error.code || 500,
        failure_message: error.message || "Error interno del servidor."
      };
    }
  }
};

module.exports = login;
