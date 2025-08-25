import { Component } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { PriceSummary } from '../price-summary/price-summary';
import { CardBadge } from '../card-badge/card-badge';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ProductCard,PriceSummary, CardBadge, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  products = [
  { name: 'Camiseta Manchester City', price: 50, image: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,e_sharpen:95,w_2000,h_2000/global/775075/01/mod01/fnd/PER/fmt/png/Camiseta-Manchester-City-local-para-hombre' },
  { name: 'Chimpunes future amarillos', price: 70, image: 'https://lykos.pe/cdn/shop/files/Future-Chimpunes-Amarillo-Negro1.jpg?v=1686762594&width=1946' },
  { name: 'Adidda balon de futbol UCL', price: 90, image: 'https://m.media-amazon.com/images/I/61Iqaz0D22L._UF1000,1000_QL80_.jpg' },
  { name: 'Medias largas de compresion', price: 30, image: 'https://plazavea.vteximg.com.br/arquivos/ids/28836971-418-418/imageUrl_2.jpg' },
  { name: 'Conjutno puma deportivo', price: 90, image: 'https://d3fvqmu2193zmz.cloudfront.net/items_2/uid_commerces.1/uid_items_2.FDC2SMWYW94S/1500x1500/64E546D168FC5-Conjunto-Buzo-Deportivo-Hombre-Poly-Suit-Cl.webp' }
];

  cart: { name: string, price: number }[] = [];

  addProductToCart(product: { name: string, price: number }) {
    this.cart.push(product);
  }

  clearCart() {
  this.cart = [];
}
}
