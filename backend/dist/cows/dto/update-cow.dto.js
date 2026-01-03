"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCowDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_cow_dto_1 = require("./create-cow.dto");
class UpdateCowDto extends (0, mapped_types_1.PartialType)(create_cow_dto_1.CreateCowDto) {
}
exports.UpdateCowDto = UpdateCowDto;
//# sourceMappingURL=update-cow.dto.js.map