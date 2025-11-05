import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PhotoService } from '../services/photo.service';
import { Photo } from '../models/photo.model';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  photos: Photo[] = [];
  search = '';

  constructor(private photoService: PhotoService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.photoService.getAll().subscribe({
      next: (data) => (this.photos = data),
      error: (err) => console.error(err)
    });
  }

  get filtered() {
    const s = this.search.trim().toLowerCase();
    if (!s) return this.photos;
    return this.photos.filter(p =>
      p.title.toLowerCase().includes(s) || p.photographer.toLowerCase().includes(s)
    );
  }
}
