import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Lead } from '../../../core/models/crm.models';

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './lead-form.component.html'
})
export class LeadFormComponent implements OnInit {
  @Input() lead?: Partial<Lead>;
  @Output() onSave = new EventEmitter<Partial<Lead>>();

  leadForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.leadForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      company: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['']
    });
  }

  ngOnInit() {
    if (this.lead) {
      this.leadForm.patchValue(this.lead);
    }
  }

  onSubmit() {
    if (this.leadForm.valid) {
      this.onSave.emit(this.leadForm.value);
    }
  }
}
