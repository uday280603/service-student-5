import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istu } from '../../model/Istudent.model';
import { StudentService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
  isInEditMode : boolean = false;
    editObjectToPatch !: Istu;
  idsInEditMode: boolean = false;
  @ViewChild('stuForm') stuForm!: NgForm;

  constructor(private _studentservice : StudentService , private _snackbar  : SnackbarService) { }

  ngOnInit(): void {
    this.getEditObj()
  }

  onAddStudent(){
    if(this.stuForm.valid){
      let NEW_OBJ  : Istu= {
        ...this.stuForm.value,
        stdId : Date.now()
      }
      this._studentservice.createStudent(NEW_OBJ)
      .subscribe({
        next : data =>{
          this._snackbar.openSnackbar(data.msg);
          this.stuForm.reset();
        },
        error : err =>{
          this._snackbar.openSnackbar(err)
        }
      })
      
    }

  }

  getEditObj(){
    this._studentservice.editObjObs.subscribe({
      next  : data =>{
        this.editObjectToPatch = data;
        this.stuForm.form.patchValue(data);
        this.isInEditMode = true;
      }
    })
  }

  onUpdateStudent(){
        if(this.stuForm.valid){
      let UPDATED_OBJ  : Istu= {
        ...this.stuForm.value,
        stdId : this.editObjectToPatch.stdId
      }
      this._studentservice.onUpdate(UPDATED_OBJ)
      .subscribe({
        next : data =>{
          this._snackbar.openSnackbar(data.msg);
          this.stuForm.reset();
          this.isInEditMode = false
        },
        error : err =>{
          this._snackbar.openSnackbar(err)
        }
      })
      
    }



  }

}
