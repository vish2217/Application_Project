import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { ActivityService } from '../../../core/services/activity.service';
import { Activity, ActivityType } from '../../../core/models/activity.model';
import { ActivityFormComponent } from '../activity-form/activity-form.component';

@Component({
    selector: 'app-activity-timeline',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatDialogModule, MatMenuModule],
    templateUrl: './activity-timeline.component.html',
    styleUrls: ['./activity-timeline.component.scss']
})
export class ActivityTimelineComponent implements OnInit {
    @Input() leadId?: string;
    @Input() contactId?: string;
    @Input() accountId?: string;
    @Input() opportunityId?: string;

    activities: Activity[] = [];
    isLoading = false;

    ActivityType = ActivityType;

    constructor(
        private activityService: ActivityService,
        private dialog: MatDialog
    ) { }

    ngOnInit(): void {
        this.loadActivities();
    }

    loadActivities(): void {
        this.isLoading = true;
        this.activityService.getActivities({
            leadId: this.leadId,
            contactId: this.contactId,
            accountId: this.accountId,
            opportunityId: this.opportunityId
        }).subscribe({
            next: (data) => {
                this.activities = data;
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }

    openLogActivity(type: ActivityType): void {
        const dialogRef = this.dialog.open(ActivityFormComponent, {
            width: '500px',
            data: {
                type: type,
                leadId: this.leadId,
                contactId: this.contactId,
                accountId: this.accountId,
                opportunityId: this.opportunityId
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadActivities();
            }
        });
    }

    completeTask(id: string): void {
        this.activityService.completeTask(id).subscribe(() => {
            this.loadActivities();
        });
    }

    getIcon(type: ActivityType): string {
        switch (type) {
            case ActivityType.Email: return 'email';
            case ActivityType.Call: return 'phone';
            case ActivityType.Meeting: return 'event';
            case ActivityType.Task: return 'check_circle';
            default: return 'edit_note';
        }
    }
}
