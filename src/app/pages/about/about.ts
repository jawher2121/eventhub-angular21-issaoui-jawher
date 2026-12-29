import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';

@Component({
  selector: 'app-about',
  imports: [RouterLink, LucideArrowRight],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
