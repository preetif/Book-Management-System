import { Component, signal } from '@angular/core';
import { BookService } from '../../services/book-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-books',
  imports: [],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books {

  books=signal<any>([]);

  constructor(private service: BookService, private router: Router) {}
   
  ngOnInit(): void {
    this.getBooks();
  }

  getBooks() {
    this.service.getBooks().subscribe(data => {
      console.log(data);  
      this.books.set(data);
    });
  }

}
