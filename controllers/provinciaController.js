const { Provincia, Pais } = require("../models/index.js");

exports.getAllProvincias = async (req, res) => {
  try {
    const provincias = await Provincia.findAll({ include: Pais });
    res.json(provincias);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener provincias", error });
  }
};

exports.getProvinciaById = async (req, res) => {
  try {
    const provincia = await Provincia.findByPk(req.params.id, {
      include: Pais,
    });
    if (!provincia)
      return res.status(404).json({ message: "Provincia no encontrada" });
    res.json(provincia);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar provincia", error });
  }
};

exports.createProvincia = async (req, res) => {
  try {
    const provincia = await Provincia.create(req.body);
    res.status(201).json(provincia);
  } catch (error) {
    res.status(500).json({ message: "Error al crear provincia", error });
  }
};

exports.updateProvincia = async (req, res) => {
  try {
    const provincia = await Provincia.findByPk(req.params.id);
    if (!provincia)
      return res.status(404).json({ message: "Provincia no encontrada" });
    await provincia.update(req.body);
    res.json(provincia);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar provincia", error });
  }
};

exports.deleteProvincia = async (req, res) => {
  try {
    const provincia = await Provincia.findByPk(req.params.id);
    if (!provincia)
      return res.status(404).json({ message: "Provincia no encontrada" });
    await provincia.destroy();
    res.json({ message: "Provincia eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar provincia", error });
  }
};
