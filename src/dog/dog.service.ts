import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'Vauv Vov';
  }

  public introduce(): string {
    return 'My name is Rex!';
  }

  public modifyDetail(): string {
    return 'Modified';
  }
}
