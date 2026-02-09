import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ExperienceService } from '../../../core/services/experience-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-work-experience',
  imports: [CommonModule],
  templateUrl: './work-experience.html',
  styleUrl: './work-experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkExperience {

  currentIndex = 0;

  experiencesList: any[] = [];

  constructor(public experiences: ExperienceService) { }

  ngOnInit() { 
    this.experiencesList = this.experiences.mockExperienceInfo().experience;
  }

  nextCard() {
    console.log('next');
    console.log(this.experiencesList);
    if (this.currentIndex < this.experiencesList.length - 1) { this.currentIndex++; }   
    console.log(this.currentIndex);
  }
  prevCard() {
    console.log('past');
    if (this.currentIndex > 0) { this.currentIndex--; }
  }

}
