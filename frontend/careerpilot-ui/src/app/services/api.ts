import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';


@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}
  private apiUrl = environment.apiUrl;

  getData() {
    return this.http.get(`${this.apiUrl}`);
  }

  sendQuestion(question: string) {
    return this.http.post(`${this.apiUrl}/ask`, { question });
  }
}
