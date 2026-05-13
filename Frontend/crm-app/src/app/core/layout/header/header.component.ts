import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, switchMap, of } from 'rxjs';
import { SearchService } from '../../services/crm.services';
import { SearchResult } from '../../models/crm.models';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <header class="h-20 glass rounded-2xl mx-6 mt-4 mb-8 flex items-center justify-between px-6 z-40 sticky top-4 animate-slide-up">
      
      <div class="flex-1 flex items-center relative gap-4">
        <div class="relative w-full max-w-lg group">
          <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input type="text" [(ngModel)]="searchTerm" (ngModelChange)="onSearch()"
                 class="block w-full pl-12 pr-4 py-3 border border-transparent rounded-[16px] leading-5 bg-gray-100/50 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500/20 text-sm font-medium transition-all duration-300 shadow-inner" 
                 placeholder="Search everywhere...">
          
          <!-- Search Results Dropdown -->
          <div *ngIf="results.length > 0 || isSearching" class="absolute mt-3 w-full bg-white/90 backdrop-blur-xl rounded-[20px] shadow-2xl shadow-dark-900/10 border border-gray-100 overflow-hidden transition-all z-50">
            <div *ngIf="isSearching" class="p-6 flex items-center justify-center space-x-2 text-sm text-gray-500 font-bold tracking-wide uppercase">
              <svg class="animate-spin h-5 w-5 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              <span>Searching...</span>
            </div>
            <ul *ngIf="results.length > 0" class="max-h-96 overflow-y-auto divide-y divide-gray-50">
              <li *ngFor="let res of results">
                <a [routerLink]="res.link" (click)="clearSearch()" class="block px-6 py-4 hover:bg-gray-50/80 transition-colors group/item">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <span class="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-primary-50 to-primary-100 text-primary-600 text-xs font-black uppercase shadow-sm group-hover/item:scale-110 transition-transform">
                        {{ res.type.substring(0, 1) }}
                      </span>
                    </div>
                    <div class="ml-4 flex-1">
                      <p class="text-sm font-bold text-gray-900 group-hover/item:text-primary-600 transition-colors">{{ res.title }}</p>
                      <p class="text-xs text-gray-500 font-medium mt-0.5">{{ res.subtitle }}</p>
                    </div>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="ml-4 flex items-center gap-6">
        <div class="flex items-center gap-2">
           <div class="flex flex-col items-end">
              <span class="text-xs font-black text-gray-800 uppercase tracking-widest font-display">System Admin</span>
              <span class="text-[9px] text-primary-600 font-bold tracking-widest bg-primary-50 px-2 py-0.5 rounded-full mt-1">PRO ACCOUNT</span>
           </div>
        </div>
        <div class="h-8 w-px bg-gray-200"></div>
        <button class="text-gray-400 hover:text-primary-600 transition-all relative p-2 rounded-2xl hover:bg-white hover:shadow-soft active:scale-95 group">
          <span class="absolute top-2 right-2 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
      </div>

    </header>
  `
})
export class HeaderComponent {
  private searchService = inject(SearchService);

  searchTerm = '';
  results: SearchResult[] = [];
  isSearching = false;

  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term => {
        if (!term.trim()) return of([]);
        this.isSearching = true;
        return this.searchService.globalSearch(term);
      })
    ).subscribe({
      next: (res) => {
        this.results = res;
        this.isSearching = false;
      },
      error: () => this.isSearching = false
    });
  }

  onSearch() {
    this.searchSubject.next(this.searchTerm);
  }

  clearSearch() {
    this.searchTerm = '';
    this.results = [];
  }
}
