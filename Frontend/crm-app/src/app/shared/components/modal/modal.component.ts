import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 z-[100] overflow-y-auto font-sans" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <!-- Background overlay with blur -->
        <div (click)="close()" class="fixed inset-0 bg-dark-950/40 backdrop-blur-sm transition-opacity" aria-hidden="true"></div>

        <!-- This element is to trick the browser into centering the modal contents. -->
        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <!-- Modal panel -->
        <div class="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full border border-gray-100 animate-slide-up">
          
          <div class="absolute top-0 right-0 pt-6 pr-6">
            <button type="button" (click)="close()" class="bg-white rounded-full p-2 hover:bg-gray-100 focus:outline-none transition-colors group">
              <span class="sr-only">Close</span>
              <svg class="h-6 w-6 text-gray-400 group-hover:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="bg-white px-8 pt-8 pb-4">
            <h3 class="text-2xl font-black text-gray-900 tracking-tight font-display mb-6 pr-8" id="modal-title">
              {{ title }}
            </h3>
            <div class="mt-2">
              <ng-content></ng-content>
            </div>
          </div>
          
          <div class="bg-gray-50/50 px-8 py-5 flex items-center justify-end gap-3 border-t border-gray-100">
            <button type="button" (click)="close()" 
                    class="inline-flex justify-center items-center rounded-xl border border-gray-200 px-5 py-2.5 bg-white text-sm font-bold text-gray-700 hover:bg-gray-50 hover:shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200 transition-all active:scale-95">
              Cancel
            </button>
            <ng-content select="[footer]"></ng-content>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ModalComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Output() onClose = new EventEmitter<void>();

  close() {
    this.onClose.emit();
  }
}
