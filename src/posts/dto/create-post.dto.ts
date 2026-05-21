import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreatePostDto {
    @IsNotEmpty({ message: 'title is required' })
      @IsString({ message: 'Name must be a string' })
      title: string;
    
    @IsNotEmpty({ message: 'content is required' })
      @IsString({ message: 'Name must be a string' })
      content: string;
    
    @IsOptional({message:'kljfdksj'})
    @IsBoolean({message: 'kjlkfjdsl'})
    published?:boolean;
    
    @IsNotEmpty({message:'author id is required'})
    @IsNumber({}, {message: 'author id'})
    authorId: number;
}
