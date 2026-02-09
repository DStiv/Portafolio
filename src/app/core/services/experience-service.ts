import { Injectable, signal } from "@angular/core";
import { ExperienceInfoModel } from "../models/experienceinfo";

@Injectable({
    providedIn: "root",
})
// Service to manage experience information, providing a mock experience data structure for use in the application. This service can be expanded in the future to include methods for fetching real experience data from an API or other data source.
export class ExperienceService {
    mockExperienceInfo = signal<ExperienceInfoModel>({
        experience: [
            {
                company: "example company",
                companyUrl: "https://www.examplecompany.com",
                position: "example position",
                startDate: new Date("2025-4-01"),
                endDate: new Date("2025-7-01"), //check ExperienceInfoModel
                location: "example city",
                mode: "Remoto", //check ExperienceInfoModel
                responsibilities: [
                    "example responsibility 1",
                ],
                achievements: [
                    "example achievement 1",
                ]
            },
        ]
    });
    constructor() { }
}