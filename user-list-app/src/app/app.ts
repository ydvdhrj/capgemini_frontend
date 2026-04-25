import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  avatar: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users: User[] = [
    { id: 1, name: 'Ava Smith', email: 'ava.smith@example.com', role: 'Admin', avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: 2, name: 'Liam Johnson', email: 'liam.johnson@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: 3, name: 'Noah Williams', email: 'noah.williams@example.com', role: 'Editor', avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: 4, name: 'Oliver Brown', email: 'oliver.brown@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=4' },
    { id: 5, name: 'Elijah Jones', email: 'elijah.jones@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=5' },
    { id: 6, name: 'James Garcia', email: 'james.garcia@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=6' },
    { id: 7, name: 'William Miller', email: 'william.miller@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=7' },
    { id: 8, name: 'Benjamin Davis', email: 'benjamin.davis@example.com', role: 'Admin', avatar: 'https://i.pravatar.cc/150?u=8' },
    { id: 9, name: 'Lucas Rodriguez', email: 'lucas.rodriguez@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=9' },
    { id: 10, name: 'Henry Martinez', email: 'henry.martinez@example.com', role: 'Editor', avatar: 'https://i.pravatar.cc/150?u=10' },
    { id: 11, name: 'Alexander Hernandez', email: 'alexander.hernandez@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=11' },
    { id: 12, name: 'Mason Moore', email: 'mason.moore@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=12' },
    { id: 13, name: 'Michael Martin', email: 'michael.martin@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=13' },
    { id: 14, name: 'Ethan Jackson', email: 'ethan.jackson@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=14' },
    { id: 15, name: 'Daniel Lee', email: 'daniel.lee@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=15' },
    { id: 16, name: 'Jacob Perez', email: 'jacob.perez@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=16' },
    { id: 17, name: 'Logan Thompson', email: 'logan.thompson@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=17' },
    { id: 18, name: 'Jackson White', email: 'jackson.white@example.com', role: 'Editor', avatar: 'https://i.pravatar.cc/150?u=18' },
    { id: 19, name: 'Levi Harris', email: 'levi.harris@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=19' },
    { id: 20, name: 'Sebastian Sanchez', email: 'sebastian.sanchez@example.com', role: 'User', avatar: 'https://i.pravatar.cc/150?u=20' },
  ];

  searchQuery = signal('');
  currentPage = signal(1);
  itemsPerPage = 5;

  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      takeUntilDestroyed()
    ).subscribe((query) => {
      this.searchQuery.set(query);
      this.currentPage.set(1);
    });
  }

  filteredUsers = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.users.filter(user => 
      user.name.toLowerCase().includes(query) || 
      user.email.toLowerCase().includes(query)
    );
  });

  paginatedUsers = computed(() => {
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    return this.filteredUsers().slice(start, start + this.itemsPerPage);
  });

  totalPages = computed(() => {
    return Math.ceil(this.filteredUsers().length / this.itemsPerPage);
  });

  visiblePages = computed(() => {
    const current = this.currentPage();
    const total = this.totalPages();
    const pages = [];
    
    let start = Math.max(1, current - 1);
    let end = Math.min(total, start + 3);

    if (end - start < 3) {
      start = Math.max(1, end - 3);
    }

    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    return pages;
  });

  onSearch(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
        this.currentPage.set(page);
    }
  }
}
