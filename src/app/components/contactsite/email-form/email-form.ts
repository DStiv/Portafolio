import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import emailjs from '@emailjs/browser';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-email-form',
  standalone: true, 
  imports: [ReactiveFormsModule], 
  templateUrl: './email-form.html',
  styleUrl: './email-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmailForm {
  constructor(private router: Router) { }

  contactForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    name: new FormControl('', [Validators.required]),
    message: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  public sendEmail(e: Event) {
    e.preventDefault();

    if (this.contactForm.invalid) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Por favor, rellena todos los campos correctamente.',
      });
      return;
    }

    Swal.fire({
      title: 'Enviando...',
      text: 'Por favor espere',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    // Replace 'example_service', 'example-template', and 'expamplecode' with your actual EmailJS service ID, template ID, and user ID
    emailjs.sendForm('example_service', 'example-template', e.target as HTMLFormElement, 'expamplecode')
      .then(() => {
        Swal.fire({
          title: '¡Enviado!',
          icon: 'success',
          confirmButtonText: 'Genial'
        }).then(() => {
          this.router.navigate(['/']);
        });
      })
      .catch(() => {
        Swal.fire({
          title: 'Error',
          icon: 'error',
          confirmButtonText: 'Cerrar'
        });
      });
  }
}