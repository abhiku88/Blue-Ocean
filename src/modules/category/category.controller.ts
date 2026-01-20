import { Controller, Get, Post, Body, Param, Delete, Query, Put } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('categories')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    try {
      return await this.categoryService.create(createCategoryDto);
    } catch (error: any) {
      return { error: error?.message || 'Error creating category' };
    }
  }

  @Get()
  async findAll(@Query() query: any) {
    try {
      return await this.categoryService.findAll(query);
    } catch (error: any) {
      return { error: error?.message || 'Error fetching categories' };
    }
  }

  @Get('aggregation/with-subcategories')
  async getCategoriesWithSubCategories() {
    try {
      return await this.categoryService.getCategoriesWithSubCategoryCount();
    } catch (error: any) {
      return { error: error?.message || 'Error fetching aggregation' };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.categoryService.findOne(id);
    } catch (error: any) {
      return { error: error?.message || 'Error fetching category' };
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    try {
      return await this.categoryService.update(id, updateCategoryDto);
    } catch (error: any) {
      return { error: error?.message || 'Error updating category' };
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.categoryService.remove(id);
  }
}