import { Request, Response, NextFunction } from 'express';

// مطمئن شو کلمه export اینجا وجود دارد
export const validateApiKey = (req: Request, res: Response, next: NextFunction) => {
    const apiKey = req.headers['x-api-key'] || req.headers['X-API-Key'];

    if (!apiKey) {
        return res.status(401).json({ success: false, message: 'API Key is missing.' });
    }

    if (apiKey !== process.env.VALID_API_KEY) {
        return res.status(403).json({ success: false, message: 'Invalid API Key.' });
    }

    next();
};