import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'conversion'
})
export class ConversionPipe implements PipeTransform {

  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }
  transform(value: number, targetUnits:string): any {
    if(!value){
      return '';
    }
    switch(targetUnits){
      case 'km':
        return value * 1.609344;
      case 'm':
        return value * 1.609344 * 100;
      case 'cm':
        return value
    }

    // switch(targetUnits){
    //   case 'km':
    //     return value *  1.609344;
    //   case 'm': 
    //     return value *  1.609344 * 100;
    //   case 'cm': 
    //     return value *  1.609344 * 100* 1000;
    //     default :
    //     throw new Error('Target unit not supported');
    // }
    
  // }
  // transform(value: number, targetUnit: string): any {
  //   return null;

  //   if(value) return '';
  // }

  // switch (targetUnit) {
  //   case 'km':
      
  //     break;
  
  //   default:
  //     break;
  // }

}
}
