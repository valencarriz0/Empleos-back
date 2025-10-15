module.exports = (sequelize, DataTypes) => {
  const Provincia = sequelize.define(
    "Provincia",
    {
      id_provincia: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nombre: { type: DataTypes.STRING, allowNull: false },
      id_pais: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      tableName: "provincias",
      timestamps: false,
    }
  );

  return Provincia;
};
