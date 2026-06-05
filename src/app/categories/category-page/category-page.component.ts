import { Component, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Category } from '../../models/category.model';
import { CategoryFormComponent } from '../category-form/category-form.component';
import { CategoryListComponent } from '../category-list/category-list.component';

@Component({
  selector: 'app-category-page',
  standalone: true,
  imports: [CategoryFormComponent, CategoryListComponent, Button],
  templateUrl: './category-page.component.html',
  styleUrl: './category-page.component.scss',
})
export class CategoryPageComponent {
  categories = signal<Category[]>([]);
  selectedCategory = signal<Category | null>(null);
  showForm = signal(false);
  pendingDelete = signal<Category | null>(null);

  private nextId = 1;

  onNew(): void {
    this.selectedCategory.set(null);
    this.pendingDelete.set(null);
    this.showForm.set(true);
  }

  onEditRequested(category: Category): void {
    this.pendingDelete.set(null);
    this.selectedCategory.set(category);
    this.showForm.set(true);
  }

  onDeleteRequested(category: Category): void {
    this.showForm.set(false);
    this.pendingDelete.set(category);
  }

  confirmDelete(): void {
    const cat = this.pendingDelete();
    if (cat) {
      this.categories.update(list => list.filter(c => c.id !== cat.id));
    }
    this.pendingDelete.set(null);
  }

  cancelDelete(): void {
    this.pendingDelete.set(null);
  }

  onSaved(data: { nombre: string; descripcion: string }): void {
    const editing = this.selectedCategory();
    if (editing) {
      this.categories.update(list =>
        list.map(c => (c.id === editing.id ? { ...data, id: editing.id } : c)),
      );
    } else {
      this.categories.update(list => [...list, { ...data, id: this.nextId++ }]);
    }
    this.showForm.set(false);
    this.selectedCategory.set(null);
  }

  onCancelled(): void {
    this.showForm.set(false);
    this.selectedCategory.set(null);
  }
}
