import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-adiciona-contato',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './adiciona-contato.html'
})
export class AdicionaContatoComponent {

  contatoForm: FormGroup;

  tiposDeContato: string[] = [
    'Família',
    'Trabalho',
    'Amigo',
    'Outro'
  ];

  contatos: any[] = [];

  constructor(private fb: FormBuilder) {
    this.contatoForm = this.fb.group({
      nome: ['', Validators.required],
      telefone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      aniversario: [''],
      tipo: ['', Validators.required]
    });
  }

  adicionarContato(): void {
    if (this.contatoForm.valid) {
      this.contatos.push(this.contatoForm.value);
      this.contatoForm.reset();
    }
  }
}