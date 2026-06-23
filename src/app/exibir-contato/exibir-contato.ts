import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgendaService } from '../service/agenda.service';
import { Contato } from '../models/contato.model';

@Component({
  selector: 'app-exibir-contato',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './exibir-contato.html'
})
export class ExibeContatosComponent {

  constructor(private agendaService: AgendaService) {}

  get contatos(): Contato[] {
    return this.agendaService.obterTodos();
  }

  remover(contato: Contato): void {
    this.agendaService.remover(contato);
  }
}