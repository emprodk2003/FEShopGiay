import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyFormat',
  standalone: true,
})
export class CurrencyFormatPipe implements PipeTransform {

  transform(value: number, currencyCode: string = 'VND', showSymbol: boolean = true): string {
    if (isNaN(value)) return '';

    return value.toLocaleString('vi-VN', {
      style: 'currency',
      currency: currencyCode,
      currencyDisplay: showSymbol ? 'symbol' : 'code'
    });
  }
}
