"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const articles_module_1 = require("./articles/articles.module");
const categories_module_1 = require("./categories/categories.module");
const seed_module_1 = require("./seed/seed.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            mongoose_1.MongooseModule.forRoot(process.env.MONGODB_URI || 'mongodb+srv://kryupa:WfPassw0rd@kryupa.6elfh.mongodb.net/newshub?retryWrites=true&w=majority&appName=kryupa/newshub', {
                connectionFactory: (connection) => {
                    connection.on('connected', () => {
                        console.log('✅ MongoDB connected successfully');
                    });
                    connection.on('error', (error) => {
                        console.log('❌ MongoDB connection error:', error.message);
                    });
                    connection.on('disconnected', () => {
                        console.log('⚠️ MongoDB disconnected');
                    });
                    return connection;
                },
            }),
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'fallback-secret',
                signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
            }),
            passport_1.PassportModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            articles_module_1.ArticlesModule,
            categories_module_1.CategoriesModule,
            seed_module_1.SeedModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map