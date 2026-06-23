import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AdicionaContatoComponent } from './adiciona-contato/adiciona-contato';
import { ExibeContatosComponent } from './exibir-contato/exibir-contato';
import { CabecalhoComponent } from './cabecalho/cabecalho';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    AdicionaContatoComponent,
    ExibeContatosComponent,
    CabecalhoComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Agenda';
}