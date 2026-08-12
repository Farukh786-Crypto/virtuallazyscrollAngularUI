import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Postadd } from '../../services/postadd';

@Component({
  selector: 'app-add-content',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-content.html',
  styleUrl: './add-content.scss',
})
export class AddContent {
  private fb = inject(FormBuilder);
  private contentService = inject(Postadd);

  addForm = this.fb.group({
    displayName: ['', Validators.required],
    country: ['', Validators.required],
    conflictZone: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(3)]],
    consent: [false, Validators.requiredTrue]
  })


  onSubmit(): void {
    debugger
    if (this.addForm.invalid) {
      this.addForm.markAllAsTouched();
      return;
    }

    const formData = this.addForm.getRawValue();

    this.contentService.passToFunction(formData).subscribe({

      next: (res: any) => {
        console.log('Azure Function Response:', res);
      },

      error: (err: any) => {
        console.error('Azure Function Error:', err);
      },

      complete: () => {
        console.log('Request completed!!');
      }

    });

    console.log('Form Data:', formData);
  }
}
