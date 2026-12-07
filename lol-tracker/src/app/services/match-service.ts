import { inject, Injectable } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Auth, authState } from '@angular/fire/auth';
import { Firestore, addDoc, collection, collectionData, deleteDoc, doc, orderBy, query, updateDoc } from '@angular/fire/firestore';

import { Observable, of, switchMap } from 'rxjs';
import { Match } from '../models/match';

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private readonly firestore = inject(Firestore);
  private readonly auth = inject(Auth);

  readonly matches = toSignal(
    authState(this.auth).pipe(
      switchMap((user) => {
        if (!user) {
          return of([] as Match[]);
        }
        const ref = collection(this.firestore, `users/${user.uid}/matches`);
        const q = query(ref, orderBy('playedAt', 'desc'));
        return collectionData(q, { idField: 'id' }) as Observable<Match[]>;
      }),
    ),
    { initialValue: [] as Match[] },
  );

  private matchesPath(): string {
    const uid = this.auth.currentUser?.uid;
    if(!uid) {
      throw new Error("Nincs bejelentkezett felhasználó.");
    }
      return `users/${uid}/matches`;
  }

  add(match: Omit<Match, 'id'>) {
    return addDoc(collection(this.firestore, this.matchesPath()), match);
  }

  update(id:string, changes: Partial<Omit<Match, 'id' >>) {
    return updateDoc(doc(this.firestore, `${this.matchesPath()}/${id}`), changes);
  }

  remove(id: string) {
    return deleteDoc(doc(this.firestore, `${this.matchesPath()}/${id}`));
  }
}
