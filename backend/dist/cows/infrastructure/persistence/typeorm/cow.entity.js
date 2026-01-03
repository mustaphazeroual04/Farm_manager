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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CowEntity = void 0;
const typeorm_1 = require("typeorm");
const milking_entity_1 = require("../../../../milking/milking.entity");
let CowEntity = class CowEntity {
    id;
    tagNumber;
    breed;
    age;
    entryDate;
    healthStatus;
    milkingLogs;
};
exports.CowEntity = CowEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], CowEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CowEntity.prototype, "tagNumber", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], CowEntity.prototype, "breed", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], CowEntity.prototype, "age", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', default: () => 'CURRENT_DATE' }),
    __metadata("design:type", String)
], CowEntity.prototype, "entryDate", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'Healthy' }),
    __metadata("design:type", String)
], CowEntity.prototype, "healthStatus", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => milking_entity_1.MilkingLog, (log) => log.cow),
    __metadata("design:type", Array)
], CowEntity.prototype, "milkingLogs", void 0);
exports.CowEntity = CowEntity = __decorate([
    (0, typeorm_1.Entity)()
], CowEntity);
//# sourceMappingURL=cow.entity.js.map