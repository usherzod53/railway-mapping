import { RailwayService } from '../services/railway.service';
import { CreateRailwayLineDto, UpdateRailwayLineDto } from '../dto/railway-line.dto';
export declare class RailwayController {
    private readonly railwayService;
    constructor(railwayService: RailwayService);
    findAll(bounds?: string): Promise<any[]>;
    findOne(id: number): Promise<any>;
    create(createDto: CreateRailwayLineDto): Promise<import("../entities/railway-line.entity").RailwayLine>;
    update(id: number, updateDto: UpdateRailwayLineDto): Promise<import("../entities/railway-line.entity").RailwayLine>;
    remove(id: number): Promise<void>;
}
