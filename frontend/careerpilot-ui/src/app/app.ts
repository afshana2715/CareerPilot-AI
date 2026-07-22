import { Component, signal } from '@angular/core';
import { Api } from './services/api';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private dataService: Api) { }
  protected readonly title = signal('careerpilot-ui');
  message = '';
question='';
  ngOnInit() {
    this.dataService.getData().subscribe((response: any) => {
      this.message = response.message;
    })
  }
  askAI(){
    console.log('askAI called with question:', this.question);
    this.dataService.sendQuestion(this.question).subscribe((response: any) => {
      console.log('Response from API:', response);
      this.message = response.answer;
    });
  }
}
