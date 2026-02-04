import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ])
    ])
  ]
})
export class ContactComponent {
  @ViewChild('contactForm') contactForm!: NgForm;

  formData = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  };

  isSubmitting = false;
  showSuccess = false;
  successText = '';
  showError = false;
  errorText = '';

  constructor() {
    emailjs.init('MgaIdCIJ9JLxOvhaN');
  }

  async onSubmit() {
    if (this.isSubmitting) return;
    this.isSubmitting = true;

    // Hide any existing messages
    this.showSuccess = false;
    this.showError = false;

    try {
      await emailjs.send(
        'service_46l8ek3',
        'template_ulsok0e',
        {
          to_email: 'ahmedmghaieth9@gmail.com',
          from_name: this.formData.name,
          from_email: this.formData.email,
          reply_to: this.formData.email,
          phone: this.formData.phone,
          service: this.formData.service,
          message: this.formData.message
        }
      );
      
      this.successText = 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
      this.showSuccess = true;

      // Reset form data and validation
      this.formData = {
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      };

      // Reset ngForm validation
      if (this.contactForm) {
        this.contactForm.resetForm();
      }

      // Auto-hide after 7 seconds
      setTimeout(() => (this.showSuccess = false), 7000);
    } catch (error) {
      this.errorText = 'Une erreur s\'est produite lors de l\'envoi. Veuillez réessayer ou nous contacter directement.';
      this.showError = true;
      console.error('Email error:', error);

      // Auto-hide error after 7 seconds
      setTimeout(() => (this.showError = false), 7000);
    } finally {
      this.isSubmitting = false;
    }
  }
}
