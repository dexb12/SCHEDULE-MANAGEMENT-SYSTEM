import express from "express";
import {
  getAllNurses,
  getNurseById,
  addNurse,
  updateNurse,
  deleteNurse,
} from "../controllers/nurseController.js";

const router = express.Router();

router.get("/", getAllNurses);
router.get("/:id", getNurseById);
router.post("/", addNurse);
router.put("/:id", updateNurse);
router.delete("/:id", deleteNurse);

export default router;
