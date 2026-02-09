export interface ProyectsInfoModel {
    proyects: {
        proyectId: number;
        title: string;
        breifDescription?: string;
        description?: string;
        imageUrl?: string;
        projectUrl?: string;
        achivements?: string[];
        skills?: { name: string; level: number; icon?: string }[];
    }[];
}
