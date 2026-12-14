const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    agreementid: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'Agreement',
        required: true
    },
    tenantId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    landlordId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum:['initiated','successful','failed'],
        default: 'intiated'
    },
    rewardEarned: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('Transactions', transactionSchema);