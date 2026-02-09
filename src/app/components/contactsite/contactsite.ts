import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmailForm } from "./email-form/email-form";
import { Slogan } from "./slogan/slogan";

@Component({
  selector: 'app-contactsite',
  imports: [RouterLink, EmailForm, Slogan],
  templateUrl: './contactsite.html',
  styleUrl: './contactsite.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contactsite {

}
