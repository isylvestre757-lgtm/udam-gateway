import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbAlert, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { IUser } from 'app/admin/user-management/user-management.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { AssureurService } from 'app/entities/assureur/service/assureur.service';
import { UserService } from 'app/entities/user/user.service';
import { ICategorie } from 'app/shared/model/categorie.model';
import { IPersonne } from 'app/shared/model/personne.model';
import { IRole } from 'app/shared/model/role.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { UserDTO } from 'app/shared/model/userDTO.model';
import { IUserInfos } from 'app/shared/model/userInfos';
import { Observable, Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { CompteAssureurDeleteUserDialogComponent } from '../delete/compte-assureur-delete-user-dialog.component';
import { CompteAssureurService } from '../service/compte-assureur.service';
import { CompteAssureurChangePasswordDialogComponent } from '../traitement/compte-assureur-change-password-dialog.component';

@Component({
  selector: 'jhi-compte-assureur-adduser',
  templateUrl: './compte-assureur-adduser.component.html',
  styleUrls: ['./compte-assureur-adduser.component.scss'],
})
export class CompteAssureurAdduserComponent implements OnInit {
  personne?: IPersonne;
  isSaving?: boolean;
  isUpdate?: boolean;
  structures?: IStructure[];
  structuresTypestructure?: IStructure[];
  typestructures?: ITypeStructure[];
  typestructuresCategorie?: ITypeStructure[];
  categories?: ICategorie[];
  authorities?: any[];
  v_login?: string;
  v_email?: string;
  v_structure?: string;
  v_structureId?: number;
  v_typestructure?: number;
  v_categorie?: number;
  v_role?: string;
  user?: UserDTO;
  nb_comptes?: number;

  role?: IRole;
  roles?: IRole[];
  rolesTypestructure?: IRole[];
  comptes?: IUser[];
  id_structure_connect?: number;
  ngbModalRef?: NgbModalRef;
  ngbModalRefDelete?: NgbModalRef;

  userToChangePwd?: IUser;

  eventSubscriber?: Subscription;
  compteStructureId?: number;
  structurePersonne!: IStructure;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;
  eventManager: any;

  constructor(
    protected compteAssureurService: CompteAssureurService,
    private userService: UserService,
    protected activatedRoute: ActivatedRoute,
    private router: Router,
    private stateStorageService: StateStorageService,
    private modalService: NgbModal,
    private assureurService: AssureurService
  ) {}

  ngOnInit(): void {
    this.isSaving = false;
    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; // ID Structure à afficher

    this.activatedRoute.data.subscribe(({ personne }) => {
      this.personne = personne;
    });
    this.loadAll();
    this.reinitForm();
  }

  loadAll(): void {
    this.compteAssureurService.queryStructure({ structureId: this.id_structure_connect }).subscribe(
      (res: HttpResponse<IStructure[]>) => {
        if (res.body) {
          this.structures = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    this.compteAssureurService.queryTypeStructure({ structureId: this.id_structure_connect }).subscribe(
      (res: HttpResponse<ITypeStructure[]>) => {
        if (res.body) {
          this.typestructures = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
    this.compteAssureurService.queryAssureurCategorie().subscribe(
      (res: HttpResponse<ICategorie[]>) => {
        if (res.body) {
          this.categories = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    this.compteAssureurService.queryRole().subscribe(
      (res: HttpResponse<IRole[]>) => {
        if (res.body) {
          this.roles = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );

    if (this.personne?.id) {
      this.compteAssureurService.getNbreUserByPersonne(this.personne?.id).subscribe(
        (res: HttpResponse<number>) => {
          if (res.body) {
            this.nb_comptes = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }

    if (this.personne?.id) {
      this.compteAssureurService.getListAffectationsByPersonne(this.personne?.id).subscribe(
        (res: HttpResponse<IUserInfos[]>) => {
          if (res.body) {
            this.comptes = res.body;
            if (this.comptes.length === 0) {
              this.comptes = undefined;
            }
            res.body.forEach(element => {
              this.compteStructureId = element.idStructure;
              this.v_structure = element.codeStructure;
              this.getStruct(this.v_structure);
            });
            console.log('****', this.compteStructureId);
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    }
  }

  previousState(): void {
    window.history.back();
  }

  refreshState(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };

    const currentUrl = this.router.url + '?';

    this.router.navigateByUrl(currentUrl).then(() => {
      this.router.navigated = false;
      this.router.navigate([this.router.url]);
    });
  }

  editUser(compte: any): void {
    console.log('Compte à modifier', compte);
    this.isUpdate = true;
    this.v_login = compte.login;
    this.v_email = compte.email;
    this.v_categorie = compte.idCategorieStructure;
    this.v_typestructure = compte.idTypeStructure;
    this.v_structure = compte.codeStructure;
    this.v_role = compte.codeRoleMetier;
    console.log('this.v_categorie', this.v_categorie);
    console.log('this.v_typestructure', this.v_typestructure);
    console.log('this.v_structure', this.v_structure);
    console.log('this.v_role', this.v_role);
    this.getTypestructuresCategorie(this.v_categorie);
    this.getStructuresTypestructure(this.v_typestructure);
  }

  reinitForm(): void {
    this.isUpdate = false;
    this.v_login = '';
    this.v_email = '';
    this.v_categorie = undefined;
    this.v_typestructure = undefined;
    this.v_structure = undefined;
    this.v_role = undefined;
    this.typestructuresCategorie = [];
    this.structuresTypestructure = [];
    this.rolesTypestructure = [];
  }

  getTypestructuresCategorie(id: number | undefined): void {
    console.log('id a recherché', id);
    console.log('this.typestructures', this.typestructures);
    this.typestructuresCategorie = this.typestructures?.filter(typestructure => typestructure?.categorie?.id === id);

    console.log('this.typestructuresCategorie', this.typestructuresCategorie);
  }

  getStructuresTypestructure(id: number | undefined): void {
    // Filtrer Structures
    console.log('id structuresTypestructure a recherché', id);
    this.structuresTypestructure = this.structures?.filter(structure => structure?.type?.id === id);
    console.log('structuresTypestructure', this.structuresTypestructure);
    // Filtrer Roles
    this.compteAssureurService.queryRoles({ idTypeStructure: id }).subscribe(
      (res: HttpResponse<IRole[]>) => {
        if (res.body) {
          this.rolesTypestructure = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }
  getStruct(vstruct: any): void {
    console.log(vstruct);
    if (vstruct != null) {
      this.assureurService.findStructuresByCode(vstruct).subscribe((res: HttpResponse<IStructure>) => {
        if (res.body) {
          this.structurePersonne = res.body;
          this.v_structureId = res.body.id;
          console.log('struId', this.v_structureId);
        }
      });
    }
  }

  changePasseword(v_login: any): void {
    this.userService.getUserByLogin(v_login).subscribe(
      (res: HttpResponse<IUser>) => {
        if (res.body) {
          this.userToChangePwd = res.body;
          this.ngbModalRef = this.modalService.open(CompteAssureurChangePasswordDialogComponent as Component, {
            size: 'lg',
            backdrop: 'static',
            centered: true,
          });
          this.ngbModalRef.componentInstance.user = this.userToChangePwd;
          this.ngbModalRef.result.then(
            result => {
              this.ngbModalRef = undefined;
            },
            reason => {
              this.ngbModalRef = undefined;
            }
          );
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  }

  deleteUser(compte: any): void {
    console.log('compte= ', compte);
    this.ngbModalRefDelete = this.modalService.open(CompteAssureurDeleteUserDialogComponent as Component, {
      size: 'lg',
      backdrop: 'static',
      centered: true,
    });
    this.ngbModalRefDelete.componentInstance.compte = compte;
    this.ngbModalRefDelete.componentInstance.personne = this.personne;
    this.refreshState();
    this.ngbModalRefDelete.result.then(
      result => {
        this.refreshState();
        this.ngbModalRefDelete = undefined;
      },
      reason => {
        this.refreshState();
        this.ngbModalRefDelete = undefined;
      }
    );

    this.ngbModalRefDelete;
  }

  registerChangeInCompteAssureur(): void {
    this.eventSubscriber = this.eventManager.subscribe('compteAssureurListModification', (response: { content: string }) => {
      this.onError(response.content);
      this.loadAll();
    });
  }
  save(): void {
    this.user = new UserDTO();
    this.user.personneId = this.personne?.id;
    this.user.login = this.v_login;
    this.user.codeStructure = this.v_structure;
    this.user.email = this.v_email;
    //  this.user.codeRole = this.v_roles;
    this.user.codeRole = 'ROLE_USER';
    this.user.firstName = this.personne?.prenom;
    this.user.lastName = this.personne?.nom;
    this.user.codeRoleMetier = this.v_role;
    this.user.structureId = this.id_structure_connect;
    this.user.categorieId = this.v_categorie;
    this.isSaving = true;
    if (this.personne?.id !== undefined) {
      if (this.isUpdate) {
        // this.subscribeToSaveResponse(this.compteAssureurService.updateUser(this.user));
        this.compteAssureurService.updateUser(this.user).subscribe(
          (res: HttpResponse<UserDTO>) => {
            this.onSaveSuccessAndShow('Un compte a été modifié avec succès');
          },
          (res: HttpErrorResponse) => this.onSaveError()
        );
      } else {
        // this.subscribeToSaveResponse(this.compteAssureurService.addUser(this.user));
        this.compteAssureurService.addUser(this.user).subscribe(
          (res: HttpResponse<UserDTO>) => {
            this.onSaveSuccessAndShow('Un compte a été crée avec succès');
          },
          (res: HttpErrorResponse) => this.onSaveError()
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

  trackCategorieById(index: number, item: ICategorie): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }
  trackStructureById(index: number, item: IStructure): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }
  trackTypeStructureById(index: number, item: ITypeStructure): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackRoleById(index: number, item: IRole): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  trackUserById(index: number, item: IUser): number | null {
    if (item.id) {
      return item.id;
    } else {
      return null;
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPersonne>>): void {
    result.subscribe(
      (res: HttpResponse<IPersonne>) => this.onSaveSuccess(),
      (res: HttpErrorResponse) => this.onSaveError()
    );
  }

  protected onSaveSuccess(): void {
    this.isSaving = false;
    this.refreshState();
  }

  protected onSaveError(): void {
    this.isSaving = false;
  }
  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
  }
  protected onSaveSuccessAndShow(successMessage: string): void {
    this.isSaving = false;
    this.refreshState();
    this.onMessageSuccess(successMessage);
  }

  protected onMessageSuccess(succesMessage: string): void {
    this.afficheMessage(succesMessage, 'succes');
  }
}
