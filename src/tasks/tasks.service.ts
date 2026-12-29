import { Injectable } from '@nestjs/common';
import { ITask } from './tasks.model';
import { CreateTaskDto } from './create-task.dto';
import { randomUUID } from 'node:crypto';
import { UpdateTaskDto } from './update-task.dto';

@Injectable()
export class TasksService {
  private tasks: ITask[] = [];

  public findAll(): ITask[] {
    return this.tasks;
  }

  public findOne(id: string): ITask | undefined {
    return this.tasks.find((task: ITask) => task.id === id);
  }

  public create(createTaskDto: CreateTaskDto): ITask {
    const task: ITask = {
      id: randomUUID(),
      ...createTaskDto,
    };

    this.tasks.push(task);
    return task;
  }

  public updateTask(task: ITask ,updateTaskDto: UpdateTaskDto): ITask {
    Object.assign(task, updateTaskDto);
    return task;
  }

  public deleteTask(task: ITask): void {
    this.tasks = this.tasks.filter((currentTask: ITask) => currentTask.id !== task.id);
  }
}
