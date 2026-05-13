import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';
import { DashboardPageComponent } from './features/dashboard/dashboard-page/dashboard-page.component';
import { KanbanBoardComponent } from './features/opportunities/kanban-board/kanban-board.component';
import { LeadListComponent } from './features/leads/lead-list/lead-list.component';
import { AccountListComponent } from './features/accounts/account-list/account-list.component';
import { ContactListComponent } from './features/contacts/contact-list/contact-list.component';
import { LandingPageComponent } from './features/landing/landing-page/landing-page.component';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { CalendarPageComponent } from './features/calendar/calendar-page/calendar-page.component';
import { ReportsPageComponent } from './features/reports/reports-page/reports-page.component';

import { Product } from './features/public/product/product';
import { Features } from './features/public/features/features';
import { Pricing } from './features/public/pricing/pricing';
import { Blog } from './features/public/blog/blog';
import { Documentation } from './features/public/documentation/documentation';
import { Contact } from './features/public/contact/contact';
import { Integrations } from './features/public/integrations/integrations';
import { HelpCenter } from './features/public/help-center/help-center';
import { AboutUs } from './features/public/about-us/about-us';
import { Careers } from './features/public/careers/careers';
import { PublicLayoutComponent } from './core/layout/public-layout/public-layout.component';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    {
        path: '',
        component: PublicLayoutComponent,
        children: [
            { path: '', component: LandingPageComponent, pathMatch: 'full' },
            { path: 'product', component: Product },
            { path: 'features', component: Features },
            { path: 'pricing', component: Pricing },
            { path: 'blog', component: Blog },
            { path: 'docs', component: Documentation },
            { path: 'contact', component: Contact },
            { path: 'integrations', component: Integrations },
            { path: 'help-center', component: HelpCenter },
            { path: 'about-us', component: AboutUs },
            { path: 'careers', component: Careers },
        ]
    },
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            { path: 'dashboard', component: DashboardPageComponent },
            { path: 'opportunities', component: KanbanBoardComponent },
            { path: 'leads', component: LeadListComponent },
            { path: 'accounts', component: AccountListComponent },
            { path: 'contacts', component: ContactListComponent },
            { path: 'calendar', component: CalendarPageComponent },
            { path: 'reports', component: ReportsPageComponent }
        ]
    },
    { path: '**', redirectTo: '' }
];
