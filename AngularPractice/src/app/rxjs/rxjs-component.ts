import { Component, OnInit } from '@angular/core';
import { RxjsService } from './rxjs-service';
import {map, Observable, } from 'rxjs';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-rxjs-component',
  standalone:true,
  imports:[CommonModule,AsyncPipe],
  templateUrl: './rxjs-component.html',
  styleUrl: './rxjs-component.scss'
})
export class RxjsComponent implements OnInit {
  asd$:Observable<{id:number,name:string}[] | null>;
  sportsIds$:Observable<number[] | undefined>;
  sportsNames$:Observable<string[]|undefined>;
  constructor(private rxjsService:RxjsService) {
    this.asd$=this.rxjsService.getData();
    this.sportsIds$= this.asd$.pipe(map((x)=>x?.map((z)=>z.id)));
    this.sportsNames$= this.asd$.pipe(map((x)=>x?.map((z)=>z.name))); 
  };

  ngOnInit(): void {
      
  }
}