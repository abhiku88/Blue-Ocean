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
exports.CourseService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const course_schema_1 = require("./schemas/course.schema");
const category_schema_1 = require("../category/schemas/category.schema");
const subcategory_schema_1 = require("../subcategory/schemas/subcategory.schema");
let CourseService = class CourseService {
    constructor(courseModel, categoryModel, subCategoryModel) {
        this.courseModel = courseModel;
        this.categoryModel = categoryModel;
        this.subCategoryModel = subCategoryModel;
    }
    async create(createCourseDto) {
        // Start a MongoDB session for transaction support
        const session = await this.courseModel.startSession();
        session.startTransaction();
        try {
            // Validate that all categories exist
            const categories = await this.categoryModel
                .find({
                _id: { $in: createCourseDto.categories },
            })
                .session(session);
            if (categories.length !== createCourseDto.categories.length) {
                await session.abortTransaction();
                throw new common_1.BadRequestException('One or more categories do not exist');
            }
            // Validate that all subcategories exist
            const subCategories = await this.subCategoryModel
                .find({
                _id: { $in: createCourseDto.subcategories },
            })
                .session(session);
            if (subCategories.length !== createCourseDto.subcategories.length) {
                await session.abortTransaction();
                throw new common_1.BadRequestException('One or more subcategories do not exist');
            }
            // Validate that all selected subcategories belong to the selected categories
            const categoryIds = new Set(createCourseDto.categories);
            const invalidSubCategories = subCategories.filter((subCat) => !categoryIds.has(subCat.category.toString()));
            if (invalidSubCategories.length > 0) {
                await session.abortTransaction();
                throw new common_1.BadRequestException('All selected subcategories must belong to the selected categories');
            }
            // Create the course within the transaction
            const createdCourse = new this.courseModel({
                title: createCourseDto.title,
                description: createCourseDto.description,
                duration: createCourseDto.duration,
                categories: createCourseDto.categories,
                subcategories: createCourseDto.subcategories,
                imageUrl: createCourseDto.imageUrl,
            });
            const savedCourse = await createdCourse.save({ session });
            // Commit the transaction
            await session.commitTransaction();
            return savedCourse;
        }
        catch (error) {
            await session.abortTransaction();
            throw error;
        }
        finally {
            await session.endSession();
        }
    }
    async findAll(query) {
        const { page = 1, pageSize = 10 } = query || {};
        return this.courseModel
            .find({ isDeleted: false })
            .skip((page - 1) * pageSize)
            .limit(pageSize)
            .sort({ createdAt: -1 })
            .exec();
    }
    async findOne(id) {
        const course = await this.courseModel.findOne({ _id: id, isDeleted: false });
        if (!course) {
            throw new common_1.NotFoundException(`Course with ID ${id} not found`);
        }
        return course;
    }
    async update(id, updateCourseDto) {
        const course = await this.findOne(id);
        Object.assign(course, updateCourseDto);
        return course.save();
    }
    async remove(id) {
        const course = await this.findOne(id);
        course.isDeleted = true;
        return course.save();
    }
    async aggregateCategoriesWithSubCategoryCount() {
        return this.courseModel.aggregate([
            {
                $group: {
                    _id: '$category',
                    subCategoryCount: { $sum: { $size: '$subCategories' } },
                },
            },
        ]);
    }
};
CourseService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(course_schema_1.Course.name)),
    __param(1, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __param(2, (0, mongoose_1.InjectModel)(subcategory_schema_1.SubCategory.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model])
], CourseService);
exports.CourseService = CourseService;
