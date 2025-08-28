import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'app/shared/shared.module';
import { DashbordComponent } from './dashbord.component';
import { DASHBORD_ROUTE } from './dashbord.route';
import { ConventionTermeComponent } from './conventionTerme.component';
import { DashbordSRComponent } from './dashborsr.component';
import { DashbordNiveauCentralComponent } from './dashbordnc.component';
import { DashbordGestionnaireComponent } from './dashbordgest.component';
import { IndicateurMSDComponent } from './indicateurMSD.component';
import { IndicateurSENCSUComponent } from './indicateurSENCSU.component';

@NgModule({
  imports: [SharedModule, RouterModule.forChild(DASHBORD_ROUTE)],
  declarations: [
    DashbordComponent,
    IndicateurMSDComponent,
    IndicateurSENCSUComponent,
    ConventionTermeComponent,
    DashbordSRComponent,
    DashbordNiveauCentralComponent,
    DashbordGestionnaireComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DashbordModule {}
