import { Injectable } from '@angular/core';
import { Itodo } from '../model/todo';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  constructor() { }
  todoArr : Itodo[] = [
    {
      todoName : "HTML",
      isCompleted : false,
      id : '11'
    },
    {
      todoName : "Node.js",
      isCompleted : true,
      id : '12'
    },
    {
      todoName : "MongoDb",
      isCompleted : false,
      id : '13'
    },
    {
      todoName : "Angular",
      isCompleted : true,
      id : '14'
    },
    {
      todoName : "Typescript",
      isCompleted : false,
      id : '15'
    },
    {
      todoName : "Javascript",
      isCompleted : true,
      id : '16'
    },
    {
      todoName : "OOPS",
      isCompleted : false,
      id : '17'
    }
  ]

  editTodoSubject$ = new Subject<Itodo>()

  fetchTodos(){
    return this.todoArr
  }

  addTodo(newTodo : Itodo){
    this.todoArr.unshift(newTodo)
  }

  onEditTodo(editTodo : Itodo){
    this.editTodoSubject$.next(editTodo)
  }

  onUpdateTodo(updateObj : Itodo){
    let updateIdx = this.todoArr.findIndex(t => t.id === updateObj.id)
    this.todoArr[updateIdx] = updateObj
  }

  onRemove(id : string){
    let removeIdx = this.todoArr.findIndex(t => t.id === id)
    this.todoArr.splice(removeIdx, 1)
  }

}
