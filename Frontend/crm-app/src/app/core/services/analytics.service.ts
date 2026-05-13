import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MonthlyRevenueDto {
    month: string;
    amount: number;
}

export interface MonthlyForecastDto {
    month: string;
    forecastAmount: number;
}

export interface LeadConversionDto {
    status: string;
    count: number;
}

export interface CustomerAcquisitionDto {
    month: string;
    newCustomers: number;
}

export interface AnalyticsDashboardDto {
    revenueByMonth: MonthlyRevenueDto[];
    revenueForecast: MonthlyForecastDto[];
    leadConversion: LeadConversionDto[];
    customerAcquisition: CustomerAcquisitionDto[];
    totalRevenue: number;
    totalPipelineValue: number;
    totalLeads: number;
    winRate: number;
}

@Injectable({
    providedIn: 'root'
})
export class AnalyticsService {
    private http = inject(HttpClient);
    // Using relative path, assuming a global interceptor or base url is configured, 
    // but looking at other services they might use fixed environments. Let's use the explicit one for now or just standard env approach.
    private apiUrl = 'http://localhost:5000/api/Analytics';

    getDashboardData(): Observable<AnalyticsDashboardDto> {
        return this.http.get<AnalyticsDashboardDto>(`${this.apiUrl}/dashboard`);
    }
}
