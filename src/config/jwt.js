const jwt = require('jsonwebtoken');

//Generate a token that lasts for 1 day
const signAccessToken = (user) => {
    return jwt.sign(
        {
            id: user._id,
            role: user.role
        },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn:'1d'}
    );
};

const verifyAccessToken = (token) => {
    return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
};

module.exports = { signAccessToken, verifyAccessToken};


