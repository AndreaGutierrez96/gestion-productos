import { Component, effect, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from 'primeng/button';
import { InputText } from 'primeng/inputtext';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [ReactiveFormsModule, InputText, Button],
  templateUrl: './category-form.component.html',
  styleUrl: './category-form.component.scss',
})
export class CategoryFormComponent {
  category = input<Category | null>(null);
  saved = output<{ nombre: string; descripcion: string }>();
  cancelled = output<void>();

  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
  });

  constructor() {
    effect(() => {
      const cat = this.category();
      if (cat) {
        this.form.setValue({ nombre: cat.nombre, descripcion: cat.descripcion });
      } else {
        this.form.reset();
      }
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.saved.emit(this.form.value as { nombre: string; descripcion: string });
    }
  }

  onCancel(): void {
    this.form.reset();
    this.cancelled.emit();
  }
}
