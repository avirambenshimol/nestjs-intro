import { Injectable } from '@nestjs/common';
import { ITask } from './tasks.model';
import { createTaskDto } from './create-task.dto';
import { randomUUID } from 'node:crypto';

@Injectable()
export class TasksService {
  private tasks: ITask[] = [];

  findAll(): ITask[] {
    return this.tasks;
  }

  findOne(id: string): ITask | undefined {
    return this.tasks.find((task: ITask) => task.id === id);
  }

  create(createTaskDto: createTaskDto): ITask{
    const task: ITask = {
        id: randomUUID(),
        ...createTaskDto
    } 

    this.tasks.push(task);
    return task;
  }
}
