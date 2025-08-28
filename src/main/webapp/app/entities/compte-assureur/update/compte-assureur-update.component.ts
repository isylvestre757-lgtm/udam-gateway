import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgbAlert, NgbCalendar, NgbDateParserFormatter, NgbDatepickerConfig, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { IUser } from 'app/admin/user-management/user-management.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ICategorie } from 'app/shared/model/categorie.model';
import { IPersonne, Personne } from 'app/shared/model/personne.model';
import { IRole } from 'app/shared/model/role.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { UserDTO } from 'app/shared/model/userDTO.model';
import { IUserInfos } from 'app/shared/model/userInfos';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { Observable, Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import { CompteAssureurService } from '../service/compte-assureur.service';

@Component({
  selector: 'jhi-compte-assureur-update',
  templateUrl: './compte-assureur-update.component.html',
  styleUrls: ['./compte-assureur-update.component.scss'],
  providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }],
})
export class CompteAssureurUpdateComponent implements OnInit {
  personne?: IPersonne;
  isSaving?: boolean;
  dateNaissanceDp: any;

  v_annee_DEB?: number;
  v_annee_FIN?: number;

  v_login?: string;
  v_email?: string;
  v_role?: string;
  role?: IRole;
  roles?: IRole[];
  rolesOptions?: IRole[];

  typeStructures?: ITypeStructure[];
  typeStructureOptions?: ITypeStructure[];

  typeStructure?: ITypeStructure;
  id_structure_connect?: number;
  nb_comptes?: number;
  categories?: ICategorie[];
  categorie?: ICategorie;

  structure_connect?: IStructure;
  user?: UserDTO;
  usr?: IUserInfos;

  structures?: IStructure[];
  structureOptions?: IStructure[];
  structure?: IStructure;

  successMessage = '';
  typeMessage?: string;
  modalRef?: NgbModalRef;
  _success = new Subject<string>();

  @ViewChild('staticAlert', { static: false }) staticAlert?: NgbAlert;
  @ViewChild('selfClosingAlert', { static: false }) selfClosingAlert?: NgbAlert;

  constructor(
    protected compteAssureurService: CompteAssureurService,
    protected activatedRoute: ActivatedRoute,
    configDate: NgbDatepickerConfig,
    calendar: NgbCalendar,
    private stateStorageService: StateStorageService
  ) {
    /*this.v_annee_DEB = calendar.getToday().year - 65; //retraite
    this.v_annee_FIN = calendar.getToday().year - 18; //majeur

    // customize default values of datepickers used by this component tree
    configDate.minDate = { year: this.v_annee_DEB, month: 1, day: 1 }; //1900
    configDate.maxDate = { year: this.v_annee_FIN, month: 12, day: 31 }; //2099

    // days that don't belong to current month are not visible
    configDate.outsideDays = 'hidden';*/
  }

  ngOnInit(): void {
    this.initMessage();
    this.isSaving = false;
    this.activatedRoute.data.subscribe(({ personne }) => {
      this.personne = personne;
      console.log('this.personne', this.personne);
    });
    const idUser = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    if (!idUser) {
      this.personne = new Personne();
    } else {
      this.compteAssureurService.getUserById(idUser).subscribe(
        (res4: HttpResponse<IUserInfos>) => {
          if (res4.body) {
            this.usr = res4.body;
            this.v_login = this.usr.login;
            this.v_email = this.usr.email;
            this.v_role = this.usr.codeRoleMetier;
          }

          //console.log('this.v_role', this.v_role);
          if (this.v_role) {
            this.roles = this.getRoleByCode(this.v_role);
            if (this.roles) {
              this.rolesOptions = this.roles.filter(rol => rol.id === this.usr?.idRoleMetier);
              this.role = this.roles[0];
            }
          }

          /*  if (this.usr?.idStructure) {
            this.compteAssureurService.findStructure(this.usr.idStructure).subscribe(
              (res5: HttpResponse<IStructure>) => {
                if (res5.body) {
                  this.structure = res5.body;
                }
              },
              (res5: HttpErrorResponse) => this.onError(res5.message)
            );
          }

          if (this.categories) {
            this.categories = this.categories.filter(cat => cat.id === this.usr?.idCategorieStructure);
            this.categorie = this.categories[0];
          }

          if (this.typeStructures) {
            this.typeStructureOptions = this.typeStructures.filter(typeStr => typeStr.id === this.usr?.idTypeStructure);
            this.typeStructure = this.typeStructureOptions[0];
          } */
        },
        (res4: HttpErrorResponse) => this.onError(res4.message)
      );
    }

    this.activatedRoute.data.subscribe(({ structure }) => {
      this.structure = structure;
      this.categorie = this.structure?.type?.categorie;
      this.typeStructure = this.structure?.type;
      this.compteAssureurService.queryRoles({ idTypeStructure: this.typeStructure?.id }).subscribe(
        (res: HttpResponse<IRole[]>) => {
          if (res.body) {
            this.roles = res.body;
          }
        },
        (res: HttpErrorResponse) => this.onError(res.message)
      );
    });

    this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher

    /*    this.compteAssureurService.queryStructure({ structureId: this.id_structure_connect }).subscribe(
      (res: HttpResponse<IStructure[]>) => {
        if (res.body) {
          this.structures = res.body;
          this.structureOptions = this.structures;
        }

        this.compteAssureurService.queryTypeStructure({ structureId: this.id_structure_connect }).subscribe(
          (res1: HttpResponse<ITypeStructure[]>) => {
            if (res1.body) {
              this.typeStructures = res1.body;
              this.typeStructureOptions = this.typeStructures;
            }
          },
          (res1: HttpErrorResponse) => this.onError(res1.message)
        );
        this.compteAssureurService.queryAssureurCategorie().subscribe(
          (res2: HttpResponse<ICategorie[]>) => {
            if (res2.body) {
              this.categories = res2.body;
            }
          },
          (res2: HttpErrorResponse) => this.onError(res2.message)
        );

        this.compteAssureurService.queryRole().subscribe(
          (res3: HttpResponse<IRole[]>) => {
            if (res3.body) {
              this.roles = res3.body;
            }
          },
          (res3: HttpErrorResponse) => this.onError(res3.message)
        );

        if (idUser) {
          this.compteAssureurService.getUserById(idUser).subscribe(
            (res4: HttpResponse<IUserInfos>) => {
              if (res4.body) {
                this.usr = res4.body;
                this.v_login = this.usr.login;
                this.v_email = this.usr.email;
                this.v_role = this.usr.codeRoleMetier;
              }

              console.log('this.v_role', this.v_role);
              if (this.v_role) {
                this.roles = this.getRoleByCode(this.v_role);
                if (this.roles) {
                  this.rolesOptions = this.roles.filter(rol => rol.id === this.usr?.idRoleMetier);
                  this.role = this.roles[0];
                }
              }

              if (this.usr?.idStructure) {
                this.compteAssureurService.findStructure(this.usr.idStructure).subscribe(
                  (res5: HttpResponse<IStructure>) => {
                    if (res5.body) {
                      this.structure = res5.body;
                    }
                  },
                  (res5: HttpErrorResponse) => this.onError(res5.message)
                );
              }

              if (this.categories) {
                this.categories = this.categories.filter(cat => cat.id === this.usr?.idCategorieStructure);
                this.categorie = this.categories[0];
              }

              if (this.typeStructures) {
                this.typeStructureOptions = this.typeStructures.filter(typeStr => typeStr.id === this.usr?.idTypeStructure);
                this.typeStructure = this.typeStructureOptions[0];
              }
            },
            (res4: HttpErrorResponse) => this.onError(res4.message)
          );
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    ); */
  }

  previousState(): void {
    window.history.back();
  }

  getRoleByCode(codeRole: string): IRole[] {
    let rolesUser: IRole[] = [];
    this.compteAssureurService.queryRoleByCode({ code: codeRole }).subscribe(
      (res: HttpResponse<IRole[]>) => {
        if (res.body) {
          this.roles = res.body;
          rolesUser = this.roles;
          this.roles.forEach(element => {
            if (element.code === codeRole) {
              this.role = element;
            }
          });
        }
      },
      (res2: HttpErrorResponse) => this.onError(res2.message)
    );
    return rolesUser;
  }

  save(): void {
    this.isSaving = true;
    this.user = new UserDTO();
    this.user.login = this.v_login;
    this.user.codeStructure = this.structure?.code;
    this.user.email = this.v_email;
    this.user.codeRole = 'ROLE_USER';
    this.user.firstName = this.personne?.prenom;
    this.user.lastName = this.personne?.nom;
    this.user.codeRoleMetier = this.role?.code;
    this.user.structureId = this.structure?.id;
    this.isSaving = true;

    const personneUser = {
      user: this.user,
      personne: this.personne,
      applicationCode: 'UDAM',
    };

    if (personneUser?.personne?.id === undefined) {
      this.compteAssureurService.createPersonneUser(personneUser).subscribe(
        (res: HttpResponse<IPersonne>) => {
          this.onSaveSuccess('création personne réussie!');
        },
        (res: HttpErrorResponse) => {
          this.onSaveError();
        }
      );
    } else {
      if (this.personne) {
        // console.log('Personne a modifier', this.personne);
        personneUser.user.personneId = this.personne.id;
        this.subscribeToSaveResponse(this.compteAssureurService.updatePersonne(this.personne));
        personneUser.personne = this.personne;
        personneUser.user.firstName = this.personne.prenom;
        personneUser.user.lastName = this.personne.nom;
      }
      this.compteAssureurService.updateUser(personneUser.user).subscribe(
        (res: HttpResponse<UserDTO>) => {
          console.log('Mise à jour utilisateur réussie!', personneUser.user);
        },
        (res: HttpErrorResponse) => {
          this.onSaveError();
        }
      );
    }
  }

  /* getTypestructuresCategorie(categorieId: number | undefined): void {
    this.typeStructureOptions = [];
    this.typeStructure = undefined;
    this.structureOptions = [];
    this.structure = undefined;
    this.roles = [];
    this.role = undefined;
    this.typeStructureOptions = this.typeStructures?.filter(typestructure => typestructure.categorie?.id === categorieId);
  } */

  /* getStructuresTypestructure(typeStructureId: number | undefined): void {
    //Filtrer Structures
    this.structure = undefined;
    this.roles = [];
    this.role = undefined;
    this.structureOptions = this.structures?.filter(structure => structure.type?.id === typeStructureId);
    //Filtrer Roles
    this.compteAssureurService.queryRoles({ idTypeStructure: typeStructureId }).subscribe(
      (res: HttpResponse<IRole[]>) => {
        if (res.body) {
          this.roles = res.body;
        }
      },
      (res: HttpErrorResponse) => this.onError(res.message)
    );
  } */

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

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IPersonne>>): void {
    result.subscribe(
      (res: HttpResponse<IPersonne>) => {
        this.onSaveSuccess('Modification personne réussie!');
        /*const personneUser = {
          user: this.user,
          personne: this.personne,
          applicationCode: 'GESTAMO',
        };
        if(personneUser.user){
          this.compteAssureurService.updateUser(personneUser.user).subscribe(
            (res1: HttpResponse<UserDTO>) => {
              //this.onSaveSuccess('Mise à jour utilisateur réussie!');
              console.log('Mise à jour utilisateur réussie!')
            },
            (res1: HttpErrorResponse) => {
              this.onSaveError();
            });
        }*/
      },
      (res: HttpErrorResponse) => {
        this.onSaveError();
      }
    );
  }

  protected onSaveSuccess(successMessage: string): void {
    this.isSaving = false;
    this.previousState();
    this.onSuccess(successMessage);
  }

  protected onError(errorMessage: string): void {
    this.afficheMessage(errorMessage, 'error');
  }
  protected onSaveError(): void {
    this.isSaving = false;
    this.onError('Echec création de la personne');
  }

  protected onSuccess(successMessage: string): void {
    this.afficheMessage(successMessage, 'succes');
  }
}
