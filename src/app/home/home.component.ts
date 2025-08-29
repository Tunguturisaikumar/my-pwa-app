import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  messages: string[] = [];

  addMessage() {
    this.messages.push("Hello! This message will stay even offline.");
  }
}
