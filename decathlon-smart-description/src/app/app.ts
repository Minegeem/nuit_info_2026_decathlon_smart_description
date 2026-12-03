import { Component, inject } from '@angular/core';
import { SmartProductService } from './services/smart-product';
import { SportLevel } from './models/product.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly store = inject(SmartProductService);
  readonly levels: { id: SportLevel; label: string }[] = [
    { id: 'beginner', label: 'Débutant' },
    { id: 'regular', label: 'Pratiquant' },
    { id: 'expert', label: 'Expert' }
  ];
}
