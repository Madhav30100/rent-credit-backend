const Transaction = require('./transaction.model');
const Agreement = require('../agreements/agreement.model');
const User = require('../auth/auth.model')

const payRent = async (req, res) => {
    try {
        const { agreementId } = req.body;
        const tenantId = req.user.id;

    // Log what we received
    console.log("Payment request for Agreement ID:",agreementId);
    console.log("User ID making request:", req.user.id);

    // 1. Find the agreement
    const agreement = await Agreement.findById(agreementId);
    if(!agreement) {
        return res.status(404).json({ error:"Agreement not found"});
    }

    if(agreement.tenantId.toString() !== tenantId) {
        return res.status(403).json({ error:"You can only pay for your own agreements"});
    }

    // 2.Simulate Payment Success (in real life,You'd call Razorpay here)
    // Calculate 1% cashback reward
    const reward = agreement.rentAmount*0.01;

    // 3. Create the transaction record
    const transaction = await Transaction.create({
        agreementid: agreement._id,
        tenantId: req.user.id,
        landlordId: agreement.landlordId,
        amount: agreement.rentAmount,
        paymentStatus: 'successful',
        rewardEarned: reward
    });

    // 4. Update the agreement status to 'active' (since it's noe paid)
    agreement.status = 'active',
    await agreement.save();

    res.status(201).json({
        message:"Rent paid successfully!",
        transaction,
        cashbackEarned: reward
    });

    } catch(error) {
        console.log("ERROR PROCESSING PAYMENT:", error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { payRent };