import { Component } from '@angular/core';
import { Suggestion } from '../../models/suggestion';

@Component({
  selector: 'app-list-suggestion',
  templateUrl: './list-suggestion.component.html',
  styleUrl: './list-suggestion.component.css'
})
export class ListSuggestionComponent {
  searchTerm: string = '';
  favorites: number[] = [];

  suggestions: Suggestion[] = [
    {
      id: 1,
      title: 'Organiser une journée team building',
      description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.',
      category: 'Événements',
      date: new Date('2025-01-20'),
      status: 'acceptee'
    },
    {
      id: 2,
      title: 'Améliorer le système de réservation',
      description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.',
      category: 'Technologie',
      date: new Date('2025-01-15'),
      status: 'refusee'
    },
    {
      id: 3,
      title: 'Créer un système de récompenses',
      description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.',
      category: 'Ressources Humaines',
      date: new Date('2025-01-25'),
      status: 'refusee'
    },
    {
      id: 4,
      title: 'Moderniser l\'interface utilisateur',
      description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.',
      category: 'Technologie',
      date: new Date('2025-01-30'),
      status: 'en_attente'
    },
    {
      id: 5,
      title: 'Formation à la sécurité informatique',
      description: 'Organisation d\'une formation sur les bonnes pratiques de sécurité informatique pour tous les employés.',
      category: 'Formation',
      date: new Date('2025-02-05'),
      status: 'acceptee'
    }
  ];

  // Add likes property to track likes for each suggestion
  likes: { [key: number]: number } = {};

  constructor() {
    // Initialize likes to 0 for all suggestions
    this.suggestions.forEach(suggestion => {
      this.likes[suggestion.id] = 0;
    });
    // Set initial likes for the first suggestion
    this.likes[1] = 12;
  }

  get filteredSuggestions(): Suggestion[] {
    if (!this.searchTerm) {
      return this.suggestions;
    }
    const term = this.searchTerm.toLowerCase();
    return this.suggestions.filter(suggestion =>
      suggestion.title.toLowerCase().includes(term) ||
      suggestion.category.toLowerCase().includes(term)
    );
  }

  onLike(suggestionId: number): void {
    if (this.likes[suggestionId] === undefined) {
      this.likes[suggestionId] = 0;
    }
    this.likes[suggestionId]++;
  }

  onAddToFavorites(suggestionId: number): void {
    if (!this.favorites.includes(suggestionId)) {
      this.favorites.push(suggestionId);
    }
  }

  isFavorite(suggestionId: number): boolean {
    return this.favorites.includes(suggestionId);
  }

  getStatusLabel(status: string): string {
    const statusMap: { [key: string]: string } = {
      'acceptee': 'ACCEPTÉE',
      'refusee': 'REFUSÉE',
      'en_attente': 'EN ATTENTE'
    };
    return statusMap[status] || status.toUpperCase();
  }

  getStatusClass(status: string): string {
    const classMap: { [key: string]: string } = {
      'acceptee': 'status-accepted',
      'refusee': 'status-refused',
      'en_attente': 'status-pending'
    };
    return classMap[status] || '';
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }
}
