import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ActivityService } from '../../../core/services/activity.service';
import { ActivityType, CreateActivityPayload } from '../../../core/models/activity.model';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-activity-form',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatDatepickerModule,
        MatNativeDateModule
    ],
    templateUrl: './activity-form.component.html',
    styleUrls: ['./activity-form.component.scss']
})
export class ActivityFormComponent implements OnInit {
    form: FormGroup;
    isSubmitting = false;
    ActivityType = ActivityType;

    constructor(
        private fb: FormBuilder,
        private activityService: ActivityService,
        public dialogRef: MatDialogRef<ActivityFormComponent>,
        @Inject(MAT_DIALOG_DATA) public data: {
            type: ActivityType;
            leadId?: string;
            contactId?: string;
            accountId?: string;
            opportunityId?: string;
        }
    ) {
        this.form = this.fb.group({
            subject: ['', [Validators.required, Validators.maxLength(200)]],
            description: ['', [Validators.maxLength(2000)]],
            dueDate: [null]
        });
    }

    ngOnInit(): void {
        if (this.data.type === ActivityType.Task || this.data.type === ActivityType.Meeting) {
            this.form.get('dueDate')?.setValidators([Validators.required]);
        }
        this.form.get('dueDate')?.updateValueAndValidity();
    }

    get title(): string {
        switch (this.data.type) {
            case ActivityType.Email: return 'Log an Email';
            case ActivityType.Call: return 'Log a Call';
            case ActivityType.Meeting: return 'Log a Meeting';
            case ActivityType.Task: return 'Create a Task';
            default: return 'Log Activity';
        }
    }

    onSubmit(): void {
        if (this.form.invalid) return;

        this.isSubmitting = true;

        // Ensure dueDate is correctly formatted if it exists
        let dueDateValue = this.form.value.dueDate;
        if (dueDateValue) {
            const d = new Date(dueDateValue);
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            dueDateValue = `${year}-${month}-${day}T00:00:00`;
        }

        const payload: CreateActivityPayload = {
            subject: this.form.value.subject,
            description: this.form.value.description,
            type: this.data.type,
            dueDate: dueDateValue,
            leadId: this.data.leadId,
            contactId: this.data.contactId,
            accountId: this.data.accountId,
            opportunityId: this.data.opportunityId
        };

        this.activityService.createActivity(payload).subscribe({
            next: () => {
                this.dialogRef.close(true);
            },
            error: () => {
                this.isSubmitting = false;
            }
        });
    }
}
