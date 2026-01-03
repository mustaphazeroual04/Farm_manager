import { Repository } from 'typeorm';
import { ICowRepository } from '../../domain/cow.repository';
import { Cow } from '../../domain/cow.model';
import { CowEntity } from './typeorm/cow.entity';
import { CreateCowDto } from '../../dto/create-cow.dto';
import { UpdateCowDto } from '../../dto/update-cow.dto';
export declare class CowRepository implements ICowRepository {
    private readonly repository;
    constructor(repository: Repository<CowEntity>);
    findAll(): Promise<Cow[]>;
    findById(id: number): Promise<Cow | null>;
    create(data: CreateCowDto): Promise<Cow>;
    update(id: number, data: UpdateCowDto): Promise<Cow | null>;
    delete(id: number): Promise<void>;
}
