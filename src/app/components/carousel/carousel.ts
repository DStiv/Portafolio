import { ChangeDetectionStrategy, Component, computed, signal, HostListener, OnInit, inject, PLATFORM_ID, AfterViewInit, OnDestroy, ElementRef, ViewChild} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { UserInfo } from '../../core/services/user-info';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Carousel implements OnInit {
  @ViewChild('viewport', { static: true }) viewport!: ElementRef<HTMLElement>;
  private touchMoveHandler = (e: TouchEvent) => this.onTouchMove(e); ngAfterViewInit() { 
    this.viewport.nativeElement.addEventListener('touchmove', this.touchMoveHandler, { passive: true });
  }

  private platformId = inject(PLATFORM_ID);

  currentIndex = signal(3);
  itemsVisible = signal(3);

  isTransitioning = signal(true);

  isDragging = signal(false);
  dragOffset = signal(0);
  private startX = 0;

  displaySkills = computed(() => {
    const raw = this.userData.mockUserInfo().skills ?? [];
    if (raw.length === 0) return [];
    const startPadding = raw.slice(-3);
    const endPadding = raw.slice(0, 3);
    return [...startPadding, ...raw, ...endPadding];
  });
  
  constructor(public userData: UserInfo) { }

  ngOnDestroy() {
    this.viewport.nativeElement.removeEventListener('touchmove', this.touchMoveHandler);
  }

  onTouchMove(event: TouchEvent) {
    if (!this.isDragging()) return; const currentX = event.touches[0].clientX; const diff = currentX - this.startX; this.dragOffset.set(diff);
  }

  ngOnInit() {
    this.updateVisibleCount();
  }

  @HostListener('window:resize')
  onResize() {
    this.updateVisibleCount();
  }

  onTouchStart(event: TouchEvent) {
    this.startX = event.touches[0].clientX;
    this.isDragging.set(true);
    this.isTransitioning.set(false);
  }

  onTouchEnd() {
    this.isDragging.set(false);
    const threshold = 50;
    const moved = this.dragOffset();

    this.dragOffset.set(0);
    this.isTransitioning.set(true);

    if (moved < -threshold) {
      this.next();
    } else if (moved > threshold) {
      this.prev();
    } else {
    }
  }

  updateVisibleCount() {
    if (isPlatformBrowser(this.platformId)) {
      const width = window.innerWidth;
      if (width < 600) this.itemsVisible.set(1);
      else if (width < 900) this.itemsVisible.set(2);
      else this.itemsVisible.set(3);
    }
  }

  next() {
    this.isTransitioning.set(true);
    this.currentIndex.update(v => v + 1);
    this.handleBoundary();
  }

  prev() {
    this.isTransitioning.set(true);
    this.currentIndex.update(v => v - 1);
    this.handleBoundary();
  }

  handleBoundary() {
    const rawLength = this.userData.mockUserInfo().skills?.length ?? 0;
    setTimeout(() => {
      if (this.currentIndex() >= rawLength + 3) {
        this.isTransitioning.set(false);
        const diff = this.currentIndex() - (rawLength + 3);
        this.currentIndex.set(3 + diff);
      }
      if (this.currentIndex() <= 0) {
        this.isTransitioning.set(false);
        this.currentIndex.set(rawLength);
      }
    }, 400);
  }
}