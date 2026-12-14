const Agreement = require('./agreement.model');
const Property = require('../properties/property.model');
const User = require('../auth/auth.model'); // Required for populate later

// ==========================================
// 1. CREATE AGREEMENT (POST Request)
// ==========================================
const createAgreement = async (req, res) => {
  try {
    const { propertyId } = req.body;
    
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({ error: "Property not found" });
    }

    const newAgreement = await Agreement.create({
      propertyId: property._id,
      landlordId: property.landlordId,
      tenantId: req.user.id, 
      rentAmount: property.rentAmount,
      status: 'pending'
    });

    res.status(201).json({ message: "Agreement requested", agreement: newAgreement });
  } catch (error) {
    console.error("❌ ERROR SAVING AGREEMENT:", error);
    res.status(500).json({ error: error.message });
  }
};

// ==========================================
// 2. GET MY AGREEMENTS (GET Request)
// ==========================================
const getMyAgreements = async (req, res) => {
  try {
    // We commented out populate temporarily to fix the 500 error
    const agreements = await Agreement.find({ tenantId: req.user.id })
      .populate('propertyId', 'title address') 
      .populate('landlordId', 'fullName');

    console.log("✅ Found agreements:", agreements);
    res.status(200).json(agreements);
    
  } catch (error) {
    console.error("❌ ERROR FETCHING AGREEMENTS:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createAgreement, getMyAgreements };