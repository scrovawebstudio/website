import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { LINKS, SERVICE_LIST } from '../../content';

type Field = 'message' | 'name' | 'email';
type Draft = Record<Field | 'service', string>;

const tidy = (value: Draft): Draft => ({
  name: value.name.trim(),
  email: value.email.trim(),
  service: value.service,
  message: value.message.trim()
});

@Component({
  selector: 'app-contactpage',
  imports: [ReactiveFormsModule],
  templateUrl: './contactpage.html',
  styleUrl: './contactpage.scss',
})
export class Contactpage {
  private readonly document = inject(DOCUMENT);
  private readonly http = inject(HttpClient);

  protected readonly links = LINKS;
  protected readonly options = SERVICE_LIST;

  protected readonly contactForm: FormGroup = inject(FormBuilder).group({
    service: [''],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    // Hidden from people. Formspree drops messages where a bot has filled it in.
    _gotcha: ['']
  });
  protected readonly status = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  /** What the phone shows while the visitor types. */
  protected readonly draft = toSignal(this.contactForm.valueChanges.pipe(map(tidy)), {
    initialValue: tidy(this.contactForm.value)
  });

  constructor() {
    // Links on the Services page say which service to choose, such as ?service=Shopify%20store
    const chosen = inject(ActivatedRoute).snapshot.queryParamMap.get('service');
    if (this.options.some((option) => option.label === chosen)) {
      this.contactForm.patchValue({ service: chosen });
    }
  }

  protected showError(field: Field): boolean {
    const control = this.contactForm.controls[field];
    return control.touched && control.invalid;
  }

  onSubmit() {
    if (this.status() === 'sending' || !this.check(['message', 'name', 'email'])) {
      return;
    }

    this.status.set('sending');
    this.http.post('https://formspree.io/f/mreoyepe', this.contactForm.value).subscribe({
      next: () => {
        this.status.set('sent');
        this.contactForm.reset({ service: '', message: '', name: '', email: '', _gotcha: '' });
      },
      error: () => this.status.set('failed')
    });
  }

  // WhatsApp already shares the sender's number, so an email address is not needed.
  sendWhatsApp() {
    if (!this.check(['message', 'name'])) {
      return;
    }

    // The same words that the phone on the page shows, without the unanswered parts
    const { name, email, service, message } = this.draft();
    const parts = [`Hi Sujit, I'm ${name}.`, service && `I'm interested in: ${service}`, message, email && `Reach me at ${email}`];
    const text = encodeURIComponent(parts.filter(Boolean).join('\n\n'));
    const phone = '918796751997';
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
