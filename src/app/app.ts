import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AdicionaContatoComponent } from './adiciona-contato/adiciona-contato';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AdicionaContatoComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Agenda';
}