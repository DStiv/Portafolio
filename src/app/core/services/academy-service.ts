import { Injectable, signal } from '@angular/core';
import { AcademyInfo } from '../models/academyinfo';

@Injectable({
    providedIn: 'root',
})
// Service to manage academy information, including certifications and other courses.
export class AcademyService {
    mockAcademyInfo = signal<AcademyInfo>({
        certifications: [
            {
                title: 'example of certification 1',
                institution: 'Institución example 1',
                dateObtained: new Date('2026-06-15'),
                credentialUrl: 'example.com',
            },
        ],
        otherCourses: [
            {
                title: 'example of Course 1',
                institution: 'Institución example 2',
                dateObtained: new Date('2026-1-15'),
                credentialUrl: 'example.com',
            },
        ]
    });
}  
