import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'extractTimeFromDateString',
})
export class ExtractTimeFromDateStringPipe implements PipeTransform {
  transform(value: string): string {
    const date = new Date(value);
    const hour = date.getHours();
    const minutes = date.getMinutes();
    console.log(value);
    return `${hour}:${minutes}`;
  }
}
