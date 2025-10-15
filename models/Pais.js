module.exports = (sequelize, DataTypes) => {
  const Pais = sequelize.define(
    "Pais",
    {
      id_pais: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: { type: DataTypes.STRING, allowNull: false },
      codigo: { type: DataTypes.INTEGER, allowNull: true },
    },
    {
      tableName: "paises",
      timestamps: false,
    }
  );

  return Pais;
};
