import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DetalhesChamadoPageRoutingModule } from './detalhes-chamado-routing.module';
import { DetalhesChamadoPage } from './detalhes-chamado.page';
import { SharedPipesModule } from '../../pipes/shared-pipes.module';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, DetalhesChamadoPageRoutingModule, SharedPipesModule],
  declarations: [DetalhesChamadoPage]
})
export class DetalhesChamadoPageModule {}
