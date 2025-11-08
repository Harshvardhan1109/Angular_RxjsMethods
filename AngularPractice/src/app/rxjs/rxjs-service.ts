import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RxjsService {
  sports=[{id:1,name:'Football',isActive:true},{id:2,name:'Cricket',isActive:true},
    {id:3,name:'Basketball',isActive:true},{id:4,name:'Baseball',isActive:true}];

  constructor() { }

  getData():Observable<{id:number,name:string}[] | null>{
    return of(this.sports);
  }
}
