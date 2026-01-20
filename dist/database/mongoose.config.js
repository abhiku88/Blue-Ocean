"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mongooseConfig = void 0;
const config_1 = require("@nestjs/config");
exports.mongooseConfig = {
    useFactory: (configService) => ({
        uri: configService.get('app.mongoUri'),
    }),
    inject: [config_1.ConfigService],
};
