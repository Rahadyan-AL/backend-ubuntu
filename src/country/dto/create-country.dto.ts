import { Type } from "class-transformer";
import { IsEnum, isNotEmpty, IsNotEmpty, IsNumber, isNumber, isString, IsString, Min } from "class-validator";
import { city, country_Continent, countrylanguage } from "generated/prisma";

export class CreateCountryDto {
    // DTO(data transfer object)
    // List data request pada saat create/add/nambah country

    @IsNotEmpty()
    @IsString()
    Code: string;

    @IsNotEmpty()
    @IsString()
    Name: string;

    @IsEnum(country_Continent)
    Continent: country_Continent;

    @IsNotEmpty()
    @IsString()
    Region: string;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    SurfaceArea: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    IndepYear: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    Population: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    LifeExpectancy: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    GNP: number;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    GNPOld: number;

    @IsNotEmpty()
    @IsString()
    LocalName: string;

    @IsNotEmpty()
    @IsString()
    GovernmentForm: string;

    @IsNotEmpty()
    @IsString()
    HeadOfState: string;

    @IsNotEmpty()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    Capital: number;

    @IsNotEmpty()
    @IsString()
    Code2: string;
}
