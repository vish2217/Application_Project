import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { ChatbotComponent } from '../../../shared/components/chatbot/chatbot.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent, ChatbotComponent],
  template: `
    <div class="flex h-screen overflow-hidden font-sans text-gray-800 bg-transparent">
      <app-sidebar></app-sidebar>
      <div class="pl-72 flex flex-col flex-1 w-full relative z-10 transition-all duration-300">
        <app-header></app-header>
        <main class="flex-1 overflow-x-hidden overflow-y-auto px-6 py-6 pb-12 animate-fade-in custom-scrollbar">
          <div class="max-w-[1600px] mx-auto">
            <router-outlet></router-outlet>
          </div>
        </main>
        <app-chatbot></app-chatbot>
      </div>
    </div>
  `,
  styles: [`
    .custom-scrollbar::-webkit-scrollbar {
      width: 8px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: transparent;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(148, 163, 184, 0.4);
      border-radius: 8px;
    }
    .custom-scrollbar:hover::-webkit-scrollbar-thumb {
      background: rgba(100, 116, 139, 0.6);
    }
  `]
})
export class MainLayoutComponent { }

