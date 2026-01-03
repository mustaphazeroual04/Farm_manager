import { Repository } from 'typeorm';
import { MilkingLog } from './milking.entity';
export declare class MilkingService {
    private milkingRepository;
    constructor(milkingRepository: Repository<MilkingLog>);
    findAll(): Promise<MilkingLog[]>;
    findOne(id: number): Promise<MilkingLog>;
    create(milkingLog: Partial<MilkingLog>): Promise<MilkingLog>;
    remove(id: number): Promise<void>;
    update(id: number, milkingLog: Partial<MilkingLog>): Promise<MilkingLog>;
    findByCowId(cowId: number): Promise<MilkingLog[]>;
}
