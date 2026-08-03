import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express'; 
import { swaggerDocument } from './config/swagger'; 
import { CollectionController } from './modules/collection/collection.controller';
import { WalletController } from './modules/wallet/wallet.controller';

const app = express();

app.use(cors());
app.use(express.json());

// راه‌اندازی مسیر مستندات گرافیکی Swagger بر روی آدرس /docs
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// روت‌های اصلی برنامه
app.get('/v1/crypto-nft/collection/:slug', CollectionController.getBySlug);
app.get('/v1/crypto-nft/search', CollectionController.searchCollections);
app.get('/v1/crypto-nft/sales/:collection_slug', CollectionController.getSales);
app.get('/v1/crypto-nft/wallet/:address', WalletController.getActivity);

app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Endpoint not found' });
});

export default app;