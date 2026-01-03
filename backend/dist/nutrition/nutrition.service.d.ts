import { Repository } from 'typeorm';
import { NutritionPlan } from './nutrition.entity';
export declare class NutritionService {
    private nutritionRepository;
    constructor(nutritionRepository: Repository<NutritionPlan>);
    findAll(): Promise<NutritionPlan[]>;
    findOne(id: number): Promise<NutritionPlan>;
    create(plan: Partial<NutritionPlan>): Promise<NutritionPlan>;
    remove(id: number): Promise<void>;
    update(id: number, plan: Partial<NutritionPlan>): Promise<NutritionPlan>;
}
