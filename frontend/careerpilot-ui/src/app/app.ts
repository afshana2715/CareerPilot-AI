import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api } from './services/api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private dataService: Api) { }
  protected readonly title = signal('careerpilot-ui');
  message = '';

  ngOnInit() {
    this.dataService.getData().subscribe((response: any) => {
      this.message = response.message;
    })
  }
}
