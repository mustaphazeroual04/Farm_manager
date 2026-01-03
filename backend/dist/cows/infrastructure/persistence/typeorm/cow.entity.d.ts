import { MilkingLog } from '../../../../milking/milking.entity';
export declare class CowEntity {
    id: number;
    tagNumber: string;
    breed: string;
    age: number;
    entryDate: string;
    healthStatus: string;
    milkingLogs: MilkingLog[];
}
