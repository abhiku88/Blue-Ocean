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
exports.UpdateCourseDto = void 0;
const class_validator_1 = require("class-validator");
class UpdateCourseDto {
}
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'title must be a string' }),
    (0, class_validator_1.MinLength)(3, { message: 'title must be at least 3 characters long' }),
    (0, class_validator_1.MaxLength)(200, { message: 'title must not exceed 200 characters' }),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'description must be a string' }),
    (0, class_validator_1.MaxLength)(1000, { message: 'description must not exceed 1000 characters' }),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)({}, { message: 'duration must be a number' }),
    (0, class_validator_1.Min)(1, { message: 'duration must be at least 1' }),
    __metadata("design:type", Number)
], UpdateCourseDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'categories must be an array' }),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'at least one category is required' }),
    (0, class_validator_1.IsMongoId)({ each: true, message: 'each category must be a valid MongoDB ID' }),
    __metadata("design:type", Array)
], UpdateCourseDto.prototype, "categories", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)({ message: 'subcategories must be an array' }),
    (0, class_validator_1.ArrayMinSize)(1, { message: 'at least one subcategory is required' }),
    (0, class_validator_1.IsMongoId)({ each: true, message: 'each subcategory must be a valid MongoDB ID' }),
    __metadata("design:type", Array)
], UpdateCourseDto.prototype, "subcategories", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'imageUrl must be a string' }),
    __metadata("design:type", String)
], UpdateCourseDto.prototype, "imageUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)({ message: 'isDeleted must be a boolean' }),
    __metadata("design:type", Boolean)
], UpdateCourseDto.prototype, "isDeleted", void 0);
exports.UpdateCourseDto = UpdateCourseDto;
