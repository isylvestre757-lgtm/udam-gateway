import { Component, ViewChild, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from 'app/login/login.service';
import { AccountService } from 'app/core/auth/account.service';
// import { NgxSpinnerService } from 'ngx-spinner';

import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { IUserInfos, UserInfos } from 'app/shared/model/userInfos';
import { Account } from 'app/core/auth/account.model';
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { SERVICE_APPLICATION } from 'app/app.constants';
// import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'jhi-login',
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit, AfterViewInit {
  @ViewChild('username', { static: false })
  username?: ElementRef;

  authenticationError = false;

  applicationAutorizationError = false;
  password?: string;
  rememberMe = false;
  credentials: any;

  account?: Account;
  modalRef?: NgbModalRef;
  userInfos: UserInfos | undefined | null;

  loginForm = this.fb.group({
    username: [null, [Validators.required]],
    password: [null, [Validators.required]],
    rememberMe: [false],
  });

  constructor(
    private authServerProvider: AuthServerProvider,
    private accountService: AccountService,
    //   private eventManager: JhiEventManager,
    private stateStorageService: StateStorageService,
    // private spinner: NgxSpinnerService,
    private loginService: LoginService,
    private router: Router,
    private fb: FormBuilder //    private spinner: NgxSpinnerService
  ) {}

  ngOnInit(): void {
    // if already authenticated then navigate to home page

    this.accountService.identity().subscribe(() => {
      if (this.accountService.isAuthenticated()) {
        //this.router.navigate(['/dashbord']);
        this.router.navigate(['']);
      }
    });
  }

  ngAfterViewInit(): void {
    if (this.username) {
      this.username.nativeElement.focus();
    }
  }

  login(): void {
    // this.spinner.show();
    this.loginService
      .login({
        username: this.loginForm.get('username')!.value,
        password: this.loginForm.get('password')!.value,
        rememberMe: this.loginForm.get('rememberMe')!.value,
      })
      .subscribe(
        () => {
          this.authenticationError = false;
          if (!this.router.getCurrentNavigation()) {
            // There were no routing during login (eg from navigationToStoredUrl)
            const login: string = this.loginForm.get('username')!.value;
            this.afficheMenu(login);
            // this.router.navigate(['']);
            // this.spinner.hide();
          }
        },
        () => (this.authenticationError = true)
      );
  }

  afficheMenu(username: string | undefined | null): void {
    this.authServerProvider.getAffectationByUsername(username !== undefined && username !== null ? username : '').subscribe(
      (res: HttpResponse<IUserInfos>) => {
        this.userInfos = res.body;
        console.log(this.userInfos);
        this.storeUserInfos(this.userInfos);

        if (this.userInfos?.application === undefined) {
          this.loginService.logout();
          this.applicationAutorizationError = true;
        } else {
          if (this.userInfos.application === SERVICE_APPLICATION) {
            this.applicationAutorizationError = false;
            //console.log("this.userInfos",this.userInfos.codeTypeStructure)
            if (username !== undefined && username !== null) {
              this.loginService.getMenu(username);
            }
            if (this.userInfos.codeTypeStructure === 'AUDAM') {
              this.router.navigate(['/dashbord']);
            }
            if (this.userInfos !== null && this.userInfos !== undefined && this.userInfos.codeRoleMetier === 'ASSUREURCSU') {
              this.router.navigate(['/dashbord/niveau-central']);
            }
            if (this.userInfos !== null && this.userInfos !== undefined && this.userInfos.codeRoleMetier === 'SR') {
              this.router.navigate(['/dashbord/sr']);
            }
            if (username !== undefined && username !== null && this.userInfos.codeRoleMetier === 'GESTUDAM') {
              this.loginService.getMenu(username);
              this.router.navigate(['/dashbord/gestionnaire']);
            }
          } else {
            this.loginService.logout();
            this.applicationAutorizationError = true;
          }
        }

        // this.spinner.hide();
      },
      (res: HttpErrorResponse) => {
        // this.spinner.hide();
        res.error;
        this.applicationAutorizationError = true;
      }
    );
  }

  storeUserInfos(userInfos: UserInfos | undefined | null): void {
    const userConnect = JSON.stringify(userInfos);
    this.stateStorageService.storeUserInfos(userConnect);
  }
}
