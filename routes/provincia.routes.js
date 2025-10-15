import express from "express";
import {
  getAllProvincias,
  getProvinciaById,
  createProvincia,
  updateProvincia,
  deleteProvincia,
} from "../controllers/provinciaController.js";

const router = express.Router();

router.get("/", getAllProvincias);
router.get("/:id", getProvinciaById);
router.post("/", createProvincia);
router.put("/:id", updateProvincia);
router.delete("/:id", deleteProvincia);

export default router;
