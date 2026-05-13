import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { ActivityService } from '../../../core/services/activity.service';
import { Activity, ActivityType } from '../../../core/models/activity.model';
import { ActivityFormComponent } from '../../../shared/components/activity-form/activity-form.component';

@Component({
    selector: 'app-calendar-page',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatButtonModule, MatDialogModule, MatMenuModule],
    templateUrl: './calendar-page.component.html',
    styleUrls: ['./calendar-page.component.scss']
})
export class CalendarPageComponent implements OnInit {
    currentDate = new Date();
    daysInMonth: { date: Date; activities: Activity[]; isCurrentMonth: boolean; isToday: boolean }[] = [];

    allActivities: Activity[] = [];
    isLoading = true;

    constructor(
        private activityService: ActivityService,
        private dialog: MatDialog
    ) { }

    ngOnInit(): void {
        this.loadActivities();
    }

    loadActivities(): void {
        this.isLoading = true;
        this.activityService.getActivities({}).subscribe({
            next: (data) => {
                this.allActivities = data.filter(a => a.dueDate != null); // Only activities with due dates
                this.generateCalendar();
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }

    generateCalendar(): void {
        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();

        const firstDayOfMonth = new Date(year, month, 1);
        const lastDayOfMonth = new Date(year, month + 1, 0);

        const startDate = new Date(firstDayOfMonth);
        startDate.setDate(startDate.getDate() - startDate.getDay()); // Go back to Sunday

        const days = [];
        const today = new Date();

        let currentDate = new Date(startDate);
        currentDate.setHours(0, 0, 0, 0); // Reset time to avoid DST issues

        for (let i = 0; i < 42; i++) {
            const activitiesForDay = this.allActivities.filter(a => {
                if (!a.dueDate) return false;
                const d = new Date(a.dueDate);
                return d.getFullYear() === currentDate.getFullYear() &&
                    d.getMonth() === currentDate.getMonth() &&
                    d.getDate() === currentDate.getDate();
            });

            days.push({
                date: new Date(currentDate),
                activities: activitiesForDay,
                isCurrentMonth: currentDate.getMonth() === month,
                isToday: currentDate.getDate() === today.getDate() &&
                    currentDate.getMonth() === today.getMonth() &&
                    currentDate.getFullYear() === today.getFullYear()
            });
            currentDate.setDate(currentDate.getDate() + 1);
            currentDate.setHours(0, 0, 0, 0); // Re-enforce zero hours just in case
        }

        this.daysInMonth = days;
    }

    previousMonth(): void {
        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
        this.generateCalendar();
    }

    nextMonth(): void {
        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
        this.generateCalendar();
    }

    get currentMonthName(): string {
        return this.currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    }

    openCreateActivity(type: ActivityType): void {
        const dialogRef = this.dialog.open(ActivityFormComponent, {
            width: '500px',
            data: { type }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                this.loadActivities();
            }
        });
    }

    getActivityClass(type: ActivityType): string {
        switch (type) {
            case ActivityType.Meeting: return 'bg-indigo-100 text-indigo-700 border-indigo-200';
            case ActivityType.Call: return 'bg-amber-100 text-amber-700 border-amber-200';
            case ActivityType.Task: return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    }
}
