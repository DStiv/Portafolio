import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { AcademyService } from '../../../core/services/academy-service';
import { CommonModule } from '@angular/common';
import { AcademyInfo } from '../../../core/models/academyinfo';

@Component({
  selector: 'app-academy',
  imports: [CommonModule],
  templateUrl: './academy.html',
  styleUrl: './academy.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Academy {
  @Input() academyInfo: AcademyInfo[ 'certifications' | 'otherCourses' ] = [];
}
