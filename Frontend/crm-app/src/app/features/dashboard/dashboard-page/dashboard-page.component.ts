import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LeadService, OpportunityService, AccountService } from '../../../core/services/crm.services';
import { forkJoin } from 'rxjs';
import { MyTasksWidgetComponent } from '../components/my-tasks-widget/my-tasks-widget.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterModule, MyTasksWidgetComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.scss']
})
export class DashboardPageComponent implements OnInit {
  private leadService = inject(LeadService);
  private opportunityService = inject(OpportunityService);
  private accountService = inject(AccountService);

  loading = true;

  metrics = [
    {
      label: 'New Leads',
      value: '0',
      trend: '+0% ↗',
      trendUp: true,
      bgClass: 'bg-indigo-50 border-indigo-100/50',
      iconClass: 'text-indigo-600',
      iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />'
    },
    {
      label: 'Pipeline Value',
      value: '$0',
      trend: '+0% ↗',
      trendUp: true,
      bgClass: 'bg-amber-50 border-amber-100/50',
      iconClass: 'text-amber-500',
      iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />'
    },
    {
      label: 'Won Deals',
      value: '0',
      trend: '+0% ↗',
      trendUp: true,
      bgClass: 'bg-emerald-50 border-emerald-100/50',
      iconClass: 'text-emerald-500',
      iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />'
    },
    {
      label: 'Active Accounts',
      value: '0',
      trend: '+0% ↗',
      trendUp: true,
      bgClass: 'bg-rose-50 border-rose-100/50',
      iconClass: 'text-rose-500',
      iconPath: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />'
    }
  ];

  activities: any[] = [];
  tasks = [
    { id: 1, title: 'Follow up with New Leads', due: 'Today, 4:00 PM', priority: 'High' },
    { id: 2, title: 'Review Active Pipelines', due: 'Tomorrow, 10:00 AM', priority: 'Normal' },
    { id: 3, title: 'Check Closed Deals', due: 'Next Week', priority: 'Normal' }
  ];

  pipelineTarget = 0;
  convertedCount = 0;
  avgDealSize = 0;

  ngOnInit() {
    this.fetchDashboardData();
  }

  fetchDashboardData() {
    forkJoin({
      leads: this.leadService.getLeads(),
      opportunities: this.opportunityService.getOpportunities(),
      accounts: this.accountService.getAccounts()
    }).subscribe({
      next: (data) => {
        // Calculate Leads (assuming all returned leads are "New" or active)
        this.metrics[0].value = data.leads.length.toString();

        // Calculate Pipeline Value (sum of all opportunity amounts)
        const pipelineValue = data.opportunities.reduce((sum, opp) => sum + (opp.amount || 0), 0);
        this.metrics[1].value = '$' + this.formatCurrency(pipelineValue);

        // Calculate Won Deals
        const wonDeals = data.opportunities.filter(o => o.stage === 'Closed Won' || o.stage === 'Won' || o.stage === 'Closed');
        this.metrics[2].value = wonDeals.length.toString();

        // Calculate Active Accounts
        this.metrics[3].value = data.accounts.length.toString();

        // Pipeline Stats
        this.convertedCount = wonDeals.length;
        const totalWonValue = wonDeals.reduce((sum, opp) => sum + (opp.amount || 0), 0);
        this.avgDealSize = wonDeals.length > 0 ? (totalWonValue / wonDeals.length) : 0;
        this.pipelineTarget = data.opportunities.length > 0 ? Math.round((wonDeals.length / data.opportunities.length) * 100) : 0;

        // Generate Recent Activities from data (mocking a feed from real objects)
        let recentActs: any[] = [];
        const sortedLeads = [...data.leads].reverse().slice(0, 2);
        sortedLeads.forEach((lead: any, index) => {
          recentActs.push({
            id: 'l' + lead.id,
            user: 'System',
            action: 'acquired new lead',
            target: `${lead.firstName} ${lead.lastName}`,
            time: new Date(lead.createdAt).toLocaleDateString(),
            category: 'Marketing',
            type: 'lead'
          });
        });

        const sortedOpps = [...data.opportunities].reverse().slice(0, 2);
        sortedOpps.forEach((opp: any, index) => {
          recentActs.push({
            id: 'o' + opp.id,
            user: 'System',
            action: `updated to ${opp.stage}`,
            target: opp.name,
            time: new Date(opp.createdAt).toLocaleDateString(),
            category: 'Sales',
            type: 'opportunity'
          });
        });

        this.activities = recentActs;

        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load dashboard data', err);
        this.loading = false;
      }
    });
  }

  formatCurrency(value: number): string {
    if (value >= 1000000) return (value / 1000000).toFixed(1) + 'M';
    if (value >= 1000) return (value / 1000).toFixed(1) + 'K';
    return value.toString();
  }
}
