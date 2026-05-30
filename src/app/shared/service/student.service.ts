

import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Ires, Istu } from '../model/Istudent.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  constructor() {}

  private editObjsub$  : Subject<Istu> = new Subject<Istu>();
  editObjObs : Observable<Istu> = this.editObjsub$.asObservable()

  studentArr=[
    {
      stdId: 101,
      fname: 'Ronak',
      lname: 'Indrawar',
      contact: 9876543210,
      email: 'ronak@example.com',
    },
    {
      stdId: 102,
      fname: 'Priya',
      lname: 'Patil',
      contact: 9876501234,
      email: 'priya.patil@example.com',
    },
  ];

  fetchAll(): Observable<Istu[]> {
    return of(this.studentArr);
  }

  createStudent(newObj: Istu): Observable<Ires<Istu>> {
    this.studentArr.unshift(newObj);
    return of({
      msg: `The student with id ${newObj.stdId} is added in school..!`,
      data: newObj,
    });
  }

  emitEditObj(editObj : Istu){
    this.editObjsub$.next(editObj)

  }
  onUpdate(updatedObj: Istu) : Observable<Ires<Istu>>{
    let GETINDEX = this.studentArr.findIndex(s => s.stdId === updatedObj.stdId);
    this.studentArr[GETINDEX] = updatedObj;
    return of({
      msg : `The student with id ${updatedObj.stdId} is updated successfully..!`,
      data : updatedObj
    })
  }

  OnRemove(removeId : number) : Observable<Ires<Istu>>{
    let GETINDEX = this.studentArr.findIndex(s => s.stdId === removeId);
    let arr = this.studentArr.splice(GETINDEX,1);
    return of({
      msg : `The student with id ${removeId} is  removed Successfully..!`,
      data : arr[0]
    })

  }
}
