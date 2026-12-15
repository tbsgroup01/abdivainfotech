import express from "express";
import { createContactLead } from "../controllers/contactLeadController.js";

const router = express.Router();

router.post("/", createContactLead);

export default router;
