import { Controller, Get, Post, Body, Param, Delete, Query, Put } from '@nestjs/common';
import { SubCategoryService } from './subcategory.service';
import { CreateSubCategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubCategoryDto } from './dto/update-subcategory.dto';

@Controller('subcategories')
export class SubCategoryController {
  constructor(private readonly subCategoryService: SubCategoryService) {}

  @Post()
  async create(@Body() createSubCategoryDto: CreateSubCategoryDto) {
    try {
      return await this.subCategoryService.create(createSubCategoryDto);
    } catch (error: any) {
      return { error: error?.message || 'Error creating subcategory' };
    }
  }

  @Get()
  async findAll(@Query() query: any) {
    try {
      return await this.subCategoryService.findAll(query);
    } catch (error: any) {
      return { error: error?.message || 'Error fetching subcategories' };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.subCategoryService.findOne(id);
    } catch (error: any) {
      return { error: error?.message || 'Error fetching subcategory' };
    }
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateSubCategoryDto: UpdateSubCategoryDto) {
    try {
      return await this.subCategoryService.update(id, updateSubCategoryDto);
    } catch (error: any) {
      return { error: error?.message || 'Error updating subcategory' };
    }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.subCategoryService.remove(id);
  }
}