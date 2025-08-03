import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type Task } from './task.model';
import { TasksService } from '../tasks.service';
@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrl: './task.component.css',
  standalone: false,
})
export class TaskComponent {
  @Input({ required: true }) task!: Task;

  constructor(private TasksService: TasksService) {}

  onCompleteTask() {
    this.TasksService.removeTask(this.task.id);
  }
}
