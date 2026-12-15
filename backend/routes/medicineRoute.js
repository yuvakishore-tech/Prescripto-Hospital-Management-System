
import express from "express";
import authAdmin from "../middleware/authAdmin.js";

import {
    addMedicine,
    allMedicines,
    updateMedicine,
    deleteMedicine
} from "../controllers/medicineController.js";

const medicineRouter = express.Router();

medicineRouter.post("/add", authAdmin, addMedicine);
medicineRouter.get("/list", authAdmin, allMedicines);
medicineRouter.post("/update", authAdmin, updateMedicine);
medicineRouter.post("/delete", authAdmin, deleteMedicine);

export default medicineRouter;
