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
exports.CowsService = void 0;
const common_1 = require("@nestjs/common");
const cow_repository_1 = require("./domain/cow.repository");
let CowsService = class CowsService {
    cowRepository;
    constructor(cowRepository) {
        this.cowRepository = cowRepository;
    }
    async create(createCowDto) {
        return this.cowRepository.create(createCowDto);
    }
    async findAll() {
        return this.cowRepository.findAll();
    }
    async findOne(id) {
        const cow = await this.cowRepository.findById(id);
        if (!cow) {
            throw new common_1.NotFoundException(`Cow with ID ${id} not found`);
        }
        return cow;
    }
    async update(id, updateCowDto) {
        const updated = await this.cowRepository.update(id, updateCowDto);
        if (!updated) {
            throw new common_1.NotFoundException(`Cow with ID ${id} not found`);
        }
        return updated;
    }
    async remove(id) {
        await this.cowRepository.delete(id);
    }
};
exports.CowsService = CowsService;
exports.CowsService = CowsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cow_repository_1.COW_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CowsService);
//# sourceMappingURL=cows.service.js.map