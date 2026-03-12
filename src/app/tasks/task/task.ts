import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { required } from '@angular/forms/signals';
import { type TaskObj } from './task.model';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks-service';

@Component({
  selector: 'app-task',
  imports: [DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required: true}) task!: TaskObj;
  
  private tasksService = inject(TasksService);
  // private tasksService = new TasksService();
  // constructor(private tasksService: TasksService){}

  onCompleteTask () {
    this.tasksService.removeTask(this.task.id);
  }
}

