import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ViewService } from '../../core/services/view-service';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  constructor(private viewService: ViewService ) {}
  
  setHome() { this.viewService.changeView('home'); }
  setExperience() { this.viewService.changeView('experience'); }
  setProjects() { this.viewService.changeView('projects'); }
}
