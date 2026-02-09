import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UserInfo } from '../../core/services/user-info';
import {Carousel} from '../carousel/carousel';
 

@Component({
  selector: 'app-hero',
  imports: [Carousel],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  constructor ( public userData: UserInfo ) {}
}
