import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}
  private apiUrl = 'http://127.0.0.1:8000/'; 

  getData() {
    return this.http.get(`${this.apiUrl}`);
  }

  sendQuestion(question: string) {
    return this.http.post(`${this.apiUrl}ask`, { question });
  }
}
