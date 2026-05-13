import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Opportunity } from '../../../core/models/crm.models';

@Component({
  selector: 'app-opportunity-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './opportunity-form.html'
})
export class OpportunityFormComponent implements OnInit {
  @Input() opportunity?: Partial<Opportunity>;
  @Output() onSave = new EventEmitter<Partial<Opportunity>>();

  opportunityForm: FormGroup;

  stages = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed'];

  constructor(private fb: FormBuilder) {
    this.opportunityForm = this.fb.group({
      name: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(0)]],
      stage: ['Prospecting', Validators.required],
      closeDate: ['']
    });
  }

  ngOnInit() {
    if (this.opportunity) {
      if (this.opportunity.closeDate) {
        // Format date for input type="date"
        const d = new Date(this.opportunity.closeDate);
        this.opportunity.closeDate = d.toISOString().split('T')[0] as any;
      }
      this.opportunityForm.patchValue(this.opportunity);
    }
  }

  onSubmit() {
    if (this.opportunityForm.valid) {
      this.onSave.emit(this.opportunityForm.value);
    }
  }
}
