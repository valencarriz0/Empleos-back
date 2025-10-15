import Pais from "../models/Pais.js";

export const getAllPaises = async (req, res) => {
  try {
    const paises = await Pais.findAll();
    res.json(paises);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener países", error });
  }
};

export const getPaisById = async (req, res) => {
  try {
    const pais = await Pais.findByPk(req.params.id);
    if (!pais) return res.status(404).json({ message: "País no encontrado" });
    res.json(pais);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar país", error });
  }
};

export const createPais = async (req, res) => {
  try {
    const pais = await Pais.create(req.body);
    res.status(201).json(pais);
  } catch (error) {
    res.status(500).json({ message: "Error al crear país", error });
  }
};

export const updatePais = async (req, res) => {
  try {
    const pais = await Pais.findByPk(req.params.id);
    if (!pais) return res.status(404).json({ message: "País no encontrado" });
    await pais.update(req.body);
    res.json(pais);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar país", error });
  }
};

export const deletePais = async (req, res) => {
  try {
    const pais = await Pais.findByPk(req.params.id);
    if (!pais) return res.status(404).json({ message: "País no encontrado" });
    await pais.destroy();
    res.json({ message: "País eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar país", error });
  }
};
