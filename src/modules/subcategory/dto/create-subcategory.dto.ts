import { IsNotEmpty, IsString, IsMongoId, IsOptional, MinLength, MaxLength } from 'class-validator';

export class CreateSubCategoryDto {
  @IsString({ message: 'SubCategory name must be a string' })
  @IsNotEmpty({ message: 'SubCategory name is required' })
  @MinLength(2, { message: 'SubCategory name must be at least 2 characters long' })
  @MaxLength(100, { message: 'SubCategory name must not exceed 100 characters' })
  name: string;

  @IsMongoId({ message: 'Category ID must be a valid MongoDB ID' })
  @IsNotEmpty({ message: 'Category ID is required' })
  categoryId: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  @MaxLength(500, { message: 'Description must not exceed 500 characters' })
  description?: string;
}