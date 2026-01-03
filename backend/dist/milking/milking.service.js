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
exports.MilkingService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const milking_entity_1 = require("./milking.entity");
let MilkingService = class MilkingService {
    milkingRepository;
    constructor(milkingRepository) {
        this.milkingRepository = milkingRepository;
    }
    findAll() {
        return this.milkingRepository.find({ relations: ['cow'] });
    }
    async findOne(id) {
        const log = await this.milkingRepository.findOne({ where: { id }, relations: ['cow'] });
        if (!log) {
            throw new common_1.NotFoundException(`Milking log with ID ${id} not found`);
        }
        return log;
    }
    async create(milkingLog) {
        const newLog = this.milkingRepository.create(milkingLog);
        return this.milkingRepository.save(newLog);
    }
    async remove(id) {
        await this.milkingRepository.delete(id);
    }
    async update(id, milkingLog) {
        await this.milkingRepository.update(id, milkingLog);
        return this.findOne(id);
    }
    findByCowId(cowId) {
        return this.milkingRepository.find({ where: { cow: { id: cowId } }, relations: ['cow'] });
    }
};
exports.MilkingService = MilkingService;
exports.MilkingService = MilkingService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(milking_entity_1.MilkingLog)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], MilkingService);
//# sourceMappingURL=milking.service.js.map