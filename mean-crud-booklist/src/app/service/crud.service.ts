import { Injectable } from '@angular/core';
import { Book } from './Book';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class CrudService {

  // Node/Express API
  REST_API: string = 'http://localhost:8000/api';

  // HTTP header
  httpHeaders = new HttpHeaders().set(
    'Content-Type',
    'application/json'
  );

  constructor(private httpClient: HttpClient) { }

  // Get all books
  GetBooks() {
    return this.httpClient.get(`${this.REST_API}`);
  }

  // Add a book
  AddBook(data: Book): Observable<any> {
    const API_URL = `${this.REST_API}/add-book`;

    return this.httpClient
      .post(API_URL, data)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Delete a book
  DeleteBook(id: any): Observable<any> {
    const API_URL = `${this.REST_API}/delete-book/${id}`;

    return this.httpClient
      .delete(API_URL, { headers: this.httpHeaders })
      .pipe(
        catchError(this.handleError)
      );
  }

  // Handle errors
  handleError(error: HttpErrorResponse) {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      // Handle client error
      errorMessage = error.error.message;
    } else {
      // Handle server error
      errorMessage =
        `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.log(errorMessage);
    return throwError(errorMessage);
  }
}