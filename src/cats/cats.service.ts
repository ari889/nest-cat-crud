import { UpdateCatDto } from './dto/update-cat-dto';
import { CreateCatDto } from './dto/create-cat.dto';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Cat, CatDocument } from './cat.schema';

@Injectable()
export class CatsService {
  constructor(@InjectModel(Cat.name) private catModel: Model<CatDocument>) {}

  /**
   * Find all cats
   * @returns Cat[]
   */
  async findAll(): Promise<Cat[]> {
    return this.catModel.find().exec();
  }

  /**
   * Find cat
   * @param id
   * @returns Cat
   */
  async findOne(id: string): Promise<Cat | null> {
    return this.catModel.findById(id).exec();
  }

  /**
   * Create Cat
   * @param CreateCatDto
   * @returns Cat
   */
  async create(CreateCatDto: CreateCatDto): Promise<Cat> {
    const newCat = new this.catModel(CreateCatDto);
    return newCat.save();
  }

  /**
   * Update cat by id
   * @param id
   * @param updateCatDto
   * @returns Cat
   */
  async update(id: string, updateCatDto: UpdateCatDto): Promise<Cat> {
    const updateCat = await this.catModel
      .findByIdAndUpdate(id, updateCatDto, { new: true })
      .exec();

    if (!updateCat) {
      throw new NotFoundException('Cat not found');
    }
    return updateCat;
  }

  /**
   * Remove cat by id
   * @param id
   * @returns Boolean
   */
  async remove(id: string): Promise<Cat> {
    const deleteCat = await this.catModel.findByIdAndDelete(id).exec();

    if (!deleteCat) {
      throw new NotFoundException('Cat not found');
    }

    return deleteCat;
  }
}
