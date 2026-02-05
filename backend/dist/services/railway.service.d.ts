import { Repository } from 'typeorm';
import { RailwayLine } from '../entities/railway-line.entity';
import { CreateRailwayLineDto, UpdateRailwayLineDto } from '../dto/railway-line.dto';
export declare class RailwayService {
    private railwayRepository;
    constructor(railwayRepository: Repository<RailwayLine>);
    private coordinatesToLineString;
    findAll(): Promise<any[]>;
    findOne(id: number): Promise<any>;
    create(createDto: CreateRailwayLineDto): Promise<RailwayLine>;
    update(id: number, updateDto: UpdateRailwayLineDto): Promise<RailwayLine>;
    remove(id: number): Promise<void>;
    findInBounds(minLat: number, minLng: number, maxLat: number, maxLng: number): Promise<any[]>;
}
