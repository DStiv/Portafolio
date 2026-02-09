import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WorkExperience } from './work-experience/work-experience';
import { Academy } from './academy/academy';
import { AcademyService } from '../../core/services/academy-service';

@Component({
  selector: 'app-experience',
  imports: [WorkExperience, Academy],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  constructor( public academyService: AcademyService ) {}
}
