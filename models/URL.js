import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
    originalUrl: {
        type: String,
        required: true,
        match: [/^https?:\/\/[^\s$.?#].[^\s]*$/i, 'Please provide a valid URL']
    },
    shortId: {
        type: String,
        required: true,
        unique: true
    }
}, { timestamps: true });

const URL = mongoose.model('URL', urlSchema);

export default URL;