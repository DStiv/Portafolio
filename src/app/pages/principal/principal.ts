import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ViewService } from '../../core/services/view-service';
import { Experience } from '../../components/experience/experience';
import { Footer } from '../../components/footer/footer';
import { HeaderComponent } from '../../components/header-component/header-component';
import { Hero } from '../../components/hero/hero';
import { Projects } from '../../components/projects/projects';

@Component({
  selector: 'app-principal',
  imports: [HeaderComponent, Hero, Footer, Projects, Experience,],
  templateUrl: './principal.html',
  styleUrl: './principal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class Principal {
  activeView: string = 'home';

  constructor( private viewService: ViewService ) {
    this.viewService.currentView.subscribe( viewName => {
      this.activeView = viewName;
    });}

}
