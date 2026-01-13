import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  getUser(id: number) {
    throw new Error('Method not implemented.');
  }
  private apiURL = 'https://jsonplaceholder.typicode.com/users';

  loading$ = new BehaviorSubject<boolean>(false);
  error$ = new BehaviorSubject<string | null>(null);

  constructor(private http: HttpClient) { }

  getUsers() {
    this.loading$.next(true);
    this.error$.next(null);

    return this.http.get<any[]>(this.apiURL).pipe(
      catchError(() => {
        this.error$.next('Failed to load users')
        this.loading$.next(false);
        return of ([]);
      })
    );
  }

  getUserById(id: number) {
    return this.http.get<any>(`${this.apiURL}/${id}`)
  }
}
