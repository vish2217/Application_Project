import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Activity, CreateActivityPayload } from '../models/activity.model';

@Injectable({
    providedIn: 'root'
})
export class ActivityService {
    private apiUrl = `${environment.apiUrl}/Activities`;

    constructor(private http: HttpClient) { }

    createActivity(payload: CreateActivityPayload): Observable<any> {
        return this.http.post(this.apiUrl, payload, { responseType: 'text' });
    }

    getActivities(filters: { leadId?: string; contactId?: string; accountId?: string; opportunityId?: string }): Observable<Activity[]> {
        let params = new HttpParams();

        if (filters.leadId) params = params.set('leadId', filters.leadId);
        if (filters.contactId) params = params.set('contactId', filters.contactId);
        if (filters.accountId) params = params.set('accountId', filters.accountId);
        if (filters.opportunityId) params = params.set('opportunityId', filters.opportunityId);

        return this.http.get<Activity[]>(this.apiUrl, { params });
    }

    getMyTasks(): Observable<Activity[]> {
        return this.http.get<Activity[]>(`${this.apiUrl}/my-tasks`);
    }

    completeTask(id: string): Observable<void> {
        return this.http.put<void>(`${this.apiUrl}/${id}/complete`, {});
    }
}
