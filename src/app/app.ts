import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Chatbot } from './components/chatbot/chatbot';

@Component({
    selector: 'app-root',  
  standalone: true,
  imports: [RouterOutlet, RouterLink, Chatbot],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ngo-platform');
}
