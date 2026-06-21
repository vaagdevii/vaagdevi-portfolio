import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './ai-assistant.component.html',
  styleUrl: './ai-assistant.component.scss'
})
export class AiAssistantComponent {

  constructor(
    private http: HttpClient
  ) {}

  userMessage = '';

  loading = false;

  messages = [
    {
      sender: 'bot',
      text: `Hi 👋

I'm vAI.

Ask me anything about Vaagdevi's:

• Projects
• Skills
• Experience
• Internships
• Education
• AI Automation Work`
    }
  ];

  sendSuggestion(question: string) {

    this.userMessage = question;

    this.sendMessage();
  }

  sendMessage() {

    if (!this.userMessage.trim()) return;

    const question = this.userMessage;

    this.messages.push({
      sender: 'user',
      text: question
    });

    this.userMessage = '';

    this.loading = true;

    this.http.post<any>(
  'https://vaagdevi-portfolio-backend.onrender.com/api/ai/chat',
  {
    message: question
  }
)
    .subscribe({

      next: (res) => {

        this.loading = false;

        this.messages.push({
          sender: 'bot',
          text: res.reply
        });

      },

      error: () => {

        this.loading = false;

        this.messages.push({
          sender: 'bot',
          text: 'Sorry, something went wrong.'
        });

      }

    });

  }

}