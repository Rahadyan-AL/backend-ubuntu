import { Type } from "class-transformer";
import { IsOptional, Min } from "class-validator";

export class ReadCityDto {
    @IsOptional() // determind number of page that will be displayed
    @Type(()=> Number)
    @Min(1)
    page?: number;
    
    @IsOptional() // determind number of data displayed per page
    @Type(()=> Number)
    @Min(1)
    quantity?: number;
    
    @IsOptional() //keyword for search
    search?: string;
}