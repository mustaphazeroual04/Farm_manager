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
exports.MilkingController = void 0;
const common_1 = require("@nestjs/common");
const milking_service_1 = require("./milking.service");
let MilkingController = class MilkingController {
    milkingService;
    constructor(milkingService) {
        this.milkingService = milkingService;
    }
    findAll(cowId) {
        if (cowId) {
            return this.milkingService.findByCowId(+cowId);
        }
        return this.milkingService.findAll();
    }
    findOne(id) {
        return this.milkingService.findOne(+id);
    }
    create(milkingLog) {
        return this.milkingService.create(milkingLog);
    }
    remove(id) {
        return this.milkingService.remove(+id);
    }
    update(id, milkingLog) {
        return this.milkingService.update(+id, milkingLog);
    }
};
exports.MilkingController = MilkingController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('cowId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MilkingController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MilkingController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MilkingController.prototype, "create", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MilkingController.prototype, "remove", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], MilkingController.prototype, "update", null);
exports.MilkingController = MilkingController = __decorate([
    (0, common_1.Controller)('milking'),
    __metadata("design:paramtypes", [milking_service_1.MilkingService])
], MilkingController);
//# sourceMappingURL=milking.controller.js.map