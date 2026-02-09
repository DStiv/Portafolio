import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
// This service manages the current view state of the application. It allows components to subscribe to view changes and update the view accordingly.
export class ViewService {
    private viewSource = new BehaviorSubject<string>('home');
    currentView = this.viewSource.asObservable();

    changeView(viewName: string) {
        this.viewSource.next(viewName);
    }
}