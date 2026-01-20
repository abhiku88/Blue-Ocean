import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SubCategory, SubCategoryDocument } from './schemas/subcategory.schema';
import { Category } from '../category/schemas/category.schema';
import { CreateSubCategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubCategoryDto } from './dto/update-subcategory.dto';

@Injectable()
export class SubCategoryService {
  constructor(
    @InjectModel(SubCategory.name) private subCategoryModel: Model<SubCategory>,
    @InjectModel(Category.name) private categoryModel: Model<Category>,
  ) {}

  async create(createSubCategoryDto: CreateSubCategoryDto): Promise<SubCategoryDocument> {
    // Validate that the category exists
    const category = await this.categoryModel.findById(createSubCategoryDto.categoryId);
    if (!category) {
      throw new BadRequestException(`Category with ID ${createSubCategoryDto.categoryId} does not exist`);
    }

    const createdSubCategory = new this.subCategoryModel({
      name: createSubCategoryDto.name,
      category: createSubCategoryDto.categoryId,
      description: createSubCategoryDto.description,
    });
    return createdSubCategory.save();
  }

  async findAll(query?: any): Promise<SubCategoryDocument[]> {
    const { page = 1, limit = 10 } = query || {};
    return this.subCategoryModel
      .find({ isDeleted: false })
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 })
      .exec();
  }

  async findOne(id: string): Promise<SubCategoryDocument> {
    const subCategory = await this.subCategoryModel.findOne({ _id: id, isDeleted: false });
    if (!subCategory) {
      throw new NotFoundException(`SubCategory with ID ${id} not found`);
    }
    return subCategory;
  }

  async update(id: string, updateSubCategoryDto: UpdateSubCategoryDto): Promise<SubCategoryDocument> {
    const subCategory = await this.findOne(id);
    Object.assign(subCategory, updateSubCategoryDto);
    return subCategory.save();
  }

  async remove(id: string): Promise<SubCategoryDocument> {
    const subCategory = await this.findOne(id);
    subCategory.isDeleted = true;
    return subCategory.save();
  }

  async countSubCategories(): Promise<any> {
    return this.subCategoryModel.aggregate([
      {
        $group: {
          _id: '$categoryId',
          count: { $sum: 1 },
        },
      },
    ]);
  }
}