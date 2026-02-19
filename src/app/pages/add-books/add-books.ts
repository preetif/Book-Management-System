import { Component } from '@angular/core';
import { BookService } from '../../services/book-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-books',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './add-books.html',
  styleUrls: ['./add-books.css'],

})
export class AddBooks {

  constructor(private service: BookService, private router: Router) { }

  book = {
    title: '',
    author: '',
    isbn: '',
    publisher: '',
    category: '',
    availableQuantity: 0
  };

  addBook() {
    this.service.addBook(this.book).subscribe(() => {
      this.router.navigate(['/books']);
    });
  }

}
