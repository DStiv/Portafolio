import { Component } from '@angular/core';
import { ViewService } from './core/services/view-service';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  activeView: string = 'home';

  constructor( private viewService: ViewService ) {
    this.viewService.currentView.subscribe( viewName => {
      this.activeView = viewName;
    });}
}
