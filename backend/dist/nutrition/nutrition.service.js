"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NutritionService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const nutrition_entity_1 = require("./nutrition.entity");
let NutritionService = class NutritionService {
    nutritionRepository;
    constructor(nutritionRepository) {
        this.nutritionRepository = nutritionRepository;
    }
    findAll() {
        return this.nutritionRepository.find();
    }
    async findOne(id) {
        const plan = await this.nutritionRepository.findOneBy({ id });
        if (!plan) {
            throw new common_1.NotFoundException(`Nutrition plan with ID ${id} not found`);
        }
        return plan;
    }
    create(plan) {
        return this.nutritionRepository.save(plan);
    }
    async remove(id) {
        await this.nutritionRepository.delete(id);
    }
    async update(id, plan) {
        await this.nutritionRepository.update(id, plan);
        return this.findOne(id);
    }
};
exports.NutritionService = NutritionService;
exports.NutritionService = NutritionService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(nutrition_entity_1.NutritionPlan)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], NutritionService);
//# sourceMappingURL=nutrition.service.js.map