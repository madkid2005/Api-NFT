import { JsonObject } from 'swagger-ui-express';

export const swaggerDocument: JsonObject = {
  openapi: '3.0.0',
  info: {
    title: 'Project 11 Crypto & NFT API Docs',
    version: '1.0.0',
    description: 'مستندات رسمی و پلتفرم تست اندپوینت‌های بازار کریپتو و ان‌اف‌تی'
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'سرور توسعه لوکال'
    }
  ],
  paths: {
    '/v1/crypto-nft/collection/{slug}': {
      get: {
        summary: 'دریافت مشخصات و قیمت کف یک کلکسیون ان‌اف‌تی',
        parameters: [
          {
            name: 'slug',
            in: 'path',
            required: true,
            schema: { type: 'string' },
            example: 'boredapeyachtclub'
          }
        ],
        responses: {
          200: {
            description: 'عملیات موفقیت‌آمیز',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { type: 'object' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/v1/crypto-nft/swap/quote': {
      get: {
        summary: 'محاسبه و پیش‌بینی نرخ تبدیل دو توکن کریپتویی',
        parameters: [
          { name: 'from', in: 'query', required: true, schema: { type: 'string' }, example: 'BTC' },
          { name: 'to', in: 'query', required: true, schema: { type: 'string' }, example: 'ETH' },
          { name: 'amount', in: 'query', required: true, schema: { type: 'number' }, example: 2 }
        ],
        responses: {
          200: { description: 'محاسبه با موفقیت انجام شد' }
        }
      }
    },
    '/v1/crypto-nft/search': {
      get: {
        summary: 'جستجو و رتبه‌بندی مجموعه‌ها',
        parameters: [
          { name: 'q', in: 'query', required: false, schema: { type: 'string' }, example: 'bored' }
        ],
        responses: {
          200: { description: 'نتایج جستجو' }
        }
      }
    },
    '/v1/crypto-nft/wallet/{address}': {
      get: {
        summary: 'ردیابی تراکنش‌ها و فعالیت‌های عمومی یک کیف‌پول',
        parameters: [
          { name: 'address', in: 'path', required: true, schema: { type: 'string' }, example: '0x71C...392a' }
        ],
        responses: {
          200: { description: 'لیست تراکنش‌ها' }
        }
      }
    }
  }
};