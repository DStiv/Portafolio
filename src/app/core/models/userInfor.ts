export interface UserInfoModel {
    name: string;
    lastName: string;
    email: string;
    phoneNumber: number | string;
    photo?: string;
    address?: string;
    profession: string;
    aboutMe: string;
    links: { label: string; url: string }[];
    skills?: { name: string; level: number; icon: string }[];
}