import { Component, inject, output, effect, input } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

import { CHAMPIONS } from '../../models/champion';
import { Match } from '../../models/match';

function championValidator(control: AbstractControl): ValidationErrors | null {
  return CHAMPIONS.includes(control.value) ? null : { unknownChampion: true }
}

function toLocalInput(time: number = Date.now()): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
}

function playedAtValidator(control: AbstractControl): ValidationErrors | null {
  const time = new Date(control.value).getTime();
    return Number.isNaN(time) || time > Date.now() ? { invalidDate: true } : null;
}

@Component({
  selector: 'app-match-form',
  imports: [ReactiveFormsModule],
  templateUrl: './match-form.html',
  styleUrl: './match-form.css',
})
export class MatchForm {
  private readonly fb = inject(FormBuilder);
  readonly saved = output<Omit<Match, 'id'>>();
  protected readonly champions = CHAMPIONS;
  readonly match = input<Match | null>(null);
  readonly cancelled = output<void>();

  protected readonly form = this.fb.nonNullable.group({
    champion: ['', championValidator],
    enemy: ['', championValidator],
    win: [true],
    notes: ['', Validators.maxLength(500)],
    playedAt: [toLocalInput(), playedAtValidator],
  });

  constructor() {
    effect(() => {
      const m = this.match();
      this.form.reset({
        champion: m?.champion ?? '',
        enemy: m?.enemy ?? '',
        win: m?.win ?? true,
        notes: m?.notes ?? '',
        playedAt: toLocalInput(m?.playedAt),
      });
    });
  }

  protected submit() {
    if(this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.saved.emit({
      champion: value.champion,
      enemy: value.enemy,
      win: value.win,
      notes: value.notes.trim(),
      playedAt: new Date(value.playedAt).getTime(),
    });
    this.form.reset({
      champion: '',
      enemy: '',
      win: true,
      notes: '',
      playedAt: toLocalInput(),
    });
  }
}
