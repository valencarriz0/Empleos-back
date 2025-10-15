module.exports = (sequelize, DataTypes) => {
  const AvisoEmpleo = sequelize.define(
    "AvisoEmpleo",
    {
      id_aviso_empleo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      fecha: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      titulo: { type: DataTypes.STRING, allowNull: false },
      descripcion: { type: DataTypes.TEXT, allowNull: false },
      id_contrato: { type: DataTypes.INTEGER, allowNull: false },
      id_empresa: { type: DataTypes.INTEGER, allowNull: false },
      id_ciudad: { type: DataTypes.INTEGER, allowNull: false },
    },
    {
      tableName: "avisos_empleo",
      timestamps: false,
    }
  );

  return AvisoEmpleo;
};
