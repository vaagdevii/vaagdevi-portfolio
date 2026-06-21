import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {

  scrollToAi() {

    const section =
      document.getElementById(
        'ai-assistant'
      );

    if (section) {

      section.scrollIntoView({

        behavior: 'smooth',

        block: 'start'

      });

    }

  }

}