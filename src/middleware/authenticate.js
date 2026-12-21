const jwt = require('jsonwebtoken')

const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    console.log("AUTH HEADER:", authHeader);

    if(!authHeader || !authHeader.startsWith('Bearer')) {
        return res.status(401).json({error:"Access denied. No token provided."});
    }

    const token = authHeader.split(' ')[1];

    try{
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        req.user = decoded; // Attach user ID and role to the request
        next(); // Let them pass to the controller
    } catch (error) {
        console.log("JWT VERIFY ERROR:", error.message);
        return res.status(401).json({ error:"Invalid or expired token."});
    }
};

module.exports = { authenticate };