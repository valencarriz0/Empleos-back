const { Empresa } = require("../models/index.js");

exports.getAllEmpresas = async (req, res) => {
  try {
    const empresas = await Empresa.findAll();
    res.json(empresas);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener empresas", error });
  }
};

exports.getEmpresaById = async (req, res) => {
  try {
    const empresa = await Empresa.findByPk(req.params.id);
    if (!empresa)
      return res.status(404).json({ message: "Empresa no encontrada" });
    res.json(empresa);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar empresa", error });
  }
};

exports.createEmpresa = async (req, res) => {
  try {
    const empresa = await Empresa.create(req.body);
    res.status(201).json(empresa);
  } catch (error) {
    res.status(500).json({ message: "Error al crear empresa", error });
  }
};

exports.updateEmpresa = async (req, res) => {
  try {
    const empresa = await Empresa.findByPk(req.params.id);
    if (!empresa)
      return res.status(404).json({ message: "Empresa no encontrada" });
    await empresa.update(req.body);
    res.json(empresa);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar empresa", error });
  }
};

exports.deleteEmpresa = async (req, res) => {
  try {
    const empresa = await Empresa.findByPk(req.params.id);
    if (!empresa)
      return res.status(404).json({ message: "Empresa no encontrada" });
    await empresa.destroy();
    res.json({ message: "Empresa eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar empresa", error });
  }
};
