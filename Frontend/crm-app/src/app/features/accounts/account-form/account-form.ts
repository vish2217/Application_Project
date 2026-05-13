import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Account } from '../../../core/models/crm.models';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './account-form.html'
})
export class AccountFormComponent implements OnInit {
  @Input() account?: Partial<Account>;
  @Output() onSave = new EventEmitter<Partial<Account>>();

  accountForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.accountForm = this.fb.group({
      name: ['', Validators.required],
      industry: ['', Validators.required],
      website: [''],
      region: ['']
    });
  }

  ngOnInit() {
    if (this.account) {
      this.accountForm.patchValue(this.account);
    }
  }

  onSubmit() {
    if (this.accountForm.valid) {
      this.onSave.emit(this.accountForm.value);
    }
  }
}
