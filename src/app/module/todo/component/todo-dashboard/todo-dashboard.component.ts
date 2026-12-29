import { Component, Inject, inject, OnInit } from '@angular/core';
import { Itodo } from 'src/app/model/todo';
import { TodoService } from 'src/app/service/todo.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todosArr : Itodo[] = []

  private _todoService = inject(TodoService)

  constructor() { }

  ngOnInit(): void {
    this.fetchTodosArr()
  }

  fetchTodosArr(){
     this.todosArr= this._todoService.fetchTodos()
    
  }

}
