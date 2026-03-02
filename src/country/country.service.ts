import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { count } from 'console';
import { MESSAGES } from '@nestjs/core/constants';
import { ReadCountryDto } from './dto/read-country.dto';

@Injectable()
export class CountryService {
  
  //constructor is fuction that will be call
  //at first when we create instance of class
  constructor(
    private readonly prisma: PrismaService,
  ){}

  async create(createCountryDto: CreateCountryDto) {
    try{
      const {
        Code,
        Name,
        Continent,
        Region,
        SurfaceArea,
        Population,
        LifeExpectancy,
        GNPOld,
        GovernmentForm,
        HeadOfState,
        Capital,
        Code2,
        IndepYear,
        GNP,
        LocalName,
      } = createCountryDto;
      //insert into country table
      const newCountry = await this.prisma.country.create({
        data: {
          Code, 
          Name,
          Continent,
          Region,
          SurfaceArea,
          Population,
          LifeExpectancy,
          GNPOld,
          GovernmentForm,
          HeadOfState,
          Capital,
          Code2,
          IndepYear,
          GNP,
          LocalName,
        }
      })

      return {
        success: true,
        data: newCountry,
        message: 'Country has been created successfully'
      }

    } catch (error) {
      return new InternalServerErrorException(`Something went wrong: ${error}`);
      }
  }

  async findAll(queryData: ReadCountryDto) {
    try {
      const {page, quantity, search } = queryData;
      const take:number | undefined = quantity? Number(quantity) : undefined;
      const skip:number | undefined = page && take ? (page -1) * take : undefined;
      const countries = await this.prisma.country.findMany({
        skip,
        take,
        orderBy: { Name: 'asc'},
        where: {
          OR: [
            {Name: { contains: search?? ''}},
            {HeadOfState: { contains: search?? ''}},
            {Region: { contains: search?? ''}},
            {GovernmentForm: { contains: search?? ''}},
          ]
        }
      })
      return {
        success: true,
        data: countries,
        message: 'countries have been load successfully',
      }     
    }
    catch (error) {
      return new InternalServerErrorException(`Something went wrong: ${error}`);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} country`;
  }

  async update(code: string, updateCountryDto: UpdateCountryDto) {
    try {
      const findcountry = await this.prisma.country.findUnique({
        where: { Code: code }
      });
      if(!findcountry){
        return {
          success: false,
          MESSAGES: 'Country not found',
          data: null,
        }
      }
      const {
        Code, 
        Name,
        Continent,
        Region,
        SurfaceArea,
        Population,
        LifeExpectancy,
        GNPOld,
        GovernmentForm,
        HeadOfState,
        Capital,
        Code2,
        IndepYear,
        GNP,
        LocalName
      } = updateCountryDto;
      const updatecountry = await this.prisma.country.update({
        where: { Code: code },
        data: {
          Code: Code ?? findcountry.Code,
          Name: Name ?? findcountry.Name,
          Continent: Continent ?? findcountry.Continent,
          Region: Region ?? findcountry.Region,
          SurfaceArea: SurfaceArea ?? findcountry.SurfaceArea,
          Population: Population ?? findcountry.Population,
          LifeExpectancy: LifeExpectancy ?? findcountry.LifeExpectancy,
          GNPOld: GNPOld ?? findcountry.GNPOld,
          GovernmentForm: GovernmentForm ?? findcountry.GovernmentForm,
          HeadOfState: HeadOfState ?? findcountry.HeadOfState,
          Capital: Capital ?? findcountry.Capital,
          Code2: Code2 ?? findcountry.Code2,
          IndepYear: IndepYear ?? findcountry.IndepYear,
          GNP: GNP ?? findcountry.GNP,
          LocalName: LocalName ?? findcountry.LocalName,
        }
    });
      return {
        success: true,
        MESSAGES: 'Country has been updated successfully',
        data: updatecountry,
      }
    }catch (error) {
      
    }
  }

  async remove(id: string) {
    try {
      const findcountry = await this.prisma.country.findUnique({
        where: { Code: id }
      })
      if (!findcountry) {
        return {
          success: false,
          MESSAGES: 'Country not found',
          data: null,
        }
      }
      const deletecountry = await this.prisma.country.delete({
        where: { Code: id }
      })
      return {
        success: false,
        MESSAGES: 'Country has been deleted successfully',
        data: deletecountry,
      }
    }
    catch (error) {
      return new InternalServerErrorException(`Something went wrong: ${error}`);
    }
  }
}
