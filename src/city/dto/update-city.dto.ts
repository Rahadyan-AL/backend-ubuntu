import { PartialType } from '@nestjs/mapped-types';
import { CreateCityDto } from './create-city.dto';
import { IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateCityDto extends PartialType(CreateCityDto) {
    @IsOptional()
    @IsNumber()
    @Type(()=> Number)
    @Min(1)
    Id?: number;

    @IsOptional()
    @IsString()
    Name?: string;

    @IsOptional()
    @IsString()
    CountryCode?: string;

    @IsOptional()
    @IsString()
    District?: string;

    @IsOptional()
    @IsNumber()
    @Type(()=> Number)
    @Min(0)
    Population?: number;
}
