import { Component, inject, Input, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from 'src/app/model/todo';
import { TodoService } from 'src/app/service/todo.service';
import { GetConfirmComponent } from 'src/app/shared/component/get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

    @Input() todosArr !: Itodo[]

    private _matdialog = inject(MatDialog)
  
  constructor(private _todoService : TodoService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onEditTodo(editTodo : Itodo){
    this._todoService.onEditTodo(editTodo)
  }

  onCheckValue(checkObj : Itodo){
    checkObj.isCompleted = !checkObj.isCompleted
    this._snackbar.successMsg('todo checkbox updated successfully')
  }

  onRemove(id : string){
    let config = new MatDialogConfig()
    config.data = `Are you sure? you want to remove Todo with id ${id}`
    config.width = '350px',
    config.disableClose = true

    let matDialog = this._matdialog.open(GetConfirmComponent, config)
    matDialog.afterClosed().subscribe(res => {
      if(res){
        this._todoService.onRemove(id)
        this._snackbar.successMsg(`Todo with id ${id} removed successfully`)

      }else{
        this._snackbar.errorMsg(`Unable to remove the todo with id ${id}`)
      }
    })
  }

}
