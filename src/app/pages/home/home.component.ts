import { Component } from '@angular/core';

import { HeroComponent } from '../../sections/hero/hero.component';
import { AiAssistantComponent } from '../../sections/ai-assistant/ai-assistant.component';
import { WhatIBuildComponent } from '../../sections/what-i-build/what-i-build.component';
import { ProjectsComponent } from '../../sections/projects/projects.component';
import { SkillsComponent } from '../../sections/skills/skills.component';
import { ContactComponent } from '../../sections/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AiAssistantComponent,
    WhatIBuildComponent,
    ProjectsComponent,
    SkillsComponent,
    ContactComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {}