import { Request, Response } from 'express';
import { CollectionService } from './collection.service';

export class CollectionController {
    
    // ۱. متد دریافت بر اساس اسلاگ
    static async getBySlug(req: Request, res: Response) {
        try {
            const { slug } = req.params;
            if (!slug) return res.status(400).json({ success: false, message: 'Slug is required.' });
            
            const result = await CollectionService.getCollectionData(slug);
            return res.status(200).json({ success: true, data: result });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message || 'Internal Error' });
        }
    }

    // ۲. متد سرچ مجموعه‌ها
    static async searchCollections(req: Request, res: Response) {
        try {
            const query = req.query.q ? (req.query.q as string).toLowerCase() : '';
            const mockCollections = [
                { name: 'Bored Ape Yacht Club', slug: 'boredapeyachtclub', floor_price: 12.45, volume_24h: 245.67 }
            ];
            const filtered = mockCollections.filter(c => c.name.toLowerCase().includes(query));
            return res.status(200).json({ success: true, data: filtered });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }

    // ۳. متد لیست فروش‌ها
    static async getSales(req: Request, res: Response) {
        try {
            const { collection_slug } = req.params;
            return res.status(200).json({ success: true, message: `Sales for ${collection_slug}` });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message });
        }
    }
}