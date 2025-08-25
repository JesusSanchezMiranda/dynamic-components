import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-card-badge',
  standalone: true,
  imports: [],
  templateUrl: './card-badge.html',
  styleUrl: './card-badge.scss'
})
export class CardBadge {
  @Input() count: number = 0;
   @Output() clearCart = new EventEmitter<void>();

  get label(): string {
    return this.count === 1 ? 'producto' : 'productos';
  }

  onClear() {
    this.clearCart.emit();
  }
}
