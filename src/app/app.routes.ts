import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Books } from './pages/books/books';
import { AddBooks } from './pages/add-books/add-books';

export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: 'about', component: About},
    {path: 'books', component: Books},
     {path: 'add-books', component: AddBooks},
];
