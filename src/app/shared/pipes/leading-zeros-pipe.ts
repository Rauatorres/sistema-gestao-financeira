import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'leadingZeros',
})
export class LeadingZerosPipe implements PipeTransform {
  transform(numberString: number): string {
    if (numberString < 10) {
      return '0' + numberString;
    } else {
      return numberString.toString();
    }
  }
}
