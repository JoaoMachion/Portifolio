import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: false,
  name: 'statusClass'
})
export class StatusClassPipe implements PipeTransform {
  transform(status: string): string {
    if (!status) return '';
    // Converte o status para o formato usado na classe CSS
    // Ex: "Em atendimento" -> "Em-atendimento"
    return status.replace(/\s+/g, '-');
  }
}
