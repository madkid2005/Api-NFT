import puppeteer from 'puppeteer';

export interface ScrapedCollectionData {
    floorPrice: number | null;
    volume24h: number | null;
    ownersCount: number | null;
    itemsCount: number | null;
    source: string;
}

export class ScraperService {
    // تابع کمکی برای اجرای پاتیر روی یک آدرس مشخص و گرفتن متن صفحه
    private static async getPageText(url: string): Promise<string | null> {
        let browser = null;
        try {
            browser = await puppeteer.launch({
                headless: true,
                executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
                args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
            });
            const page = await browser.newPage();
            await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36');
            
            await page.goto(url, { waitUntil: 'networkidle2', timeout: 25000 });
            await new Promise(resolve => setTimeout(resolve, 4000)); // ۴ ثانیه صبر برای رندر کامل دیتای پویا

            return await page.evaluate('document.body.innerText') as string;
        } catch (e) {
            console.error(`❌ خطا در لود آدرس ${url}:`, e);
            return null;
        } finally {
            if (browser) await browser.close();
        }
    }

    static async scrapeCollectionMultiSource(slug: string): Promise<ScrapedCollectionData> {
        // مقادیر پیش‌فرض
        let result: ScrapedCollectionData = {
            floorPrice: null,
            volume24h: null,
            ownersCount: null,
            itemsCount: null,
            source: 'none'
        };

        // --- منبع اول: تلاش برای خواندن از Blur ---
        console.log(`🔍 تلاش برای استخراج از Blur برای ${slug}...`);
        const blurText = await this.getPageText(`https://blur.io/collection/${slug}`);
        
        if (blurText) {
            const matchFloor = blurText.match(/floor price[\s\n]*([0-9.]+)/i) || blurText.match(/floor[\s\n]*([0-9.]+)/i);
            const matchVol = blurText.match(/24h volume[\s\n]*([0-9.,]+)/i) || blurText.match(/volume[\s\n]*([0-9.,]+)/i);
            const matchOwners = blurText.match(/owners[\s\n]*([0-9.,]+)/i);
            const matchItems = blurText.match(/items[\s\n]*([0-9.,]+)/i);

            if (matchFloor) result.floorPrice = parseFloat(matchFloor[1]);
            if (matchVol) result.volume24h = parseFloat(matchVol[1].replace(/,/g, ''));
            if (matchOwners) result.ownersCount = parseFloat(matchOwners[1].replace(/,/g, ''));
            if (matchItems) result.itemsCount = parseFloat(matchItems[1].replace(/,/g, ''));
            result.source = 'blur';
        }

        // --- منبع دوم (پشتیبان طلایی): اگر فیلدها صفر یا نال بودند، از OpenSea می‌گیریم ---
        if (!result.volume24h || !result.ownersCount || result.volume24h === 0) {
            console.log(`⚠️ دیتای Blur ناقص بود (یا صفر نشون داد). تلاش برای منبع دوم: OpenSea...`);
            const osText = await this.getPageText(`https://opensea.io/collection/${slug}`);
            
            if (osText) {
                // ریجکس‌های اختصاصی برای ساختار متنی OpenSea
                const osFloor = osText.match(/floor price[\s\n]*([0-9.]+)/i) || osText.match(/([0-9.]+)\s*ETH/i);
                const osVol = osText.match(/total volume[\s\n]*([0-9.,]+)/i) || osText.match(/volume[\s\n]*([0-9.,]+)/i);
                const osOwners = osText.match(/unique owners[\s\n]*([0-9.,]+)/i) || osText.match(/owners[\s\n]*([0-9.,]+)/i);
                const osItems = osText.match(/total items[\s\n]*([0-9.,]+)/i) || osText.match(/items[\s\n]*([0-9.,]+)/i);

                // پر کردن فیلدهای خالی با دیتای معتبر OpenSea
                if (!result.floorPrice && osFloor) result.floorPrice = parseFloat(osFloor[1]);
                if ((!result.volume24h || result.volume24h === 0) && osVol) result.volume24h = parseFloat(osVol[1].replace(/,/g, ''));
                if ((!result.ownersCount || result.ownersCount === 0) && osOwners) result.ownersCount = parseFloat(osOwners[1].replace(/,/g, ''));
                if ((!result.itemsCount || result.itemsCount === 0) && osItems) result.itemsCount = parseFloat(osItems[1].replace(/,/g, ''));
                
                result.source = result.source === 'blur' ? 'blur + opensea' : 'opensea';
            }
        }

        return result;
    }
}