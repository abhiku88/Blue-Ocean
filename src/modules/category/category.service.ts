import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(@InjectModel(Category.name) private categoryModel: Model<Category>) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<CategoryDocument> {
    const createdCategory = new this.categoryModel(createCategoryDto);
    return createdCategory.save();
  }

  async findAll(query: any): Promise<CategoryDocument[]> {
    const { page = 1, limit = 10, sort = 'asc', search } = query;
    const filter = search ? { name: { $regex: search, $options: 'i' } } : {};
    const categories = await this.categoryModel
      .find(filter)
      .sort({ name: sort === 'asc' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .exec();
    return categories;
  }

  async findOne(id: string): Promise<CategoryDocument> {
    const category = await this.categoryModel.findById(id).exec();
    if (!category || category.isDeleted) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
    return category;
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto): Promise<CategoryDocument> {
    const category = await this.findOne(id);
    Object.assign(category, updateCategoryDto);
    return category.save();
  }

  async remove(id: string): Promise<CategoryDocument> {
    const category = await this.findOne(id);
    category.isDeleted = true;
    return category.save();
  }

  async countSubCategories(): Promise<any[]> {
    return this.categoryModel.aggregate([
      {
        $lookup: {
          from: 'subcategories',
          localField: '_id',
          foreignField: 'category',
          as: 'subcategories',
        },
      },
      {
        $project: {
          name: 1,
          subCategoryCount: { $size: '$subcategories' },
        },
      },
    ]);
  }

  async getCategoriesWithSubCategoryCount(): Promise<any[]> {
    return this.countSubCategories();
  }
}