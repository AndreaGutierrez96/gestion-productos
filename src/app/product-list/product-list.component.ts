import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { Button } from 'primeng/button';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [TableModule, Button, CurrencyPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent {
  products = input<Product[]>([]);
  deleteRequested = output<Product>();

  onDelete(product: Product): void {
    this.deleteRequested.emit(product);
  }
}
