import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import { NewTaskObj, TaskObj } from './task/task.model';
import { TasksService } from './tasks-service';

@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({required: true}) userId!: string;
  @Input({ required: true }) name!: string;

  showMessage = false;
  // private tasksService = new TasksService();
  //Dependency Injection: You "tell" Angular which type of value 
  //and Angular create it and provides it as an argument.
  constructor(private tasksService: TasksService){}

  get selectedUserTasks (){
    return this.tasksService.getUserTasks(this.userId);
  }

  onCompleteTask(id:string) {

  }

  onStartAddTask() {
    this.showMessage = true;

    this.tasksService.addTask({
      title: '',
      summary: '',
      date: ''
    },
    this.userId
  );
  }

  onCloseAddTask() {
    this.showMessage = false;
  }

  onAddTask(taskData: TaskObj){

  }
}

