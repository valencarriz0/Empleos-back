// controllers/avisoController.js
const {
  sequelize,
  AvisoEmpleo,
  Empresa,
  Contrato,
  Ciudad,
  Provincia,
  Pais,
} = require("../models/index.js");

exports.createAviso = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { titulo, descripcion, id_contrato, id_ciudad, id_empresa, empresa } =
      req.body;

    let empresaId = id_empresa;

    // Si no se pasa id_empresa, intentar crear/obtener por nombre desde el objeto empresa
    if (!empresaId) {
      if (empresa && empresa.nombre) {
        let found = await Empresa.findOne({
          where: { nombre: empresa.nombre },
          transaction: t,
        });
        if (!found) {
          found = await Empresa.create(
            {
              nombre: empresa.nombre,
              descripcion: empresa.descripcion || null,
              email: empresa.email || null,
            },
            { transaction: t }
          );
        }
        empresaId = found.id_empresa;
      } else {
        await t.rollback();
        return res
          .status(400)
          .json({
            error:
              "Debe especificar id_empresa o empresa (con nombre) para crear el aviso",
          });
      }
    }

    const nuevoAviso = await AvisoEmpleo.create(
      {
        titulo,
        descripcion,
        id_contrato,
        id_ciudad,
        id_empresa: empresaId,
      },
      { transaction: t }
    );

    await t.commit();

    // Devolver aviso con relaciones cargadas
    const avisoFull = await AvisoEmpleo.findByPk(nuevoAviso.id_aviso_empleo, {
      include: [
        { model: Contrato, attributes: ["id_contrato", "nombre"] },
        {
          model: Empresa,
          attributes: ["id_empresa", "nombre", "email", "descripcion"],
        },
        {
          model: Ciudad,
          attributes: ["id_ciudad", "nombre"],
          include: [
            {
              model: Provincia,
              attributes: ["id_provincia", "nombre"],
              include: [{ model: Pais, attributes: ["id_pais", "nombre"] }],
            },
          ],
        },
      ],
    });

    return res.status(201).json(avisoFull);
  } catch (error) {
    await t.rollback();
    console.error(error);
    return res
      .status(500)
      .json({ error: "Error al crear el aviso", details: error.message });
  }
};

exports.updateAviso = async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body;
    const aviso = await AvisoEmpleo.findByPk(id);
    if (!aviso) return res.status(404).json({ error: "Aviso no encontrado" });

    await aviso.update(body);
    res.json(aviso);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar el aviso" });
  }
};

exports.deleteAviso = async (req, res) => {
  try {
    const { id } = req.params;
    const aviso = await AvisoEmpleo.findByPk(id);
    if (!aviso) return res.status(404).json({ error: "Aviso no encontrado" });
    await aviso.destroy();
    res.json({ message: "Aviso eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar el aviso" });
  }
};
