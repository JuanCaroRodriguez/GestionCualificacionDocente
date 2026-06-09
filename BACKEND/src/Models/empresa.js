const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Empresa = sequelize.define('Empresa', {
  nombre_empresa:{
    type: DataTypes.STRING,
    allowNull: false
  },
  sede_empresa:{
    type: DataTypes.STRING,
    allowNull: false
  },
  numero_identificacion:{
    type: DataTypes.STRING,
    allowNull: false
  },
  razon_social:{
    type: DataTypes.STRING,
    allowNull: false
  },
  pais:{
    type: DataTypes.STRING,
    allowNull: false
  },
  ciudad:{
    type: DataTypes.STRING,
    allowNull: false
  },
  departamento:{
    type: DataTypes.STRING,
    allowNull: false
  },
  direccion:{
    type: DataTypes.STRING,
    allowNull: false
  },
  telefono:{
    type: DataTypes.STRING,
    allowNull: false
  },
  correo_electronico:{
    type: DataTypes.STRING,
    allowNull: false
  },
  url_logo:{
    type: DataTypes.STRING,
    allowNull: false
  },
  pagina_web:{
    type: DataTypes.STRING,
    allowNull: false
  },
  id_empresa:{
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  aws_config:{
    type: DataTypes.STRING,
    allowNull: false
  },
  colores_empresa:{
    type: DataTypes.JSON,
    allowNull: true
  },
  estado_activo:{
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'empresa',
  timestamps: false
});               

module.exports = Empresa;
