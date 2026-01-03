import { CreateCowDto } from './dto/create-cow.dto';
import { UpdateCowDto } from './dto/update-cow.dto';
import { Cow } from './domain/cow.model';
import { type ICowRepository } from './domain/cow.repository';
export declare class CowsService {
    private readonly cowRepository;
    constructor(cowRepository: ICowRepository);
    create(createCowDto: CreateCowDto): Promise<Cow>;
    findAll(): Promise<Cow[]>;
    findOne(id: number): Promise<Cow>;
    update(id: number, updateCowDto: UpdateCowDto): Promise<Cow>;
    remove(id: number): Promise<void>;
}
