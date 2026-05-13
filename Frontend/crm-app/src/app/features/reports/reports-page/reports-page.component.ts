import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { AnalyticsService, AnalyticsDashboardDto } from '../../../core/services/analytics.service';
import { BaseChartDirective, provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

@Component({
    selector: 'app-reports-page',
    standalone: true,
    imports: [CommonModule, BaseChartDirective],
    providers: [provideCharts(withDefaultRegisterables())],
    templateUrl: './reports-page.component.html',
    styleUrls: ['./reports-page.component.scss']
})
export class ReportsPageComponent implements OnInit {
    private analyticsService = inject(AnalyticsService);
    private currencyPipe = new CurrencyPipe('en-US');

    data: AnalyticsDashboardDto | null = null;
    loading = true;

    // Chart Properties
    public revenueChartOptions: ChartConfiguration['options'] = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: true, position: 'top' },
            tooltip: {
                callbacks: {
                    label: (context) => this.currencyPipe.transform(context.raw as number, 'USD', 'symbol', '1.0-0') || ''
                }
            }
        }
    };
    public revenueChartType: ChartType = 'bar';
    public revenueChartData: ChartData<'bar'> = { labels: [], datasets: [] };

    public conversionChartType: ChartType = 'doughnut';
    public conversionChartData: ChartData<'doughnut'> = { labels: [], datasets: [] };
    public conversionChartOptions: ChartConfiguration['options'] = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right' }
        }
    };

    ngOnInit() {
        this.analyticsService.getDashboardData().subscribe({
            next: (res) => {
                this.data = res;
                this.initCharts();
                this.loading = false;
            },
            error: (err) => {
                console.error('Failed to load analytics data', err);
                this.loading = false;
            }
        });
    }

    private initCharts() {
        if (!this.data) return;

        // Revenue & Forecast Chart Setup
        const revenueLabels = this.data.revenueByMonth.map(x => x.month);
        const forecastLabels = this.data.revenueForecast.map(x => x.month);

        // Create a combined label array (unique)
        const combinedLabels = Array.from(new Set([...revenueLabels, ...forecastLabels])).sort((a, b) => {
            const da = new Date('01 ' + a);
            const db = new Date('01 ' + b);
            return da.getTime() - db.getTime();
        });

        const revenueDataPoints = combinedLabels.map(label => {
            const match = this.data!.revenueByMonth.find(x => x.month === label);
            return match ? match.amount : 0;
        });

        const forecastDataPoints = combinedLabels.map(label => {
            const match = this.data!.revenueForecast.find(x => x.month === label);
            return match ? match.forecastAmount : 0;
        });

        this.revenueChartData = {
            labels: combinedLabels,
            datasets: [
                {
                    data: revenueDataPoints,
                    label: 'Historical Revenue',
                    backgroundColor: 'rgba(79, 70, 229, 0.8)',
                    borderColor: 'rgb(79, 70, 229)',
                    borderWidth: 1
                },
                {
                    data: forecastDataPoints,
                    label: 'Expected Forecast',
                    backgroundColor: 'rgba(245, 158, 11, 0.8)',
                    borderColor: 'rgb(245, 158, 11)',
                    borderWidth: 1
                }
            ]
        };

        // Lead Conversion Doughnut
        this.conversionChartData = {
            labels: this.data.leadConversion.map(x => x.status),
            datasets: [
                {
                    data: this.data.leadConversion.map(x => x.count),
                    backgroundColor: [
                        'rgb(99, 102, 241)', // indigo
                        'rgb(245, 158, 11)', // amber
                        'rgb(16, 185, 129)', // emerald
                        'rgb(239, 68, 68)',  // red
                        'rgb(107, 114, 128)' // gray
                    ]
                }
            ]
        };
    }

    exportToPDF() {
        if (!this.data) return;
        const doc = new jsPDF();
        doc.text('SalesNexus Analytics Report', 14, 15);
        doc.setFontSize(10);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 22);

        // Summary Metrics
        autoTable(doc, {
            startY: 30,
            head: [['Metric', 'Value']],
            body: [
                ['Total Revenue', this.currencyPipe.transform(this.data.totalRevenue, 'USD', 'symbol', '1.0-0') || '$0'],
                ['Total Pipeline Value', this.currencyPipe.transform(this.data.totalPipelineValue, 'USD', 'symbol', '1.0-0') || '$0'],
                ['Total Leads', this.data.totalLeads.toString()],
                ['Win Rate', `${this.data.winRate}%`]
            ]
        });

        // Monthly Revenue
        const revenueBody = this.data.revenueByMonth.map(r => [r.month, this.currencyPipe.transform(r.amount, 'USD', 'symbol', '1.2-2') || '$0']);
        autoTable(doc, {
            startY: (doc as any).lastAutoTable.finalY + 10,
            head: [['Month', 'Amount']],
            body: revenueBody,
            headStyles: { fillColor: [79, 70, 229] }
        });

        doc.save('Analytics_Report.pdf');
    }

    exportToExcel() {
        if (!this.data) return;

        const summaryData = [
            { Metric: 'Total Revenue', Value: this.data.totalRevenue },
            { Metric: 'Total Pipeline Value', Value: this.data.totalPipelineValue },
            { Metric: 'Total Leads', Value: this.data.totalLeads },
            { Metric: 'Win Rate (%)', Value: this.data.winRate }
        ];

        const wb = XLSX.utils.book_new();

        const wsSummary = XLSX.utils.json_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

        const wsRevenue = XLSX.utils.json_to_sheet(this.data.revenueByMonth);
        XLSX.utils.book_append_sheet(wb, wsRevenue, 'Revenue By Month');

        const wsForecast = XLSX.utils.json_to_sheet(this.data.revenueForecast);
        XLSX.utils.book_append_sheet(wb, wsForecast, 'Revenue Forecast');

        const wsConversion = XLSX.utils.json_to_sheet(this.data.leadConversion);
        XLSX.utils.book_append_sheet(wb, wsConversion, 'Lead Conversions');

        const excelBuffer: any = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
        const data: Blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        saveAs(data, 'Analytics_Report.xlsx');
    }
}
