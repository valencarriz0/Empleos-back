module.exports = (sequelize, DataTypes) => {
  const Contrato = sequelize.define(
    "Contrato",
    {
      id_contrato: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: { type: DataTypes.STRING, allowNull: false },
    },
    {
      tableName: "contratos",
      timestamps: false,
    }
  );

  return Contrato;
};
