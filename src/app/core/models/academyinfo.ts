export interface certificactionModel {
    title: string;
    institution: string;
    dateObtained: Date;
    credentialUrl?: string;
}

export interface AcademyInfo {
    certifications: certificactionModel[];
    otherCourses?: certificactionModel[];
}