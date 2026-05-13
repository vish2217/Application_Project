import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ColumnDefinition {
  key: string;
  header: string;
  type?: 'text' | 'currency' | 'date' | 'badge';
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col animate-fade-in">
      <div class="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
          
          <div class="bg-white rounded-3xl shadow-soft border border-white/60 overflow-hidden relative">
            <table class="min-w-full divide-y divide-gray-100">
              <thead>
                <tr class="bg-gray-50/50">
                  <th *ngFor="let col of columns" scope="col" class="px-8 py-5 text-left text-[11px] font-black text-gray-400 uppercase tracking-widest bg-gray-50/50 backdrop-blur-sm">
                    {{ col.header }}
                  </th>
                  <th scope="col" class="relative px-8 py-5 bg-gray-50/50 backdrop-blur-sm">
                    <span class="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              
              <tbody class="divide-y divide-gray-50 bg-white">
                <tr *ngFor="let row of data; let i = index" class="hover:bg-primary-50/30 transition-all duration-300 group">
                  
                  <td *ngFor="let col of columns" class="px-8 py-5 whitespace-nowrap">
                    
                    <ng-container [ngSwitch]="col.type">
                      <!-- Badge format -->
                      <span *ngSwitchCase="'badge'" class="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full border shadow-sm transition-transform group-hover:scale-105"
                            [ngClass]="getBadgeClass(row[col.key])">
                        <span class="mr-1.5 h-1.5 w-1.5 rounded-full inline-block self-center" [ngClass]="getPulseClass(row[col.key])"></span>
                        {{ row[col.key] }}
                      </span>
                      
                      <!-- Currency format -->
                      <span *ngSwitchCase="'currency'" class="text-sm font-bold text-gray-900 group-hover:text-primary-700 transition-colors">
                        {{ row[col.key] | currency }}
                      </span>
                      
                      <!-- Default format -->
                      <span *ngSwitchDefault class="text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                        {{ row[col.key] }}
                      </span>
                    </ng-container>

                  </td>
                  
                  <!-- Actions Column -->
                  <td class="px-8 py-5 whitespace-nowrap text-right text-sm font-medium">
                    <button (click)="onRowClick.emit(row)" 
                            class="inline-flex items-center justify-center h-8 w-8 rounded-full text-gray-400 hover:text-primary-600 hover:bg-primary-50 transition-all active:scale-95 focus:outline-none">
                      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </td>
                </tr>
                
                <!-- Empty State -->
                <tr *ngIf="data.length === 0">
                  <td [attr.colspan]="columns.length + 1" class="px-8 py-16 text-center">
                    <div class="flex flex-col items-center justify-center">
                      <div class="h-16 w-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100 shadow-sm">
                         <svg class="h-8 w-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                         </svg>
                      </div>
                      <h3 class="text-sm font-bold text-gray-900">No data found</h3>
                      <p class="text-xs text-gray-500 mt-1">There aren't any records to display here right now.</p>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <!-- Pagination Controls -->
            <div *ngIf="data.length > 0" class="bg-gray-50/50 px-8 py-4 border-t border-gray-100 flex items-center justify-between">
              <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p class="text-xs text-gray-500 font-medium">
                    Showing <span class="font-bold text-gray-900">{{ (currentPage - 1) * pageSize + 1 }}</span> to
                    <span class="font-bold text-gray-900">{{ math.min(currentPage * pageSize, totalItems) }}</span> of
                    <span class="font-bold text-gray-900">{{ totalItems }}</span> results
                  </p>
                </div>
                <div>
                  <nav class="relative z-0 inline-flex items-center space-x-2" aria-label="Pagination">
                    <button [disabled]="currentPage === 1" (click)="changePage(currentPage - 1)" 
                            class="relative inline-flex items-center px-4 py-2 rounded-full border border-gray-200 bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 hover:shadow-sm disabled:opacity-50 disabled:hover:shadow-none transition-all active:scale-95">
                      <svg class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
                      Prev
                    </button>
                    <div class="h-8 flex items-center px-2">
                       <span class="text-xs font-bold text-gray-900 bg-white shadow-sm border border-gray-100 h-8 w-8 flex items-center justify-center rounded-lg">{{ currentPage }}</span>
                    </div>
                    <button [disabled]="currentPage * pageSize >= totalItems" (click)="changePage(currentPage + 1)"
                            class="relative inline-flex items-center px-4 py-2 rounded-full border border-gray-200 bg-white text-xs font-bold text-gray-700 hover:bg-gray-50 hover:shadow-sm disabled:opacity-50 disabled:hover:shadow-none transition-all active:scale-95">
                      Next
                      <svg class="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                    </button>
                  </nav>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  `
})
export class DataTableComponent {
  Math = Math; // Template access
  math = Math; // Make it lowercase just in case for strict templates

  @Input() data: any[] = [];
  @Input() columns: ColumnDefinition[] = [];

  @Input() totalItems: number = 0;
  @Input() pageSize: number = 10;
  @Input() currentPage: number = 1;

  @Output() pageChange = new EventEmitter<number>();
  @Output() onRowClick = new EventEmitter<any>();

  changePage(page: number) {
    this.currentPage = page;
    this.pageChange.emit(page);
  }

  getBadgeClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'new': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'qualified': return 'bg-green-50 text-green-700 border-green-200';
      case 'contacted': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'lost': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  }

  getPulseClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'new': return 'bg-blue-500 animate-pulse';
      case 'qualified': return 'bg-green-500';
      case 'contacted': return 'bg-amber-500';
      case 'lost': return 'bg-rose-500';
      default: return 'bg-gray-400';
    }
  }
}
