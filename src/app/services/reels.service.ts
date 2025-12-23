import { Injectable } from '@angular/core';

export interface Reel {
  id: string;
  filename: string;
  title: string;
  dateAdded: Date;
  active: boolean;
}

@Injectable({ providedIn: 'root' })
export class ReelsService {
  private readonly STORAGE_KEY = 'reels_data';

  getReels(): Reel[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  saveReels(reels: Reel[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(reels));
  }

  addReel(file: File, title: string): Reel {
    const reels = this.getReels();
    const newReel: Reel = {
      id: crypto.randomUUID(),
      filename: file.name,
      title: title,
      dateAdded: new Date(),
      active: true
    };
    reels.push(newReel);
    this.saveReels(reels);
    return newReel;
  }

  deleteReel(id: string) {
    const reels = this.getReels().filter(r => r.id !== id);
    this.saveReels(reels);
  }

  toggleActive(id: string) {
    const reels = this.getReels();
    const reel = reels.find(r => r.id === id);
    if (reel) {
      reel.active = !reel.active;
      this.saveReels(reels);
    }
  }

  reorder(reels: Reel[]) {
    this.saveReels(reels);
  }
}