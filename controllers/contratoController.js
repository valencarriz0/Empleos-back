const { Contrato } = require("../models/index.js");

exports.getAllContratos = async (req, res) => {
  try {
    const contratos = await Contrato.findAll();
    res.json(contratos);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener contratos", error });
  }
};

exports.getContratoById = async (req, res) => {
  try {
    const contrato = await Contrato.findByPk(req.params.id);
    if (!contrato)
      return res.status(404).json({ message: "Contrato no encontrado" });
    res.json(contrato);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar contrato", error });
  }
};

exports.createContrato = async (req, res) => {
  try {
    const contrato = await Contrato.create(req.body);
    res.status(201).json(contrato);
  } catch (error) {
    res.status(500).json({ message: "Error al crear contrato", error });
  }
};

exports.updateContrato = async (req, res) => {
  try {
    const contrato = await Contrato.findByPk(req.params.id);
    if (!contrato)
      return res.status(404).json({ message: "Contrato no encontrado" });
    await contrato.update(req.body);
    res.json(contrato);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar contrato", error });
  }
};

exports.deleteContrato = async (req, res) => {
  try {
    const contrato = await Contrato.findByPk(req.params.id);
    if (!contrato)
      return res.status(404).json({ message: "Contrato no encontrado" });
    await contrato.destroy();
    res.json({ message: "Contrato eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar contrato", error });
  }
};
