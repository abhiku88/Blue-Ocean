import { IsArray, IsBoolean, IsOptional, IsString, MinLength, MaxLength, IsNumber, Min, IsMongoId, ArrayMinSize } from 'class-validator';

export class UpdateCourseDto {
  @IsOptional()
  @IsString({ message: 'title must be a string' })
  @MinLength(3, { message: 'title must be at least 3 characters long' })
  @MaxLength(200, { message: 'title must not exceed 200 characters' })
  title?: string;

  @IsOptional()
  @IsString({ message: 'description must be a string' })
  @MaxLength(1000, { message: 'description must not exceed 1000 characters' })
  description?: string;

  @IsOptional()
  @IsNumber({}, { message: 'duration must be a number' })
  @Min(1, { message: 'duration must be at least 1' })
  duration?: number;

  @IsOptional()
  @IsArray({ message: 'categories must be an array' })
  @ArrayMinSize(1, { message: 'at least one category is required' })
  @IsMongoId({ each: true, message: 'each category must be a valid MongoDB ID' })
  categories?: string[];

  @IsOptional()
  @IsArray({ message: 'subcategories must be an array' })
  @ArrayMinSize(1, { message: 'at least one subcategory is required' })
  @IsMongoId({ each: true, message: 'each subcategory must be a valid MongoDB ID' })
  subcategories?: string[];

  @IsOptional()
  @IsString({ message: 'imageUrl must be a string' })
  imageUrl?: string;

  @IsOptional()
  @IsBoolean({ message: 'isDeleted must be a boolean' })
  isDeleted?: boolean;
}