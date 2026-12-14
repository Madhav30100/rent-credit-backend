const { property } = require('zod');
const Property = require('./property.model')

// 1.Add a property (Landlord only)
const addProperty = async (req, res) => {
    try {
        const { title, address, rentAmount } = req.body;

        // req.user.id comes from the authenticate middleware!
        const newProperty = await Property.create({
            landlordId: req.user.id,
            title,
            address,
            rentAmount
        });

        res.status(201).json({message:"Property added successfully!",property: newProperty});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2.Get properties for the logged-in landlord
const getMyproperties = async (req, res) => {
    try {
        const properties = await Property.find({ landlordId: req.user.id });
        res.status(200).json(properties);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
};

module.exports = { addProperty, getMyproperties };