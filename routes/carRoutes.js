import express from "express";
import {
  addCar,
  getCars,
    getCarById,
    updateCar,
    deleteCar,
} from "../controllers/carController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", protect, addCar);
router.get("/", getCars);
router.get("/:id", getCarById);
router.put("/:id", protect, updateCar);
router.delete("/:id", protect, deleteCar);
export default router;