const mongoose = require('mongoose');
const { string } = require('zod');
const { required } = require('zod/mini');

const propertySchema = new mongoose.Schema({
    landlordId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true
    },
    title: {
        type: string,
        required: true
    },
    address: {
        type: string,
        required: true
    },
    rentAmount: {
        type: Number,
        required: true
    },
    status: {
        type:string,
        enum:['vacant','occupied'],
        default: 'vacant'
    }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);