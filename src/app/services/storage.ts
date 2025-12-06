import { Injectable } from '@angular/core';
import { Portfolio } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private key = 'portfolio_versions_v1';

  loadAll(): Portfolio[] { 
    const raw = localStorage.getItem(this.key); 
    return raw ? JSON.parse(raw) : []; 
  }

  save(p: Portfolio) {
    const list = this.loadAll();
    if (!p.id) p.id = 'v_' + Math.random().toString(36).slice(2, 9);
    const idx = list.findIndex(x => x.id === p.id);
    if (idx === -1) list.unshift(p); else list[idx] = p;
    localStorage.setItem(this.key, JSON.stringify(list));
  }

  delete(id: string) {
    const list = this.loadAll().filter(x => x.id !== id);
    localStorage.setItem(this.key, JSON.stringify(list));
  }
}
