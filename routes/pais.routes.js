import express from "express";
import {
  getAllPaises,
  getPaisById,
  createPais,
  updatePais,
  deletePais,
} from "../controllers/pais.controller.js";

const router = express.Router();

router.get("/", getAllPaises);
router.get("/:id", getPaisById);
router.post("/", createPais);
router.put("/:id", updatePais);
router.delete("/:id", deletePais);

export default router;
