import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Photo } from '../models/photo.model';
import { Observable } from 'rxjs';

const BASE_API = 'https://localhost:5001/api/photos';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<Photo[]> {
    return this.http.get<Photo[]>(BASE_API);
  }

  get(id: number): Observable<Photo> {
    return this.http.get<Photo>(`${BASE_API}/${id}`);
  }

  create(formData: FormData): Observable<Photo> {
    return this.http.post<Photo>(BASE_API, formData);
  }

  update(photo: Photo): Observable<void> {
    return this.http.put<void>(`${BASE_API}/${photo.id}`, photo);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${BASE_API}/${id}`);
  }
}
