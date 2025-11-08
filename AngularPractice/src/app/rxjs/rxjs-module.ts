import { NgModule } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';

import { RxjsRoutingModule } from './rxjs-routing-module';
import { RxjsComponent } from './rxjs-component';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RxjsRoutingModule,
    AsyncPipe    
  ]
})
export class RxjsModule { }
