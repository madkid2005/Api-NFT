import { Request, Response } from 'express';

export class WalletController {
    static async getActivity(req: Request, res: Response) {
        try {
            const { address } = req.params;
            const chain = req.query.chain || 'ethereum';

            // دیتای موک تراکنش‌های عمومی کیف پول
            const mockActivity = [
                {
                    tx_hash: '0xabc123...',
                    chain,
                    activity_type: 'buy',
                    collection_name: 'Bored Ape Yacht Club',
                    token_id: '4532',
                    price: 12.10,
                    currency: 'ETH',
                    timestamp: new Date().toISOString()
                },
                {
                    tx_hash: '0xdef456...',
                    chain,
                    activity_type: 'transfer',
                    collection_name: 'Mutant Ape Yacht Club',
                    token_id: '8821',
                    price: 0,
                    currency: 'ETH',
                    timestamp: new Date(Date.now() - 3600000).toISOString()
                }
            ];

            return res.status(200).json({
                success: true,
                wallet: address,
                data: mockActivity
            });
        } catch (error: any) {
            return res.status(500).json({ success: false, message: error.message || 'Internal Server Error' });
        }
    }
}