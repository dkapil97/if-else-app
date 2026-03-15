import { Component, signal } from '@angular/core';


@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('if-else-app');
  items = ['Angular', 'React', 'Vue', 'html', 'css'];
}
