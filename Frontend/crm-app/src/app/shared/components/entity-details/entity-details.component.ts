import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-entity-details',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-2">
      <!-- Header Area -->
      <div class="flex items-center space-x-5 mb-8 pb-8 border-b border-gray-100 relative">
        <div class="h-20 w-20 rounded-2xl bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200/50 flex items-center justify-center text-primary-600 font-black text-3xl uppercase shadow-sm">
           {{ title.substring(0, 2) }}
        </div>
        <div>
          <h2 class="text-2xl font-black text-gray-900 tracking-tight font-display leading-tight">{{ title }}</h2>
          <p class="text-sm text-primary-600 font-bold mt-1">
            <span class="inline-block w-2h-2 rounded-full bg-primary-500 mr-2 animate-pulse"></span>
            {{ subtitle }}
          </p>
        </div>
      </div>

      <!-- Details Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-12 px-2">
        <div *ngFor="let field of fields" class="group">
          <label class="block text-[11px] font-black text-gray-400 uppercase tracking-widest mb-2 group-hover:text-primary-500 transition-colors">{{ field.label }}</label>
          <div class="text-base font-bold text-gray-800 bg-gray-50/50 px-4 py-3 rounded-xl border border-gray-100/80 group-hover:border-primary-100 transition-colors">
            {{ field.value || 'N/A' }}
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-12 pt-6 flex justify-end gap-3">
         <button (click)="onDelete.emit()" class="px-5 py-2.5 rounded-xl border border-rose-100 bg-rose-50 text-sm font-bold text-rose-600 hover:bg-rose-100 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-100 transition-all active:scale-95">
           Delete Record
         </button>
         <button (click)="onEdit.emit()" class="px-5 py-2.5 rounded-xl border-transparent bg-primary-600 text-sm font-bold text-white shadow-soft hover:bg-primary-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-all active:scale-95 flex items-center">
           <svg class="w-4 h-4 mr-2 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
           </svg>
           Edit Details
         </button>
      </div>
      
      <!-- Dynamic Content Injection for Activity Timeline or other custom widgets -->
      <div class="mt-8 pt-6 border-t border-gray-100">
        <ng-content></ng-content>
      </div>
    </div>
  `
})
export class EntityDetailsComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() fields: { label: string, value: any }[] = [];

  @Output() onEdit = new EventEmitter<void>();
  @Output() onDelete = new EventEmitter<void>();
}
