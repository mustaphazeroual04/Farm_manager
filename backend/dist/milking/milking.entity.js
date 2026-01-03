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
exports.MilkingLog = void 0;
const typeorm_1 = require("typeorm");
const cow_entity_1 = require("../cows/infrastructure/persistence/typeorm/cow.entity");
let MilkingLog = class MilkingLog {
    id;
    date;
    time;
    quantityLiters;
    notes;
    cow;
};
exports.MilkingLog = MilkingLog;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], MilkingLog.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", String)
], MilkingLog.prototype, "date", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], MilkingLog.prototype, "time", void 0);
__decorate([
    (0, typeorm_1.Column)('float'),
    __metadata("design:type", Number)
], MilkingLog.prototype, "quantityLiters", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], MilkingLog.prototype, "notes", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cow_entity_1.CowEntity, (cow) => cow.milkingLogs, { onDelete: 'CASCADE' }),
    __metadata("design:type", cow_entity_1.CowEntity)
], MilkingLog.prototype, "cow", void 0);
exports.MilkingLog = MilkingLog = __decorate([
    (0, typeorm_1.Entity)()
], MilkingLog);
//# sourceMappingURL=milking.entity.js.map