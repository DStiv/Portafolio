import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UserInfo } from '../../core/services/user-info';
import { Navbar } from '../navbar/navbar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-component',
  imports: [Navbar, RouterLink],
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  constructor( public userData: UserInfo  ) {}
}
