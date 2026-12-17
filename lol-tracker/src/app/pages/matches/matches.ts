import { DatePipe } from '@angular/common';
import { Component, inject, signal, computed } from '@angular/core';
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

  protected readonly editing = signal<Match | null>(null);
  protected readonly search = signal('');

  protected readonly filtered = computed(() => {
    const query = this.search().trim().toLowerCase();
    const all = this.matchService.matches();
    if (!query) {
      return all;
    }
    return all.filter((m) => [m.champion, m.enemy, m.notes].some((field) => field.toLowerCase().includes(query)),
    );
  });

  protected onSearch(event: Event) {
    this.search.set((event.target as HTMLInputElement).value);
  }

  protected edit(match: Match) {
    this.editing.set(match);
    window.scrollTo({ top:0, behavior: "smooth" });
  }

  protected cancelEdit() {
    this.editing.set(null);
  }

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

  protected async save(data: Omit<Match, "id">) {
    const current = this.editing();
    try {
      this.error.set("");
      if(current?.id) {
        await this.matchService.update(current.id, data);
        this.editing.set(null);
      } else {
        await this.matchService.add(data);
      }
    } catch {
      this.error.set("A mentés nem sikerült. Próbáld újra.");
    }
  }

}