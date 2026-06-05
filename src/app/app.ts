import { Component, signal } from '@angular/core';
import { Product } from './models/product.model';
import { ProductFormComponent } from './product-form/product-form.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ConfirmDeleteModalComponent } from './confirm-delete-modal/confirm-delete-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductFormComponent, ProductListComponent, ConfirmDeleteModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  products = signal<Product[]>([]);
  selectedProduct = signal<Product | null>(null);

  onProductCreated(product: Product): void {
    this.products.update(list => [...list, product]);
  }

  onDeleteRequested(product: Product): void {
    this.selectedProduct.set(product);
  }

  onConfirmed(): void {
    const toDelete = this.selectedProduct();
    if (toDelete) {
      this.products.update(list => list.filter(p => p !== toDelete));
    }
    this.selectedProduct.set(null);
  }

  onCancelled(): void {
    this.selectedProduct.set(null);
  }
}
