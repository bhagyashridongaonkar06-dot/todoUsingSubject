import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { Itodo } from 'src/app/model/todo';
import { TodoService } from 'src/app/service/todo.service';
import { SnackbarService } from 'src/app/shared/services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  todoForm !: FormGroup

  isInEditMode : boolean = false

  

  editTodoSubject !: Subscription
  updateId !: string | null

  private _todoservice = inject(TodoService)

  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
    this.todoFormControls(),
    this.PatchEditObj()
  }

  todoFormControls(){
    this.todoForm = new FormGroup({
      todoName : new FormControl(null, [Validators.required]),
      isCompleted : new FormControl(false, {nonNullable : true})
    })
  }

  onAddTodo(){
    if(this.todoForm.invalid){
      this.todoForm.markAllAsTouched()
    }else{
      let todoObj : Itodo ={
      ...this.todoForm.value,
      id : crypto.randomUUID()
    } 
    this.todoForm.reset()
    this._todoservice.addTodo(todoObj)
    this._snackbar.successMsg(`New todo with name ${todoObj.todoName} created successfully`)

    }
  }

  PatchEditObj(){
    this.editTodoSubject = this._todoservice.editTodoSubject$
    .subscribe(obj =>{
      this.isInEditMode = true
      this.updateId = obj.id
      this.todoForm.patchValue(obj)
    })
  }

  onUpdate(){
    if(this.todoForm.invalid){
      this.todoForm.markAllAsTouched()
    }else{
      let updateObj : Itodo = {
      ...this.todoForm.value,
        id : this.updateId
      } 
      this.todoForm.reset()
      this.isInEditMode = false 
      this._todoservice.onUpdateTodo(updateObj) 
      this._snackbar.successMsg(`New todo with name ${updateObj.todoName} updated successfully`)

    }
  }

}
