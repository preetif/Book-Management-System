import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from './componenets/nav-bar/nav-bar';
import { Footer } from './componenets/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NavBar,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('book_Managment_System');
}
