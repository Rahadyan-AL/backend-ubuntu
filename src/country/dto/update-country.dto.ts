import { Type } from "class-transformer";
import { IsEnum, IsNotEmpty, IsOptional, IsNumber, isNumber, isString, IsString, Min } from "class-validator";
import { city, country_Continent, countrylanguage } from "generated/prisma";

export class UpdateCountryDto {
    // DTO(data transfer object)
    // List data request pada saat create/add/nambah country

    @IsOptional()
    @IsString()
    Code?: string;

    @IsOptional()
    @IsString()
    Name?: string;

    @IsEnum(country_Continent)
    Continent?: country_Continent;

    @IsOptional()
    @IsString()
    Region?: string;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    SurfaceArea?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    IndepYear?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    Population?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    LifeExpectancy?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    GNP?: number;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    GNPOld?: number;

    @IsOptional()
    @IsString()
    LocalName?: string;

    @IsOptional()
    @IsString()
    GovernmentForm?: string;

    @IsOptional()
    @IsString()
    HeadOfState?: string;

    @IsOptional()
    @IsNumber()
    @Type(() => Number) // convert string to number
    @Min(0)
    Capital?: number;

    @IsOptional()
    @IsString()
    Code2?: string;
}
