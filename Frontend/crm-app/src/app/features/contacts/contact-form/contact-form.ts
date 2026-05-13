import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Contact } from '../../../core/models/crm.models';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './contact-form.html'
})
export class ContactFormComponent implements OnInit {
  @Input() contact?: Partial<Contact>;
  @Output() onSave = new EventEmitter<Partial<Contact>>();

  contactForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['']
    });
  }

  ngOnInit() {
    if (this.contact) {
      this.contactForm.patchValue(this.contact);
    }
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.onSave.emit(this.contactForm.value);
    }
  }
}
