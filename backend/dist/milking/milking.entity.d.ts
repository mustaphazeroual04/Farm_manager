import { CowEntity } from '../cows/infrastructure/persistence/typeorm/cow.entity';
export declare class MilkingLog {
    id: number;
    date: string;
    time: string;
    quantityLiters: number;
    notes: string;
    cow: CowEntity;
}
