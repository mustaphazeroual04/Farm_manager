"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CowsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const cows_controller_1 = require("./cows.controller");
const cows_service_1 = require("./cows.service");
const cow_entity_1 = require("./infrastructure/persistence/typeorm/cow.entity");
const cow_repository_1 = require("./infrastructure/persistence/cow.repository");
const cow_repository_2 = require("./domain/cow.repository");
let CowsModule = class CowsModule {
};
exports.CowsModule = CowsModule;
exports.CowsModule = CowsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([cow_entity_1.CowEntity])],
        controllers: [cows_controller_1.CowsController],
        providers: [
            cows_service_1.CowsService,
            {
                provide: cow_repository_2.COW_REPOSITORY,
                useClass: cow_repository_1.CowRepository,
            },
        ],
    })
], CowsModule);
//# sourceMappingURL=cows.module.js.map