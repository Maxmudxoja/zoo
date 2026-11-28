import { Controller, Get, Param, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request } from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

  @Get('greet/:id')
  public introduce(
    @Req() request: Request,
    @Param() params: any,
    @Query() query: any,
  ): string {
    console.log('Params: ', params);
    console.log('Query: ', query);
    //console.log('request.params: ', request.params);
    //console.log('Query: ', request.query);
    return this.dogService.introduce();
  }
}
