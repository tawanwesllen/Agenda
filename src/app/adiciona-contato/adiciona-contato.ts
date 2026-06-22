import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Contato, TipoContato } from '../models/contato.model';

@Component({
  selector: 'app-adiciona-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './adiciona-contato.html',
  styleUrls: ['./adiciona-contato.css']
})
export class AdicionaContatoComponent {
  contatos: Contato[] = [];
  tiposDeContato: TipoContato[] = ['Amigo', 'Família', 'Trabalho', 'Outro'];

  contatoForm = new FormGroup({
    nome: new FormControl('', Validators.required),
    telefone: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    aniversario: new FormControl('', Validators.required),
    tipo: new FormControl('Outro' as TipoContato, Validators.required)
  });

  adicionarContato() {
    if (this.contatoForm.valid) {
      const formValues = this.contatoForm.value;
      
      const novoContato = new Contato(
        formValues.nome!,
        formValues.telefone!,
        formValues.email!,
        formValues.aniversario!,
        formValues.tipo as TipoContato
      );

      this.contatos.push(novoContato);
      
      this.contatoForm.reset({
        nome: '',
        telefone: '',
        email: '',
        aniversario: '',
        tipo: 'Outro' as TipoContato
      });
    } else {
      alert("Por favor, preencha todos os campos corretamente.");
    }
  }
}