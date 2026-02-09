import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UserInfo } from '../../core/services/user-info';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer  {
  constructor ( public userData: UserInfo ) {}
}
