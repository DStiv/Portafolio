import { Injectable, signal } from '@angular/core';
import { UserInfoModel } from '../models/userInfor';

@Injectable({
  providedIn: 'root',
})
// serivce to get user info, in this case is mock data but in the future can be replaced by an api call
export class UserInfo {

  mockUserInfo = signal<UserInfoModel>({
    name: 'name',
    lastName: 'lastName',
    email: 'email example',
    phoneNumber: 'phone number example',
    profession: 'profession example',
    aboutMe: 'introduction about me example',
    photo: 'example photo url',
    skills: [ //here in this section any technology can be added, the level is from 0 to 100 and the icon is the name of the technology with its extension, for example: angular.png
      { name: 'Python', level: 80, icon: 'python.png' },
      { name: 'PostgreSQL', level: 70, icon: 'postgresql.png' },
      { name: 'Angular', level: 60, icon: 'angular.png' },
      { name: 'TypeScript', level: 70, icon: 'typescript.png' },
      { name: 'PowerShell', level: 80, icon: 'powershell.png' },
      { name: 'Bash', level: 80, icon: 'bash.png' },
      { name: 'Active Directory', level: 80, icon: 'activedirectory.png' },
      { name: 'VMware', level: 70, icon: 'vmware.png' },
      { name: 'Windows Server', level: 80, icon: 'windowsServer.png' },
      { name: 'Networking', level: 70, icon: 'networking.png' },
    ],
    links: [
      { label: 'WhatsApp', url: 'example whatsapp url' },
      { label: 'LinkedIn', url: 'example linkedin url' },
      { label: 'GitHub', url: 'example github url' }
    ]
  });

  constructor() { }

}

