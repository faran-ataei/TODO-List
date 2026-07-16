import express from 'express';
import { createDirectory, deleteDirectory, getAllUserDirectories, updateDirectory } from '../controllers/directories.controller.js';


const router = express.Router();

router.get("/:id",getAllUserDirectories)
router.post("/",createDirectory)
router.put("/:id",updateDirectory)
router.delete("/:id",deleteDirectory)

export default router;