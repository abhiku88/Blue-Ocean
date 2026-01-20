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
exports.CreateCourseDto = void 0;
const class_validator_1 = require("class-validator");
class CreateCourseDto {
}
__decorate([
    (0, class_validator_1.IsString)({ message: 'Course title must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Course title is required' }),
    (0, class_validator_1.MinLength)(2, { message: 'Course title must be at least 2 characters long' }),
    (0, class_validator_1.MaxLength)(200, { message: 'Course title must not exceed 200 characters' }),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "title", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Course description must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Course description is required' }),
    (0, class_validator_1.MinLength)(10, { message: 'Course description must be at least 10 characters long' }),
    (0, class_validator_1.MaxLength)(2000, { message: 'Course description must not exceed 2000 characters' }),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNumber)({}, { message: 'Duration must be a number' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Course duration is required' }),
    (0, class_validator_1.Min)(1, { message: 'Course duration must be at least 1 hour' }),
    __metadata("design:type", Number)
], CreateCourseDto.prototype, "duration", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Categories must be an array' }),
    (0, class_validator_1.IsMongoId)({ each: true, message: 'Each category must be a valid MongoDB ID' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'At least one category is required' }),
    __metadata("design:type", Array)
], CreateCourseDto.prototype, "categories", void 0);
__decorate([
    (0, class_validator_1.IsArray)({ message: 'SubCategories must be an array' }),
    (0, class_validator_1.IsMongoId)({ each: true, message: 'Each subcategory must be a valid MongoDB ID' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'At least one subcategory is required' }),
    __metadata("design:type", Array)
], CreateCourseDto.prototype, "subcategories", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)({ message: 'Image URL must be a string' }),
    __metadata("design:type", String)
], CreateCourseDto.prototype, "imageUrl", void 0);
exports.CreateCourseDto = CreateCourseDto;
