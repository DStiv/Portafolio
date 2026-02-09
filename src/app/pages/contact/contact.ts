import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contactsite } from '../../components/contactsite/contactsite';

@Component({
  selector: 'app-contact',
  imports: [Contactsite],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class Contact {

}
