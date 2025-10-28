import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'string2array'
})
export class String2arrayPipe implements PipeTransform {

  transform(value: string): string[] {
    return value.split(';');
  }

}
