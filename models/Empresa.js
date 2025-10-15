module.exports = (sequelize, DataTypes) => {
  const Empresa = sequelize.define(
    "Empresa",
    {
      id_empresa: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: { type: DataTypes.STRING, allowNull: false },
      descripcion: { type: DataTypes.TEXT, allowNull: true },
      email: { type: DataTypes.STRING, allowNull: true },
    },
    {
      tableName: "empresas",
      timestamps: false,
    }
  );

  return Empresa;
};
