import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { UserserviceService } from '../userservice.service';
import { ViewImageComponent } from '../view-image/view-image.component';


@Component({
  selector: 'app-sucess-dailog',
  templateUrl: './sucess-dailog.component.html',
  styleUrls: ['./sucess-dailog.component.css']
})
export class SucessDailogComponent {
  task: any;
  month: any;
  taskDetails: any;

  constructor(
    public dialogRef: MatDialogRef<SucessDailogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialog: MatDialog,
    private service: UserserviceService
  ) {
    this.task = data.task;
    this.month = data.month;
    this.service.fetchTaskByName(this.task.name || this.task.Schedule_Equipment, this.month).subscribe(
      (data) => {
        this.taskDetails = data;
      },
      (error) => {
        console.error(error)
      }
    );
  }

  viewUpload(task: any) {
    this.dialogRef.close();

    setTimeout(() => {
      const dialogConfig = new MatDialogConfig();
      dialogConfig.data = { task };
      const dialogRef = this.dialog.open(ViewImageComponent, dialogConfig);

      dialogRef.afterClosed().subscribe(image => {
      });
    }, 100); 
  }

  closeMessage(){
    this.dialogRef.close();
  }
}
