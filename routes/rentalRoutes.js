import express from "express";
import {
  createRental,
  getRentals,
    getRentalById,
    updateRental,
    deleteRental,
} from "../controllers/rentalController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/", protect, createRental);
router.get("/", protect, getRentals);
router.get("/:id", protect, getRentalById);
router.put("/:id", protect, updateRental);
router.delete("/:id", protect, deleteRental);
export default router;
