import { computed, Injectable, signal } from '@angular/core';
import { ProyectsInfoModel } from '../models/proyectsinfo';

@Injectable({
    providedIn: 'root',
})
// service to manage the proyects info, this info is used in the proyects section of the portfolio
export class ProyectsInfo {
    mockProyectsInfo = signal<ProyectsInfoModel>({
        proyects: [
            {
                proyectId: 1,
                title: "example project",
                breifDescription: "example of a project",
                description: "example of a project",
                imageUrl: "example-project.jpg",
                projectUrl: "example.com",
                achivements: ["example of a project", "example of a project"],
                skills: [
                    { name: 'Skill 1 ', level: 80 },
                    { name: 'skill 2', level: 70},
                  ],
            },
        ]
    });

    constructor() { }
}





