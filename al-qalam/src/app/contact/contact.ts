import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
})
export class ContactComponent {
  formData = {
    name: '',
    phone: '',
    email: '',
    program: '',
    message: '',
  };

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  onSubmit() {
    if (!this.formData.name || !this.formData.phone || !this.formData.email || !this.formData.message) {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Simulate sending (replace with actual API call)
    setTimeout(() => {
      console.log('Form submitted:', this.formData);
      this.successMessage = 'Thank you! We received your message. We\'ll contact you soon.';
      
      // Reset form
      this.formData = { name: '', phone: '', email: '', program: '', message: '' };
      this.isSubmitting = false;

      // Clear success message after 5 seconds
      setTimeout(() => {
        this.successMessage = '';
      }, 5000);
    }, 1000);
  }
}