import { Injectable, signal, computed } from '@angular/core';
import { SMART_PRODUCTS } from '../data/product.data';
import { SmartProduct, SportLevel, ProductReview } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class SmartProductService {
  readonly products = signal<SmartProduct[]>(SMART_PRODUCTS);
  readonly selectedProductId = signal<string>(SMART_PRODUCTS[0].id);
  readonly userLevel = signal<SportLevel>('beginner');
  readonly cleanReadingMode = signal<boolean>(false);

  readonly currentProduct = computed<SmartProduct>(() => {
    return (
      this.products().find((p) => p.id === this.selectedProductId()) ??
      this.products()[0]
    );
  });

  readonly adaptedPitch = computed<string>(() => {
    return this.currentProduct().shortPitch[this.userLevel()];
  });

  readonly sortedReviews = computed<ProductReview[]>(() => {
    const level = this.userLevel();
    const reviews = [...this.currentProduct().reviews];
    // Place en priorité les avis correspondant au niveau choisi
    return reviews.sort((a, b) => {
      const aMatch = a.level === level ? 0 : 1;
      const bMatch = b.level === level ? 0 : 1;
      return aMatch - bMatch;
    });
  });

  selectProduct(id: string): void {
    this.selectedProductId.set(id);
  }

  setUserLevel(level: SportLevel): void {
    this.userLevel.set(level);
  }

  toggleCleanReading(): void {
    this.cleanReadingMode.update((v) => !v);
  }
}
