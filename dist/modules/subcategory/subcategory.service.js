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
exports.SubCategoryService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const subcategory_schema_1 = require("./schemas/subcategory.schema");
const category_schema_1 = require("../category/schemas/category.schema");
let SubCategoryService = class SubCategoryService {
    constructor(subCategoryModel, categoryModel) {
        this.subCategoryModel = subCategoryModel;
        this.categoryModel = categoryModel;
    }
    async create(createSubCategoryDto) {
        // Validate that the category exists
        const category = await this.categoryModel.findById(createSubCategoryDto.categoryId);
        if (!category) {
            throw new common_1.BadRequestException(`Category with ID ${createSubCategoryDto.categoryId} does not exist`);
        }
        const createdSubCategory = new this.subCategoryModel({
            name: createSubCategoryDto.name,
            category: createSubCategoryDto.categoryId,
            description: createSubCategoryDto.description,
        });
        return createdSubCategory.save();
    }
    async findAll(query) {
        const { page = 1, limit = 10 } = query || {};
        return this.subCategoryModel
            .find({ isDeleted: false })
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 })
            .exec();
    }
    async findOne(id) {
        const subCategory = await this.subCategoryModel.findOne({ _id: id, isDeleted: false });
        if (!subCategory) {
            throw new common_1.NotFoundException(`SubCategory with ID ${id} not found`);
        }
        return subCategory;
    }
    async update(id, updateSubCategoryDto) {
        const subCategory = await this.findOne(id);
        Object.assign(subCategory, updateSubCategoryDto);
        return subCategory.save();
    }
    async remove(id) {
        const subCategory = await this.findOne(id);
        subCategory.isDeleted = true;
        return subCategory.save();
    }
    async countSubCategories() {
        return this.subCategoryModel.aggregate([
            {
                $group: {
                    _id: '$categoryId',
                    count: { $sum: 1 },
                },
            },
        ]);
    }
};
SubCategoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(subcategory_schema_1.SubCategory.name)),
    __param(1, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], SubCategoryService);
exports.SubCategoryService = SubCategoryService;
