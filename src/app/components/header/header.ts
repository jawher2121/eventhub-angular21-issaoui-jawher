import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideHeart } from '@lucide/angular';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, LucideHeart],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly favorites = inject(FavoritesService);
}
