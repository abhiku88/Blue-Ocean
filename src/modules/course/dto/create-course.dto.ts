import { IsNotEmpty, IsArray, IsString, IsOptional, IsMongoId, IsNumber, MinLength, MaxLength, Min } from 'class-validator';

export class CreateCourseDto {
  @IsString({ message: 'Course title must be a string' })
  @IsNotEmpty({ message: 'Course title is required' })
  @MinLength(2, { message: 'Course title must be at least 2 characters long' })
  @MaxLength(200, { message: 'Course title must not exceed 200 characters' })
  title: string;

  @IsString({ message: 'Course description must be a string' })
  @IsNotEmpty({ message: 'Course description is required' })
  @MinLength(10, { message: 'Course description must be at least 10 characters long' })
  @MaxLength(2000, { message: 'Course description must not exceed 2000 characters' })
  description: string;

  @IsNumber({}, { message: 'Duration must be a number' })
  @IsNotEmpty({ message: 'Course duration is required' })
  @Min(1, { message: 'Course duration must be at least 1 hour' })
  duration: number;

  @IsArray({ message: 'Categories must be an array' })
  @IsMongoId({ each: true, message: 'Each category must be a valid MongoDB ID' })
  @IsNotEmpty({ message: 'At least one category is required' })
  categories: string[];

  @IsArray({ message: 'SubCategories must be an array' })
  @IsMongoId({ each: true, message: 'Each subcategory must be a valid MongoDB ID' })
  @IsNotEmpty({ message: 'At least one subcategory is required' })
  subcategories: string[];

  @IsOptional()
  @IsString({ message: 'Image URL must be a string' })
  imageUrl?: string;
}