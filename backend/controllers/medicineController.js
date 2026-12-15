
import medicineModel from "../models/medicineModel.js";

// API for adding medicine
const addMedicine = async (req, res) => {
    try {
        const { name, category, description, price, quantity, lowStockLimit, expiryDate } = req.body;

        if (!name || !category || !description || price === undefined || quantity === undefined || !expiryDate) {
            return res.json({ success: false, message: "Missing Details" });
        }

        const medicineData = {
            name,
            category,
            description,
            price,
            quantity,
            lowStockLimit,
            expiryDate
        };

        const newMedicine = new medicineModel(medicineData);
        await newMedicine.save();

        res.json({ success: true, message: "Medicine Added" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


// API to get all medicines
const allMedicines = async (req, res) => {
    try {
        const medicines = await medicineModel.find({});

        res.json({ success: true, medicines });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


// API to update medicine
const updateMedicine = async (req, res) => {
    try {
        const { medicineId, name, category, description, price, quantity, lowStockLimit, expiryDate } = req.body;

        if (!medicineId) {
            return res.json({ success: false, message: "Medicine ID is required" });
        }

        const updateData = {
            name,
            category,
            description,
            price,
            quantity,
            lowStockLimit,
            expiryDate
        };

        Object.keys(updateData).forEach(key => {
            if (updateData[key] === undefined) {
                delete updateData[key];
            }
        });

        const updatedMedicine = await medicineModel.findByIdAndUpdate(
            medicineId,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedMedicine) {
            return res.json({ success: false, message: "Medicine not found" });
        }

        res.json({ success: true, message: "Medicine Updated" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


// API to delete medicine
const deleteMedicine = async (req, res) => {
    try {
        const { medicineId } = req.body;

        if (!medicineId) {
            return res.json({ success: false, message: "Medicine ID is required" });
        }

        const medicine = await medicineModel.findByIdAndDelete(medicineId);

        if (!medicine) {
            return res.json({ success: false, message: "Medicine not found" });
        }

        res.json({ success: true, message: "Medicine Deleted" });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};


export {
    addMedicine,
    allMedicines,
    updateMedicine,
    deleteMedicine
};
