import { IsNotEmpty, IsOptional, IsString, MinLength, MaxLength, IsMongoId } from 'class-validator';

export class UpdateSubCategoryDto {
  @IsOptional()
  @IsString({ message: 'name must be a string' })
  @IsNotEmpty({ message: 'name cannot be empty' })
  @MinLength(2, { message: 'name must be at least 2 characters long' })
  @MaxLength(100, { message: 'name must not exceed 100 characters' })
  readonly name?: string;

  @IsOptional()
  @IsString({ message: 'description must be a string' })
  @MaxLength(500, { message: 'description must not exceed 500 characters' })
  readonly description?: string;

  @IsOptional()
  @IsMongoId({ message: 'categoryId must be a valid MongoDB ID' })
  readonly categoryId?: string;
}