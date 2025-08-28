import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgbActiveModal, NgbAlert, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { User } from 'app/admin/user-management/user-management.model';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { CompteAssureurService } from '../service/compte-assureur.service';

@Component({
  selector: 'jhi-compte-assureur-change-password-dialog',
  templateUrl: './compte-assureur-change-password-dialog.component.html',
})
export class CompteAssureurChangePasswordDialogComponent {
  user?: User;
  confirmPassword?: string;
  doNotMatch?: string;
  error?: string;
  resetAccount: any;
  success?: string;
  modalRef?: NgbModalRef;
  eventManager: any;

  successMessage = '';
  typeMessage?: string;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;
  renderer: any;

  constructor(protected compteAssureurService: CompteAssureurService, public activeModal: NgbActiveModal, private elementRef: ElementRef) {}

  clear(): void {
    this.activeModal.dismiss('cancel');
  }

  ngOnInit(): void {
    this.initMessage();
    console.log('   ######################### ', this.user);
    this.resetAccount = {};
  }

  ngAfterViewInit(): void {
    if (this.elementRef.nativeElement.querySelector('#password') != null) {
      // this.renderer.invokeElementMethod(this.elementRef.nativeElement.querySelector('#password'), 'focus', []);
    }
  }

  finishReset(): void {
    this.doNotMatch = undefined;
    this.error = undefined;
    if (this.resetAccount.password !== this.confirmPassword) {
      this.doNotMatch = 'ERROR';
    } else {
      if (this.user?.email) {
        this.compteAssureurService.changePassword(this.user?.email, this.resetAccount.password).subscribe(
          () => {
            this.success = 'OK';
            console.log('Le mot de passe a été réinitialisé avec succès.');
            this.afficheMessage('Le mot de passe a été réinitialisé avec succès.', 'info');
            /*this.eventManager.broadcast({
                            name: 'userChangePassword',
                            content: 'Change password user'
                        });*/
            this.activeModal.dismiss(true);
          },
          () => {
            this.success = undefined;
            this.error = 'ERROR';
            console.log('ERROR');
          }
        );
      }
    }
  }
  initMessage(): void {
    this._success.subscribe(message => (this.successMessage = message));
    this._success.pipe(debounceTime(5000)).subscribe(() => {
      if (this.selfClosingAlert) {
        this.selfClosingAlert.close();
      }
    });
  }
  public afficheMessage(msg: string, typeMessage?: string): void {
    this.typeMessage = typeMessage;
    this._success.next(msg);
  }
}
/*
@Component({
    selector: 'jhi-personne-delete-user-popup',
    template: ''
})
export class PersonneChangePasswordPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ user }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PersonneChangePasswordDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.user = user;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    }
                );
            }, 0);
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}*/
