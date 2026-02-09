export interface ExperienceInfoModel {
    experience: {
        company: string;
        companyUrl?: string;
        position: string;
        startDate: Date;
        endDate?: Date | "Actual";
        location: string;
        mode: "Presencial" | "Remoto" | "Hibrido";
        responsibilities: string[];
        achievements: string[];
    }[];
}