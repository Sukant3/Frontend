import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dataview } from './dataview/dataview'; 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Dataview],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Frontend');
}
