"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CowMapper = void 0;
const cow_model_1 = require("../../domain/cow.model");
const cow_entity_1 = require("./typeorm/cow.entity");
class CowMapper {
    static toDomain(entity) {
        return new cow_model_1.Cow(entity.id, entity.tagNumber, entity.breed, entity.age, entity.healthStatus, new Date(entity.entryDate));
    }
    static toPersistence(domain) {
        const entity = new cow_entity_1.CowEntity();
        entity.id = domain.id;
        entity.tagNumber = domain.tagNumber;
        entity.breed = domain.breed;
        entity.age = domain.age;
        entity.healthStatus = domain.healthStatus;
        entity.entryDate = domain.entryDate.toISOString();
        return entity;
    }
}
exports.CowMapper = CowMapper;
//# sourceMappingURL=cow.mapper.js.map