import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProyectsInfo } from '../../core/services/proyecs-info';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-projects',
  imports: [RouterModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {

  public proyectsInfo = inject(ProyectsInfo);

}
