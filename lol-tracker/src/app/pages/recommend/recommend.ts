import { PercentPipe } from '@angular/common';
import { Component, inject, signal, computed } from '@angular/core';
import { MatchService } from '../../services/match-service';
import { CHAMPIONS } from '../../models/champion';
import { recommend } from '../../models/stats';

@Component({
  selector: 'app-recommend',
  imports: [PercentPipe],
  templateUrl: './recommend.html',
  styleUrl: './recommend.css',
})
export class Recommend {
  private readonly matches = inject(MatchService).matches;
  protected readonly champions = CHAMPIONS;

  protected readonly query = signal('');
  protected readonly enemy = computed(() => CHAMPIONS.find((c) => c.toLowerCase() === this.query().trim().toLowerCase()) ?? null,);

  protected readonly gamesAgainst = computed(() => this.matches().filter((m) => m.enemy === this.enemy()).length,);

  protected readonly results = computed(() => {
    const enemy = this.enemy();
    return enemy ? recommend(this.matches(), enemy) : [];
  });

  protected onInput(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
