// مطمئن شو که ساختار ایمپورت دقیقاً به این صورت تفکیک شده است:
import redisClient, { connectRedis } from './config/redis'; 
import app from './app';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        // ۱. ابتدا به ردیس متصل می‌شویم
        await connectRedis();

        // ۲. سرور را بالا می‌آوریم
        app.listen(PORT, () => {
            console.log(`🔥 Server is running`);
            console.log(`🌐 Local Environment: http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
};

startServer();