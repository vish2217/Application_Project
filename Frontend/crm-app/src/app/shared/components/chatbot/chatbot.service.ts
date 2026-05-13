import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, catchError, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

export interface ChatMessage {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ChatbotService {
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([
    { text: 'Hello! I am SalesNexus AI powered by Ollama. How can I help you today?', sender: 'bot', timestamp: new Date() }
  ]);
  
  messages$ = this.messagesSubject.asObservable();

  constructor(private router: Router, private http: HttpClient) {}

  processMessage(text: string) {
    // Add user message
    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, { text, sender: 'user', timestamp: new Date() }]);

    // 1. Check for quick navigation commands first
    if (this.handleLocalCommand(text.toLowerCase())) {
        return; // Handled locally
    }

    // 2. Ask Ollama via Backend API
    this.http.post<{text: string}>(`${environment.apiUrl}/chatbot/ask`, { message: text }).pipe(
      catchError(err => {
        console.error('Chatbot API Error:', err);
        return of({ text: 'Sorry, I am having trouble connecting to my AI backend. Make sure the API and Ollama are running.' });
      })
    ).subscribe(res => {
        this.addBotMessage(res.text);
    });
  }

  private handleLocalCommand(text: string): boolean {
    if (text.includes('help')) {
      this.addBotMessage("You can ask me questions, or say: 'new lead', 'contacts', 'dashboard', or 'pipeline' to navigate.");
      return true;
    } else if (text.includes('new lead') || text.includes('create lead')) {
      this.addBotMessage("Sure! I'm taking you to the lead creation form.");
      this.router.navigate(['/leads/new']);
      return true;
    } else if (text.includes('contacts')) {
      this.addBotMessage("Opening your contacts list.");
      this.router.navigate(['/contacts']);
      return true;
    } else if (text.includes('dashboard') || text.includes('todo')) {
      this.addBotMessage("Showing your dashboard and pending tasks.");
      this.router.navigate(['/dashboard']);
      return true;
    } else if (text.includes('opportunity') || text.includes('pipeline')) {
      this.addBotMessage("Opening your sales pipeline.");
      this.router.navigate(['/opportunities/kanban']);
      return true;
    }
    return false; // Not a local command, pass to AI
  }

  private addBotMessage(text: string) {
    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, { text, sender: 'bot', timestamp: new Date() }]);
  }
}
