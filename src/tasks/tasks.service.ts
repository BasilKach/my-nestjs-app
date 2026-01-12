import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class TasksService {
  findAll: any;
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: any, userId: number) {
  const user = await this.userRepository.findOneBy({ id: userId });

  if (!user) {
    throw new Error('User not found');
  }

  const task = this.taskRepository.create({
    ...dto,
    user,
  });

  return this.taskRepository.save(task);
}

  async createForUser(
    userId: number,
    data: Partial<Task>,
  ): Promise<Task> {
    const user = await this.userRepository.findOneBy({ id: userId });

    if (!user) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }

    const task = this.taskRepository.create({
      ...data,
      user,
    });

    return this.taskRepository.save(task);
  }

  async findAllByUser(userId: number) {
    return this.taskRepository.find({
      where: { user: { id: userId } },
      relations: ['user'], // 💡 ВАЖНО
    });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return task;
  }
}
