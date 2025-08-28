import { Injectable } from '@angular/core';
import { IMenuDto } from 'app/shared/model/menuDto';
import { UserInfos } from 'app/shared/model/userInfos';
import { SessionStorageService } from 'ngx-webstorage';
import { Structure } from 'app/shared/model/structure.model';
import { ILocalite } from 'app/shared/model/localite.model';
@Injectable({ providedIn: 'root' })
export class StateStorageService {
  private previousUrlKey = 'previousUrl';

  constructor(private $sessionStorage: SessionStorageService) {}

  storeUrl(url: string): void {
    this.$sessionStorage.store(this.previousUrlKey, url);
  }

  getUrl(): string | null {
    return this.$sessionStorage.retrieve(this.previousUrlKey) as string | null;
  }

  clearUrl(): void {
    this.$sessionStorage.clear(this.previousUrlKey);
  }

  storeUserInfos(userInfos: string): void {
    this.$sessionStorage.store('userInfos', userInfos);
  }

  getUserInfos(): UserInfos {
    const obj: UserInfos = JSON.parse(this.$sessionStorage.retrieve('userInfos'));
    return obj;
  }

  storeMenuInfos(menuInfos: IMenuDto[] | undefined | null): void {
    this.$sessionStorage.store('menuInfos', menuInfos);
  }

  getMenuInfos(): IMenuDto[] {
    const obj: IMenuDto[] = this.$sessionStorage.retrieve('menuInfos');
    return obj;
  }
  getUserInfosPersonnel(): Structure {
    const obj: Structure = JSON.parse(this.$sessionStorage.retrieve('structure'));
    return obj;
  }
}
