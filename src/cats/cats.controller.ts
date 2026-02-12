import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
} from '@nestjs/common';
import { CatsService } from './cats.service';
import { Cat } from './cat.schema';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat-dto';

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  /**
   * Find all cats
   * @returns Cat[]
   */
  @Get()
  async findAll(): Promise<Cat[]> {
    return this.catsService.findAll();
  }

  /**
   * Find cat by id
   * @param id
   * @returns Cat
   */
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Cat> {
    const cat = await this.catsService.findOne(id);
    if (!cat) {
      throw new NotFoundException('Cat not found');
    }
    return cat;
  }

  /**
   * Create cat
   * @param createCatDto
   * @returns Cat
   */
  @Post()
  async create(@Body() createCatDto: CreateCatDto): Promise<Cat> {
    return this.catsService.create(createCatDto);
  }

  /**
   * Update cat by id
   * @param id
   * @param updateCatDto
   * @returns Cat
   */
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCatDto: UpdateCatDto,
  ): Promise<Cat> {
    return this.catsService.update(id, updateCatDto);
  }

  /**
   * Delete cat by id
   * @param id
   * @returns Boolean
   */
  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ success: boolean }> {
    await this.catsService.remove(id);
    return { success: true };
  }
}
