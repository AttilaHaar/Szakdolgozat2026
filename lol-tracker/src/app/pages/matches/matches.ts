import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatchForm } from '../../components/match-form/match-form';
import { Match } from '../../models/match';
import { MatchService } from '../../services/match-service';

@Component({
  selector: 'app-matches',
  imports: [MatchForm, DatePipe],
  templateUrl: './matches.html',
  styleUrl: './matches.css',
})
export class Matches {
  protected readonly matchService = inject(MatchService);
  protected readonly error = signal('');

  protected async add(match: Omit<Match, 'id'>) {
    try {
      this.error.set('');
      await this.matchService.add(match);
    } catch {
      this.error.set('A mentés nem sikerült. Próbáld újra.');
    }
  }

  protected async remove(match: Match) {
    if (!match.id || !confirm('Biztosan törlöd ezt a meccset?')) {
      return;
    }
    try {
      this.error.set('');
      await this.matchService.remove(match.id);
    } catch {
      this.error.set('A törlés nem sikerült. Próbáld újra.');
    }
  }
}