import { PercentPipe } from '@angular/common';
import { Component, inject, computed } from '@angular/core';
import { MatchService } from '../../services/match-service';
import { MIN_GAMES, best, worst, summary } from '../../models/stats';

@Component({
  selector: 'app-stats',
  imports: [PercentPipe],
  templateUrl: './stats.html',
  styleUrl: './stats.css',
})
export class Stats {
  private readonly matches = inject(MatchService).matches;
  protected readonly minGames = MIN_GAMES;
  protected readonly total = computed(() => this.matches().length);
  protected readonly wins = computed(() => this.matches().filter((m) => m.win).length);
  protected readonly losses = computed(() => this.total() - this.wins());
  protected readonly winRate = computed(() => (this.total() ? this.wins() / this.total() : 0));
  protected readonly bestChampions = computed(() => best(summary(this.matches(), (m) => m.champion)));
  protected readonly worstEnemies = computed(() => worst(summary(this.matches(), (m) => m.enemy)));
}
