import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ActivityService } from '../../../../core/services/activity.service';
import { Activity } from '../../../../core/models/activity.model';

@Component({
    selector: 'app-my-tasks-widget',
    standalone: true,
    imports: [CommonModule, MatIconModule, MatButtonModule],
    templateUrl: './my-tasks-widget.component.html',
    styleUrls: ['./my-tasks-widget.component.scss']
})
export class MyTasksWidgetComponent implements OnInit {
    tasks: Activity[] = [];
    isLoading = true;

    constructor(private activityService: ActivityService) { }

    ngOnInit(): void {
        this.loadTasks();
    }

    loadTasks(): void {
        this.isLoading = true;
        this.activityService.getMyTasks().subscribe({
            next: (data) => {
                this.tasks = data;
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }

    completeTask(id: string): void {
        this.activityService.completeTask(id).subscribe(() => {
            this.loadTasks();
        });
    }
}
