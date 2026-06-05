import { Component, input, output } from '@angular/core';
import { Button } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [TableModule, Button],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss',
})
export class CategoryListComponent {
  categories = input<Category[]>([]);
  editRequested = output<Category>();
  deleteRequested = output<Category>();

  onEdit(category: Category): void {
    this.editRequested.emit(category);
  }

  onDelete(category: Category): void {
    this.deleteRequested.emit(category);
  }
}
