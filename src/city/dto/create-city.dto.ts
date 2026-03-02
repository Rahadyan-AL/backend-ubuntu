import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateCityDto {

    @IsNotEmpty()
    @IsNumber()
    @Type(()=> Number)
    @Min(1)
    Id: number;

    @IsNotEmpty()
    @IsString()
    Name: string;

    @IsNotEmpty()
    @IsString()
    CountryCode: string;

    @IsNotEmpty()
    @IsString()
    District: string;

    @IsNotEmpty()
    @IsNumber()
    @Type(()=> Number)
    @Min(0)
    Population: number;
}
