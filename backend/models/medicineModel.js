
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        default: 0
    },

    lowStockLimit: {
        type: Number,
        required: true,
        default: 10
    },

    expiryDate: {
        type: Date,
        required: true
    }

});

const medicineModel = mongoose.models.medicine || mongoose.model("medicine", medicineSchema);

export default medicineModel;
