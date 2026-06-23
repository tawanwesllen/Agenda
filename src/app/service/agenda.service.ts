import { Contato } from '../models/contato.model';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class AgendaService {
  private contatos: Contato[] = [];

  existe(c: Contato): boolean {
    return this.contatos.find(contato => contato.email === c.email) !== undefined;
  }

  adicionar(c: Contato): boolean {
    if (!this.existe(c)) {
      this.contatos.push(c);
      return true;
    }
    return false;
  }

  remover(c: Contato): boolean {
    const indice = this.contatos.findIndex(contato => contato.email === c.email);

    if (indice !== -1) {
      this.contatos.splice(indice, 1);
      return true;
    }

    return false;
  }

  obterTodos(): Contato[] {
    return this.contatos;
  }
}