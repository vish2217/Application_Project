import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="w-72 h-screen fixed inset-y-0 left-0 z-30 p-4">
      <div class="h-full w-full glass-dark rounded-[24px] flex flex-col overflow-hidden relative shadow-2xl shadow-dark-900/50">
        <!-- Decorative Glow -->
        <div class="absolute top-0 left-0 w-full h-32 bg-primary-600/20 blur-3xl mix-blend-screen pointer-events-none"></div>

        <!-- Logo Area -->
        <div class="h-20 flex items-center px-6 relative z-10">
          <div class="h-8 w-8 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mr-3 shadow-lg shadow-primary-500/30">
            <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span class="text-xl font-black font-display tracking-tight text-white drop-shadow-sm">
            Sales<span class="text-primary-400">Nexus</span>
          </span>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto relative z-10 custom-scrollbar">
          
          <a routerLink="/dashboard" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold" 
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>
            Overview
          </a>

          <div class="pt-4 pb-2">
            <p class="px-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Sales</p>
          </div>

          <a routerLink="/leads" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold"
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
            Leads
          </a>

          <a routerLink="/opportunities" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold"
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
            </div>
            Pipeline
          </a>

          <a routerLink="/calendar" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold"
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
            </div>
            Calendar
          </a>

          <a routerLink="/reports" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold"
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            Reports
          </a>

          <div class="pt-4 pb-2">
            <p class="px-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">Directory</p>
          </div>

          <a routerLink="/accounts" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold"
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
              </svg>
            </div>
            Accounts
          </a>

          <a routerLink="/contacts" routerLinkActive="bg-white/10 text-white shadow-inner border-white/10 font-bold"
             class="group flex items-center px-3 py-3 text-sm font-medium rounded-xl text-gray-400 hover:bg-white/5 hover:text-gray-100 transition-all duration-200 border border-transparent">
            <div class="p-1.5 rounded-lg mr-3 group-[.active]:bg-primary-500/20 group-[.active]:text-primary-400 transition-colors">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
              </svg>
            </div>
            Contacts
          </a>
        </nav>
        
        <!-- User Profile Area -->
        <div class="p-4 relative z-10 border-t border-white/5">
          <div class="bg-white/5 border border-white/10 rounded-xl p-3 flex items-center hover:bg-white/10 transition-colors cursor-pointer group">
            <div class="relative">
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=4f46e5&color=fff&bold=true" class="h-10 w-10 rounded-lg shadow-md group-hover:shadow-primary-500/30 transition-all" alt="User avatar">
              <div class="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-dark-950 rounded-full shadow-sm"></div>
            </div>
            <div class="ml-3 flex-1 min-w-0">
              <p class="text-sm font-bold text-white truncate group-hover:text-primary-300 transition-colors">Admin User</p>
              <p class="text-[11px] font-medium text-gray-400 truncate">Workspace Owner</p>
            </div>
            <svg class="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/>
            </svg>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar { width: 4px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 4px; }
    .custom-scrollbar:hover::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); }
  `]
})
export class SidebarComponent { }
