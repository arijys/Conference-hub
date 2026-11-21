import { Component } from '@angular/core';
import { DatePipe, registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { Conference } from '../models/conference';

// Permet d'afficher les dates en français (ex : « samedi 5 décembre 2026 »)
registerLocaleData(localeFr);

@Component({
  selector: 'app-home',
  imports: [DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // Liste statique des conférences
  conferences: Conference[] = [
    {
      id: 1,
      picture: 'https://picsum.photos/seed/angular-summit/600/400',
      title: 'Angular Summit 2026',
      date: new Date('2026-12-05T09:00:00'),
      address: 'Palais des Congrès, Cotonou, Bénin',
      available_Places: 120
    },
    {
      id: 2,
      picture: 'https://picsum.photos/seed/web-mobile/600/400',
      title: 'Web & Mobile Dev Days',
      date: new Date('2026-12-12T10:00:00'),
      address: 'Centre de conférences, Dakar, Sénégal',
      available_Places: 15
    },
    {
      id: 3,
      picture: 'https://picsum.photos/seed/ia-data/600/400',
      title: 'IA & Data Science Forum',
      date: new Date('2027-01-23T09:30:00'),
      address: 'Plateau, Abidjan, Côte d\'Ivoire',
      available_Places: 80
    },
    {
      id: 4,
      picture: 'https://picsum.photos/seed/cloud-devops/600/400',
      title: 'Cloud & DevOps Meetup',
      date: new Date('2027-02-06T14:00:00'),
      address: 'Bonanjo, Douala, Cameroun',
      available_Places: 0
    },
    {
      id: 5,
      picture: 'https://picsum.photos/seed/cyber-connect/600/400',
      title: 'Cybersécurité Connect',
      date: new Date('2027-03-13T09:00:00'),
      address: 'Boulevard du 13 Janvier, Lomé, Togo',
      available_Places: 45
    },
    {
      id: 6,
      picture: 'https://picsum.photos/seed/women-tech/600/400',
      title: 'Women in Tech',
      date: new Date('2027-04-10T10:00:00'),
      address: 'Cité de la Culture, Tunis, Tunisie',
      available_Places: 8
    }
  ];
}