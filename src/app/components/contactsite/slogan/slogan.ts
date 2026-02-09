import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-slogan',
  imports: [],
  templateUrl: './slogan.html',
  styleUrl: './slogan.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Slogan {
}
