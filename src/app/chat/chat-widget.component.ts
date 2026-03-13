import { Component, signal, ElementRef, ViewChild, AfterViewChecked, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage, ChatResponse, ToolResult } from './chat.service';
import { CalendlySafeUrlPipe } from './calendly-safe-url.pipe';

@Component({
  selector: 'app-chat-widget',
  standalone: true,
  imports: [CommonModule, FormsModule, CalendlySafeUrlPipe],
  templateUrl: './chat-widget.component.html',
  styleUrls: ['./chat-widget.component.css'],
})
export class ChatWidgetComponent implements OnInit, AfterViewChecked {
  messages = signal<ChatMessage[]>([]);
  input = signal('');
  loading = signal(false);
  error = signal<string | null>(null);
  showCalendly = signal(false);
  calendlyUrl = signal('');

  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;
  private shouldScroll = false;

  constructor(private chat: ChatService) {}

  ngOnInit(): void {
    // Welcome message from the bot
    this.messages.set([
      {
        role: 'assistant',
        content: "Hi there! 👋 I'm here to help you get started. Could you tell me your full name?",
      },
    ]);
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll) {
      this.scrollToBottom();
      this.shouldScroll = false;
    }
  }

  send(): void {
    const text = this.input().trim();
    if (!text || this.loading()) return;

    const userMsg: ChatMessage = { role: 'user', content: text };
    this.messages.update((m) => [...m, userMsg]);
    this.input.set('');
    this.loading.set(true);
    this.error.set(null);
    this.shouldScroll = true;

    this.chat.send([...this.messages()]).subscribe({
      next: (res: ChatResponse) => {
        this.messages.update((m) => [...m, res.message]);
        this.applyToolResults(res.toolResults);
        this.loading.set(false);
        this.shouldScroll = true;
      },
      error: (err) => {
        this.error.set(err?.error?.error || err?.message || 'Request failed. Please check that the backend is running.');
        this.loading.set(false);
        this.shouldScroll = true;
      },
    });
  }

  private applyToolResults(toolResults: ToolResult[]): void {
    for (const tr of toolResults) {
      if (tr.name === 'triggerCalendly' && tr.result && typeof tr.result === 'object') {
        const r = tr.result as { showCalendly?: boolean; calendlyUrl?: string };
        if (r.showCalendly && r.calendlyUrl) {
          this.showCalendly.set(true);
          this.calendlyUrl.set(r.calendlyUrl);
        }
      }
    }
  }

  private scrollToBottom(): void {
    try {
      const el = this.messagesContainer?.nativeElement;
      if (el) {
        el.scrollTop = el.scrollHeight;
      }
    } catch (_) {}
  }
}
