import jwt from 'jsonwebtoken';
import 'dotenv/config'; // Make sure you have dotenv installed and configured for process.env.JWT_SECRET

const authMiddleware = async (req, res, next) => {
    try {
        // 1. Check if the Authorization header exists
        if (!req.headers.authorization) {
            return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
        }

        // 2. Extract the token string from the "Bearer <token>" format
        // The token is the second element (index 1) after splitting by space.
        const token = req.headers.authorization.split(' ')[1];

        if (!token) {
            return res.status(401).json({ success: false, message: 'Access denied. Token format invalid.' });
        }

        // 3. Verify the token using the actual JWT string and your secret key
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        
        // 4. Attach the decoded user ID securely to the request object
        req.userId = token_decode.id; // Corrected: Using req.userId

        next(); // Move to the next middleware or controller
    } catch (error) {
        // This handles expired, invalid signature, or malformed tokens
        console.error("JWT Verification Error:", error.message);
        return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
    }
};

export default authMiddleware;