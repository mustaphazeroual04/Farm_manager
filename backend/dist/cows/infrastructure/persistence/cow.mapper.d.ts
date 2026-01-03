import { Cow } from '../../domain/cow.model';
import { CowEntity } from './typeorm/cow.entity';
export declare class CowMapper {
    static toDomain(entity: CowEntity): Cow;
    static toPersistence(domain: Cow): CowEntity;
}
