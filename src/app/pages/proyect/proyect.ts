import { Component, computed, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router'; // 1. Import Router
import { ProyectsInfo } from '../../core/services/proyecs-info';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-proyect',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './proyect.html',
  styleUrl: './proyect.scss',
})
export class Proyect {
  
  id = input.required<string>();
  
  private proyectsService = inject(ProyectsInfo);
  private router = inject(Router); 

  proyect = computed(() => {
    return this.proyectsService.mockProyectsInfo().proyects
      .find(p => p.proyectId === Number(this.id()));
  });

  constructor() {
    effect(() => {
      const project = this.proyect();

      if (!project) {
        this.router.navigate(['/']); 
      }
    });
  }
}