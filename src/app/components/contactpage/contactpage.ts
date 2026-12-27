import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LINKS, SERVICE_LIST } from '../../content';

type Field = 'name' | 'email' | 'message';

@Component({
  selector: 'app-contactpage',
  imports: [ReactiveFormsModule],
  templateUrl: './contactpage.html',
  styleUrl: './contactpage.scss',
})
export class Contactpage {
  private readonly document = inject(DOCUMENT);

  protected readonly links = LINKS;
  protected readonly services = SERVICE_LIST;

  contactForm: FormGroup;
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/\S/)]],
      email: ['', [Validators.required, Validators.email]],
      service: [''],
      message: ['', [Validators.required, Validators.pattern(/\S/)]],
      // Hidden from people. Formspree drops messages where a bot has filled it in.
      _gotcha: ['']
    });
  }

  protected showError(field: Field): boolean {
    const control = this.contactForm.controls[field];
    return control.touched && control.invalid;
  }

  onSubmit() {
    if (this.status() === 'sending' || !this.check(['name', 'email', 'message'])) {
      return;
    }

    this.status.set('sending');
    this.http.post('https://formspree.io/f/mreoyepe', this.contactForm.value).subscribe({
      next: () => {
        this.status.set('sent');
        this.contactForm.reset({ service: '' });
      },
      error: () => this.status.set('failed')
    });
  }

  // WhatsApp already shares the sender's number, so an email address is not needed.
  sendWhatsApp() {
    if (!this.check(['name', 'message'])) {
      return;
    }

    const { name, email, service, message } = this.contactForm.value;
    const lines = [`Name: ${name}`, email && `Email: ${email}`, service && `Service: ${service}`, `Message: ${message}`];
    const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
    const phone = '918149862034';
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener');
  }

  /** Shows what is missing and moves to the first problem. */
  private check(fields: Field[]): boolean {
    const invalid = fields.filter((field) => this.contactForm.controls[field].invalid);
    invalid.forEach((field) => this.contactForm.controls[field].markAsTouched());
    if (invalid.length) {
      this.document.getElementById(invalid[0])?.focus();
    }
    return invalid.length === 0;
  }
}
