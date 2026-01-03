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
exports.CowRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cow_entity_1 = require("./typeorm/cow.entity");
const cow_mapper_1 = require("./cow.mapper");
let CowRepository = class CowRepository {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    async findAll() {
        const entities = await this.repository.find();
        return entities.map(item => cow_mapper_1.CowMapper.toDomain(item));
    }
    async findById(id) {
        const entity = await this.repository.findOneBy({ id });
        return entity ? cow_mapper_1.CowMapper.toDomain(entity) : null;
    }
    async create(data) {
        const persistenceData = {
            ...data,
            entryDate: data.entryDate ? new Date(data.entryDate).toISOString() : new Date().toISOString()
        };
        const entity = this.repository.create(persistenceData);
        const saved = await this.repository.save(entity);
        return cow_mapper_1.CowMapper.toDomain(saved);
    }
    async update(id, data) {
        const updateData = { ...data };
        if (data.entryDate) {
            updateData.entryDate = new Date(data.entryDate).toISOString();
        }
        await this.repository.update(id, updateData);
        return this.findById(id);
    }
    async delete(id) {
        await this.repository.delete(id);
    }
};
exports.CowRepository = CowRepository;
exports.CowRepository = CowRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cow_entity_1.CowEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CowRepository);
//# sourceMappingURL=cow.repository.js.map