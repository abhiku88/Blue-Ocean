import { Controller, Get, Post, Body, Param, Delete, Patch, Query } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  async create(@Body() createCourseDto: CreateCourseDto) {
    try {
      return await this.courseService.create(createCourseDto);
    } catch (error: any) {
      return { error: error?.message || 'Error creating course' };
    }
  }

  @Get()
  async findAll(@Query() query: any) {
    try {
      return await this.courseService.findAll(query);
    } catch (error: any) {
      return { error: error?.message || 'Error fetching courses' };
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.courseService.findOne(id);
    } catch (error: any) {
      return { error: error?.message || 'Error fetching course' };
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
    try {
      return await this.courseService.update(id, updateCourseDto);
    } catch (error: any) {
      return { error: error?.message || 'Error updating course' };
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return await this.courseService.remove(id);
    } catch (error: any) {
      return { error: error?.message || 'Error deleting course' };
    }
  }
}