import {Component, OnInit} from '@angular/core';
import {Example, ExampleService} from './services/example.service';
import {Observable} from 'rxjs';
import {CommonModule} from '@angular/common';
import {String2arrayPipe} from './pipes/string2array.pipe';
import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-root',
  imports: [CommonModule, NgxPaginationModule, String2arrayPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'frontend';
  version = 'TODO'
  games$: Observable<Example[]>
  p = 0;

  constructor(private readonly exampleService: ExampleService) {
    this.games$ = this.exampleService.all$;
  }


  ngOnInit(): void {
    this.exampleService.fetchAll();
  }

  trackByFn(_: number, item: Example): string {
    return item?.id;
  }
}
