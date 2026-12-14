const mongoose = require('mongoose');

const agreementSchema = new mongoose.Schema({
    propertyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Property',
        required: true,
    },
    landlordId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tenantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    rentAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ['pending','active','terminated'],
        default: 'pending'
    }
},{ timestamp: true });

module.exports = mongoose.model('Agreement',agreementSchema);