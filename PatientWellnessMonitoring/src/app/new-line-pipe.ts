import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'newLine'
})
export class NewLinePipe implements PipeTransform {

  transform(value: string | undefined): string {
    
    if (!value) {
      return '';
    }
    
    return value.replace(/,/g, '\n');
  }
}
