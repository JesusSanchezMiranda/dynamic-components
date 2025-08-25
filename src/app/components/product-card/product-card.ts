import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {
  @Input() name: string = '';
  @Input() image: string = '';
  @Input() price: number = 0;
  @Output() addToCart = new EventEmitter<{ name: string, price: number }>();

  onAdd() {
    this.addToCart.emit({ name: this.name, price: this.price });
  }
}
