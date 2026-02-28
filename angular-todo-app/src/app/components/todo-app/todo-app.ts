import { DatePipe, NgClass, CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-app',
  standalone : true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './todo-app.html',
  styleUrl: './todo-app.css',
})
export class TodoApp {
  newTask : TodoItemModel = new TodoItemModel();
  localKeyName : string = "todoItems"

  //signal - for updating ui in async code.
  todoList = signal<TodoItemModel[]>([]);

  ngOnInit() : void{
    const localData = localStorage.getItem(this.localKeyName);
    if(localData != null){
      this.todoList.set(JSON.parse(localData));
    }
  }
  onSaveNewTask(){
    debugger;
    setTimeout(() => {
      this.generateNewId();
      const strData = JSON.stringify(this.newTask);
      const parseData = JSON.parse(strData);
      // const oldArray = this.todoList();
      // const newArray = [...oldArray , parseData];
      // this.todoList.set(newArray);      
      this.todoList.update(oldData=>[...oldData , parseData]);                                 
      this.saveData();
    }, 2000);

  }
  generateNewId(){
    const newDate = new Date();
    this.newTask.todoItemId = this.todoList().length + 1 + newDate.getDay() + newDate.getMilliseconds();

  }

  onEdit(data: TodoItemModel) {
  this.newTask = { ...data };
  }

  onUpdateNewTask() {
    this.todoList.update(list =>
      list.map(item =>
        item.todoItemId === this.newTask.todoItemId
          ? { ...this.newTask }
          : item
      )
    );
    localStorage.setItem(
      this.localKeyName,
      JSON.stringify(this.todoList())
    );

    this.newTask = new TodoItemModel();
  }

  onDelete(id : number){
    const isDelete = confirm("Are you sure you wanna delete this");
    if(isDelete){
      const idx = this.todoList().findIndex(m=>m.todoItemId == id);
      this.todoList().splice(idx , 1);
      this.saveData();
    }
  }

  saveData(){
    localStorage.setItem(this.localKeyName , JSON.stringify(this.todoList()));
  }
}

class TodoItemModel {
  todoItem: string;
  createdDate: Date;
  status: string;
  todoItemId: number;

  constructor() {
    this.todoItem = "";
    this.createdDate = new Date();
    this.status = 'Pending';
    this.todoItemId = 0;
  }
}
