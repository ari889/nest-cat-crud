import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateCatDto {
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @IsNumber({}, { message: 'Age must be a number' })
  @Min(0)
  age: number;

  @IsString()
  @IsNotEmpty({ message: 'Breed is required' })
  breed: string;
}
