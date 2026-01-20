import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from './schemas/course.schema';
import { Category } from '../category/schemas/category.schema';
import { SubCategory } from '../subcategory/schemas/subcategory.schema';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<Course>,
    @InjectModel(Category.name) private categoryModel: Model<Category>,
    @InjectModel(SubCategory.name) private subCategoryModel: Model<SubCategory>,
  ) {}

  async create(createCourseDto: CreateCourseDto): Promise<CourseDocument> {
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
        throw new BadRequestException('One or more categories do not exist');
      }

      // Validate that all subcategories exist
      const subCategories = await this.subCategoryModel
        .find({
          _id: { $in: createCourseDto.subcategories },
        })
        .session(session);

      if (subCategories.length !== createCourseDto.subcategories.length) {
        await session.abortTransaction();
        throw new BadRequestException('One or more subcategories do not exist');
      }

      // Validate that all selected subcategories belong to the selected categories
      const categoryIds = new Set(createCourseDto.categories);
      const invalidSubCategories = subCategories.filter(
        (subCat) => !categoryIds.has(subCat.category.toString()),
      );

      if (invalidSubCategories.length > 0) {
        await session.abortTransaction();
        throw new BadRequestException(
          'All selected subcategories must belong to the selected categories',
        );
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
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      await session.endSession();
    }
  }

  async findAll(query?: any): Promise<CourseDocument[]> {
    const { page = 1, pageSize = 10 } = query || {};
    return this.courseModel
      .find({ isDeleted: false })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<CourseDocument> {
    const course = await this.courseModel.findOne({ _id: id, isDeleted: false });
    if (!course) {
      throw new NotFoundException(`Course with ID ${id} not found`);
    }
    return course;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto): Promise<CourseDocument> {
    const course = await this.findOne(id);
    Object.assign(course, updateCourseDto);
    return course.save();
  }

  async remove(id: string): Promise<CourseDocument> {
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
}