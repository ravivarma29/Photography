import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PhotoService } from '../services/photo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {
  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(150)]],
    photographer: ['', [Validators.required, Validators.maxLength(100)]],
    image: [null, [Validators.required]]
  });

  previewUrl: string | ArrayBuffer | null = null;
  uploading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private photoService: PhotoService,
    private router: Router
  ) {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.error = 'Only image files are allowed.';
      this.form.patchValue({ image: null });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.error = 'Max image size is 5MB.';
      this.form.patchValue({ image: null });
      return;
    }

    this.error = null;
    this.form.patchValue({ image: file });

    const reader = new FileReader();
    reader.onload = () => (this.previewUrl = reader.result);
    reader.readAsDataURL(file);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.uploading = true;
    const formData = new FormData();
    formData.append('Title', this.form.value.title!);
    formData.append('Photographer', this.form.value.photographer!);
    formData.append('Image', this.form.value.image!);

    this.photoService.create(formData).subscribe({
      next: () => {
        this.uploading = false;
        this.form.reset();
        this.previewUrl = null;
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        this.uploading = false;
        this.error = err?.error?.message || err?.message || 'Upload failed';
      }
    });
  }
}
