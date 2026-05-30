import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../service/student.service';
import { Istu } from '../../model/Istudent.model';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { _MatSnackBarBase, MatSnackBar } from '@angular/material/snack-bar';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss'],
})
export class StudentTableComponent implements OnInit {
  getAllStd!: Istu[];

  constructor(
    private _stuentService: StudentService,
    private _matDialog: MatDialog,
    private _matsnakbar: SnackbarService,
  ) {}

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this._stuentService.fetchAll().subscribe({
      next: (data) => {
        this.getAllStd = data;
      },
    });
  }

  onEditStudent(editObj: Istu) {
    this._stuentService.emitEditObj(editObj);
  }

  onRemove(removeId: number) {
    let config = new MatDialogConfig();
    config.width = '400px';
    config.disableClose = true;
    config.data = `Are you sure to remove the student with id ${removeId}..?`;
    let matRef = this._matDialog.open(GetConfirmComponent, config);
    matRef.afterClosed().subscribe((getconfirm) => {
      if (getconfirm) {
        this._stuentService.OnRemove(removeId).subscribe({
          next: (data) => {
            this._matsnakbar.openSnackbar(data.msg);
          },
        });
      }
    });
  }

  trackByFun(index: number, std: Istu) {
    return std.stdId;
  }
}
