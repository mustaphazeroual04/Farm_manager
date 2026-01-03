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
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const cows_module_1 = require("./cows/cows.module");
const milking_module_1 = require("./milking/milking.module");
const nutrition_module_1 = require("./nutrition/nutrition.module");
const typeorm_1 = require("@nestjs/typeorm");
const cow_entity_1 = require("./cows/infrastructure/persistence/typeorm/cow.entity");
const milking_entity_1 = require("./milking/milking.entity");
const nutrition_entity_1 = require("./nutrition/nutrition.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: process.env.DB_HOST || 'localhost',
                port: parseInt(process.env.DB_PORT || '5432'),
                username: process.env.DB_USERNAME || 'postgres',
                password: process.env.DB_PASSWORD || 'password',
                database: process.env.DB_DATABASE || 'dairy_farm',
                entities: [cow_entity_1.CowEntity, milking_entity_1.MilkingLog, nutrition_entity_1.NutritionPlan],
                synchronize: true,
            }),
            cows_module_1.CowsModule,
            milking_module_1.MilkingModule,
            nutrition_module_1.NutritionModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map