"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productionConfig = void 0;
exports.productionConfig = {
    app: {
        port: 8080,
        environment: 'production',
    },
    logging: {
        level: 'info',
        format: 'json',
    },
    api: {
        baseUrl: process.env.API_BASE_URL || 'https://api.example.com',
    },
};
//# sourceMappingURL=production.js.map