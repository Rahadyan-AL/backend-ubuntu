import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { City } from './entities/city.entity';
import { ReadCityDto } from './dto/query-city.dto';
import { countrylanguage_IsOfficial } from 'generated/prisma';


@Injectable()
export class CityService {
  constructor(
    private readonly prisma: PrismaService
  ) {}

  create(createCityDto: CreateCityDto) {
    return 'This action adds a new city';
  }

  async findAll(queryCityDto: ReadCityDto) {
    try {
          const {page, quantity, search } = queryCityDto;
          const take:number | undefined = quantity? Number(quantity) : undefined;
          const skip:number | undefined = page && take ? (page -1) * take : undefined;
          const allCities = await this.prisma.city.findMany({
            skip,
            take,
            orderBy: { Name: 'asc'},
            where: {
              OR: [
                {Name: { contains: search?? ''}},
                {CountryCode: { contains: search?? ''}},
                {District: { contains: search?? ''}},
              ]
            }, include: { country: true }
          })
          return {
            success: true,
            data: City,
            message: 'Cities have been load successfully',
          }     
        }
        catch (error) {
          return new InternalServerErrorException(`Something went wrong: ${error}`);
        }
      }

  findOne(id: number) {
    return `This action returns a #${id} city`;
  }

  update(id: number, updateCityDto: UpdateCityDto) {
    return `This action updates a #${id} city`;
  }

  remove(id: number) {
    return `This action removes a #${id} city`;
  }
}
