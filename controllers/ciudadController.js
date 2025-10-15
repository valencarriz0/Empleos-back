const { Ciudad, Provincia } = require("../models/index.js");

exports.getAllCiudades = async (req, res) => {
  try {
    const ciudades = await Ciudad.findAll({ include: Provincia });
    res.json(ciudades);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener ciudades", error });
  }
};

exports.getCiudadById = async (req, res) => {
  try {
    const ciudad = await Ciudad.findByPk(req.params.id, { include: Provincia });
    if (!ciudad)
      return res.status(404).json({ message: "Ciudad no encontrada" });
    res.json(ciudad);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar ciudad", error });
  }
};

exports.createCiudad = async (req, res) => {
  try {
    const ciudad = await Ciudad.create(req.body);
    res.status(201).json(ciudad);
  } catch (error) {
    res.status(500).json({ message: "Error al crear ciudad", error });
  }
};

exports.updateCiudad = async (req, res) => {
  try {
    const ciudad = await Ciudad.findByPk(req.params.id);
    if (!ciudad)
      return res.status(404).json({ message: "Ciudad no encontrada" });
    await ciudad.update(req.body);
    res.json(ciudad);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar ciudad", error });
  }
};

exports.deleteCiudad = async (req, res) => {
  try {
    const ciudad = await Ciudad.findByPk(req.params.id);
    if (!ciudad)
      return res.status(404).json({ message: "Ciudad no encontrada" });
    await ciudad.destroy();
    res.json({ message: "Ciudad eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar ciudad", error });
  }
};
