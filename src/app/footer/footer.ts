import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  // Année affichée automatiquement dans le copyright
  year = new Date().getFullYear();
}