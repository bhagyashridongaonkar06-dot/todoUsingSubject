import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {

  msg !: string

  @Inject(MAT_DIALOG_DATA) data !: string
  constructor(private _matRef : MatDialogRef<GetConfirmComponent>) { }

  ngOnInit(): void {
    this.msg = this.data
    console.log(this.msg)
  }

  onClose(isConfirm : boolean){
    this._matRef.close(isConfirm)
  }

}
