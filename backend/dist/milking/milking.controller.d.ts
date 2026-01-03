import { MilkingService } from './milking.service';
import { MilkingLog } from './milking.entity';
export declare class MilkingController {
    private readonly milkingService;
    constructor(milkingService: MilkingService);
    findAll(cowId?: string): Promise<MilkingLog[]>;
    findOne(id: string): Promise<MilkingLog>;
    create(milkingLog: Partial<MilkingLog>): Promise<MilkingLog>;
    remove(id: string): Promise<void>;
    update(id: string, milkingLog: Partial<MilkingLog>): Promise<MilkingLog>;
}
