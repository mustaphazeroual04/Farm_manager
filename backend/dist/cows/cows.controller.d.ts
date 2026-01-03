import { CowsService } from './cows.service';
import { Cow } from './domain/cow.model';
import { CreateCowDto } from './dto/create-cow.dto';
import { UpdateCowDto } from './dto/update-cow.dto';
export declare class CowsController {
    private readonly cowsService;
    constructor(cowsService: CowsService);
    findAll(): Promise<Cow[]>;
    findOne(id: string): Promise<Cow>;
    create(createCowDto: CreateCowDto): Promise<Cow>;
    remove(id: string): Promise<void>;
    update(id: string, updateCowDto: UpdateCowDto): Promise<Cow>;
}
