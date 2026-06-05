import { Component, computed, input, output } from '@angular/core';
import { Dialog } from 'primeng/dialog';
import { Button } from 'primeng/button';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-confirm-delete-modal',
  standalone: true,
  imports: [Dialog, Button],
  templateUrl: './confirm-delete-modal.component.html',
  styleUrl: './confirm-delete-modal.component.scss',
})
export class ConfirmDeleteModalComponent {
  product = input<Product | null>(null);
  confirmed = output<void>();
  cancelled = output<void>();

  protected visible = computed(() => this.product() !== null);

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
