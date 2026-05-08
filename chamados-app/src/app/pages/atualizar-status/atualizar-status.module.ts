import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AtualizarStatusPageRoutingModule } from './atualizar-status-routing.module';

import { AtualizarStatusPage } from './atualizar-status.page';
import { SharedPipesModule } from '../../pipes/shared-pipes.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AtualizarStatusPageRoutingModule,
    SharedPipesModule
  ],
  declarations: [AtualizarStatusPage]
})
export class AtualizarStatusPageModule {}
