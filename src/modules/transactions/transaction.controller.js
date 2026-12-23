const Transaction = require('./transaction.model');
const Agreement = require('../agreements/agreement.model');
const User = require('../auth/auth.model');

// 1. PAY RENT
const payRent = async (req, res) => {
    try {
        const { agreementId } = req.body;
        const tenantId = req.user.id;

        console.log("Payment request for Agreement ID:", agreementId);
        console.log("User ID making request:", req.user.id);

        // Find the agreement
        const agreement = await Agreement.findById(agreementId);
        if (!agreement) {
            return res.status(404).json({ error: "Agreement not found" });
        }

        if (agreement.tenantId.toString() !== tenantId) {
            return res.status(403).json({ error: "You can only pay for your own agreements" });
        }

        // Simulate payment success + 1% cashback
        const reward = agreement.rentAmount * 0.01;

        // Create transaction record
        const transaction = await Transaction.create({
            agreementId: agreement._id,
            tenantId: req.user.id,
            landlordId: agreement.landlordId,
            amount: agreement.rentAmount,
            paymentStatus: 'successful',
            rewardEarned: reward
        });

        // Update agreement status
        agreement.status = 'active';
        await agreement.save();

        res.status(201).json({
            message: "Rent paid successfully!",
            transaction,
            cashbackEarned: reward
        });

    } catch (error) {
        console.log("ERROR PROCESSING PAYMENT:", error);
        res.status(500).json({ error: error.message });
    }
};

// 2. GET LANDLORD TRANSACTIONS
const getLandlordTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ landlordId: req.user.id })
            .populate('tenantId', 'fullName mobileNumber');
        res.status(200).json(transactions);
    } catch (error) {
        console.log("ERROR FETCHING LANDLORD TRANSACTIONS:", error);
        res.status(500).json({ error: error.message });
    }
};

// EXPORT BOTH FUNCTIONS
module.exports = { payRent, getLandlordTransactions };