import express from "express";
import entryController from "../controllers/entryController";
const router = express.Router();

router.post("/", entryController.createEntry);
router.get("/", entryController.viewAllEntries);
router.patch("/:id", entryController.updateEntry);
router.delete("/:id", entryController.deleteEntry);

export default router;
