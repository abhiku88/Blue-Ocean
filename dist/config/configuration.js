"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('app', () => ({
    port: parseInt(process.env.PORT || '3000', 10),
    mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/nestjs-course-service',
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret',
    // Add other configuration settings as needed
}));
