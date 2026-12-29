import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { TaskStatus } from "./tasks.model";

export class createTaskDto {
    @IsNotEmpty()
    @IsString()
    title: string;

    @IsNotEmpty()
    @IsString()
    description: string;

    @IsNotEmpty()
    @IsEnum(TaskStatus)
    status: TaskStatus;
}