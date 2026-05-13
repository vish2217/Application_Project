import { Component, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService, ChatMessage } from './chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <!-- Chat Window -->
      <div *ngIf="isOpen" 
           class="mb-4 w-80 sm:w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-slide-up">
        
        <!-- Header -->
        <div class="bg-indigo-600 p-4 text-white flex justify-between items-center">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <span class="text-sm font-bold">SN</span>
            </div>
            <div>
              <h3 class="font-semibold text-sm">SalesNexus AI</h3>
              <p class="text-[10px] text-indigo-100">Always active</p>
            </div>
          </div>
          <button (click)="toggleChat()" class="hover:bg-white/10 p-1 rounded-lg transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
             </svg>
          </button>
        </div>

        <!-- Messages -->
        <div #scrollContainer class="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 custom-scrollbar">
          <div *ngFor="let msg of messages$ | async" 
               [ngClass]="{'flex-row-reverse': msg.sender === 'user'}"
               class="flex items-start gap-2">
            <div [ngClass]="{
                  'bg-indigo-600 text-white rounded-tr-none': msg.sender === 'user',
                  'bg-white text-gray-800 rounded-tl-none border border-gray-200': msg.sender === 'bot'
                }"
                class="max-w-[80%] p-3 rounded-2xl text-sm shadow-sm">
              {{ msg.text }}
              <div class="text-[10px] mt-1 opacity-50" [ngClass]="msg.sender === 'user' ? 'text-right' : 'text-left'">
                {{ msg.timestamp | date:'shortTime' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Input -->
        <div class="p-4 bg-white border-t border-gray-100">
          <form (submit)="sendMessage($event)" class="flex gap-2">
            <input type="text" 
                   [(ngModel)]="userInput" 
                   name="userInput"
                   placeholder="Type a command... (try 'help')"
                   class="flex-1 bg-gray-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
            <button type="submit" 
                    [disabled]="!userInput.trim()"
                    class="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <!-- Toggle Button -->
      <button (click)="toggleChat()" 
              [ngClass]="{'rotate-90': isOpen}"
              class="w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group overflow-hidden relative">
        <span *ngIf="!isOpen" class="animate-pulse absolute inset-0 bg-white/10 group-hover:hidden"></span>
        <svg *ngIf="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
        <svg *ngIf="isOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
    </div>
  `,
  styles: [`
    .animate-slide-up {
      animation: slideUp 0.3s ease-out;
    }
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(148, 163, 184, 0.2);
      border-radius: 4px;
    }
  `]
})
export class ChatbotComponent implements AfterViewChecked {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;
  
  isOpen = false;
  userInput = '';
  messages$;

  constructor(private chatbotService: ChatbotService) {
    this.messages$ = this.chatbotService.messages$;
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }

  sendMessage(event: Event) {
    event.preventDefault();
    if (!this.userInput.trim()) return;

    this.chatbotService.processMessage(this.userInput);
    this.userInput = '';
  }

  private scrollToBottom(): void {
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    }
  }
}
