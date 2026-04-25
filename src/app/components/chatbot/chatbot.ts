import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
@Component({
  selector: 'app-chatbot',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css',
})
export class Chatbot {
    input = '';
  messages: any[] = [];
  isMinimized = false;

  intents = [
    {
      patterns: ["help", "support"],
      responses: [
        "Please fill the patient form to request help.",
        "Go to Patient section and submit your issue."
      ]
    },
    {
      patterns: ["volunteer", "join"],
      responses: [
        "Register in the volunteer section.",
        "Join us by filling the volunteer form."
      ]
    },
    {
      patterns: ["emergency", "urgent"],
      responses: [
        "Emergency cases are handled first.",
        "Please clearly mention emergency in your form."
      ]
    }
  ];

  send() {
    if (!this.input) return;

    const userMsg = this.input;

    this.messages.push({ type: 'User', text: userMsg });

    this.input = '';

    // Typing effect
    this.messages.push({ type: 'Bot', text: 'Typing...' });

    setTimeout(() => {
      this.messages.pop();

      const reply = this.getBotResponse(userMsg);

      this.messages.push({
        type: 'Bot',
        text: reply
      });
    }, 700);
  }

  toggleChat() {
    this.isMinimized = !this.isMinimized;
  }
  getBotResponse(input: string): string {
    input = input.toLowerCase();

    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const volunteers = JSON.parse(localStorage.getItem('volunteers') || '[]');

    // Greeting
    if (input.includes('hi') || input.includes('hello') || input.includes('hey')) {
      return "Hello! 👋 How can I assist you today?";
    }

    // Total patients
    if (input.includes('patients') || input.includes('how many patients')) {
      return `There are currently ${patients.length} registered patients.`;
    }

    // Volunteers count
    if (input.includes('volunteer')) {
      return `We have ${volunteers.length} volunteers available.`;
    }

    // Emergency help
    if (input.includes('emergency')) {
      return "🚑 Please contact nearest hospital immediately or register a request in patient form.";
    }

    // Suggest volunteer
    if (input.includes('who can help') || input.includes('assign')) {
      if (volunteers.length === 0) {
        return "No volunteers available right now.";
      }

      const v = volunteers[Math.floor(Math.random() * volunteers.length)];
      return `${v.name} can help you. Skill: ${v.skills}`;
    }

    // NGO info
    if (input.includes('what does ngo do')) {
      return "We connect patients with volunteers to provide help quickly and efficiently.";
    }

    // Default response
    return "I'm not sure about that. Try asking about patients, volunteers, or emergency help.";
  }
}
