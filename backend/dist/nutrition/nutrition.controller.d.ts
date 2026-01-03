import { NutritionService } from './nutrition.service';
import { NutritionPlan } from './nutrition.entity';
export declare class NutritionController {
    private readonly nutritionService;
    constructor(nutritionService: NutritionService);
    findAll(): Promise<NutritionPlan[]>;
    findOne(id: string): Promise<NutritionPlan>;
    create(plan: Partial<NutritionPlan>): Promise<NutritionPlan>;
    remove(id: string): Promise<void>;
    update(id: string, plan: Partial<NutritionPlan>): Promise<NutritionPlan>;
}
