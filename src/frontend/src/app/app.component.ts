import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ExampleService} from './services/example.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'frontend';

  constructor(private readonly exampleService: ExampleService) {}
}
