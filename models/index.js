const { Sequelize, DataTypes } = require("sequelize");
const dotenv = require("dotenv");
dotenv.config();

const DB_NAME = process.env.DB_NAME || "empleos_db";
const DB_USER = process.env.DB_USER || "postgres";
const DB_PASS = process.env.DB_PASS || "password";
const DB_HOST = process.env.DB_HOST || "localhost";
const DB_PORT = process.env.DB_PORT || 5432;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASS, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "postgres",
  logging: false,
});

// Import models
const Pais = require("./Pais")(sequelize, DataTypes);
const Provincia = require("./Provincia")(sequelize, DataTypes);
const Ciudad = require("./Ciudad")(sequelize, DataTypes);
const Contrato = require("./Contrato")(sequelize, DataTypes);
const Empresa = require("./Empresa")(sequelize, DataTypes);
const AvisoEmpleo = require("./avisoModel")(sequelize, DataTypes);

// Associations
Pais.hasMany(Provincia, { foreignKey: "id_pais" });
Provincia.belongsTo(Pais, { foreignKey: "id_pais" });

Provincia.hasMany(Ciudad, { foreignKey: "id_provincia" });
Ciudad.belongsTo(Provincia, { foreignKey: "id_provincia" });

Ciudad.hasMany(AvisoEmpleo, { foreignKey: "id_ciudad" });
AvisoEmpleo.belongsTo(Ciudad, { foreignKey: "id_ciudad" });

Contrato.hasMany(AvisoEmpleo, { foreignKey: "id_contrato" });
AvisoEmpleo.belongsTo(Contrato, { foreignKey: "id_contrato" });

Empresa.hasMany(AvisoEmpleo, { foreignKey: "id_empresa" });
AvisoEmpleo.belongsTo(Empresa, { foreignKey: "id_empresa" });

module.exports = {
  sequelize,
  Sequelize,
  Pais,
  Provincia,
  Ciudad,
  Contrato,
  Empresa,
  AvisoEmpleo,
};
