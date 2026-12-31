import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'romanNumeral',
})
export class RomanNumeralPipe implements PipeTransform {
  transform(value: number | null): string  {
 const numerals: string[] = [
      'I', 'II', 'III', 'IV', 'V', 'VI',
      'VII', 'VIII', 'IX', 'X', 'XI', 'XII'
    ];
   if (value === null) return '';

    return numerals[value - 1] ?? value.toString();
  }
}
