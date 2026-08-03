import { createClient } from 'redis';

const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

// ۱. این لاگر را خالی می‌گذاریم تا ارورهای کانکشن، ترمینال را شلوغ نکنند
redisClient.on('error', (err) => {
    // خطایی لاگ نمی‌شود تا برنامه به کارش ادامه دهد
});

export const connectRedis = async () => {
    try {
        // ۲. تلاش برای اتصال با زمان انتظار بسیار کوتاه (Timeout)
        await Promise.race([
            redisClient.connect(),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Timeout')), 1000))
        ]);
        console.log('🚀 Connected to Redis successfully');
    } catch (error) {
        // ۳. اگر ردیس نبود، سرور کرش نمی‌کند و این پیام راهنما را می‌دهد
        console.log('⚠️ Redis Server is NOT running. App will safely bypass caching and fetch live data.');
        
        // موک (Mock) کردن متدها تا در بقیه فایل‌ها ارور نداشته باشیم
        redisClient.get = async () => null;
        redisClient.setEx = async () => 'OK';
    }
};

export default redisClient;