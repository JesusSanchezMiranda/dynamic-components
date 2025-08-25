import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-price-summary',
  standalone: true,
  imports: [],
  templateUrl: './price-summary.html',
  styleUrl: './price-summary.scss'
})
export class PriceSummary {
  @Input() items: { name: string, price: number }[] = [];

  get subtotal() {
    return this.items.reduce((acc, item) => acc + item.price, 0);
  }

  get igv() {
    return +(this.subtotal * 0.18).toFixed(2);
  }

  get total() {
    return +(this.subtotal + this.igv).toFixed(2);
  }
}
