"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RailwayService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const railway_line_entity_1 = require("../entities/railway-line.entity");
let RailwayService = class RailwayService {
    constructor(railwayRepository) {
        this.railwayRepository = railwayRepository;
    }
    coordinatesToLineString(coordinates) {
        const points = coordinates.map(coord => `${coord.lng} ${coord.lat}`).join(', ');
        return `LINESTRING(${points})`;
    }
    async findAll() {
        const lines = await this.railwayRepository
            .createQueryBuilder('railway')
            .select([
            'railway.id',
            'railway.name',
            'railway.line_type',
            'railway.description',
            'railway.created_at',
            'ST_AsGeoJSON(railway.geom) as geojson'
        ])
            .getRawMany();
        return lines.map(line => ({
            id: line.railway_id,
            name: line.railway_name,
            line_type: line.railway_line_type,
            description: line.railway_description,
            created_at: line.railway_created_at,
            geometry: JSON.parse(line.geojson)
        }));
    }
    async findOne(id) {
        const line = await this.railwayRepository
            .createQueryBuilder('railway')
            .select([
            'railway.id',
            'railway.name',
            'railway.line_type',
            'railway.description',
            'railway.created_at',
            'ST_AsGeoJSON(railway.geom) as geojson'
        ])
            .where('railway.id = :id', { id })
            .getRawOne();
        if (!line) {
            throw new common_1.NotFoundException(`Railway line with ID ${id} not found`);
        }
        return {
            id: line.railway_id,
            name: line.railway_name,
            line_type: line.railway_line_type,
            description: line.railway_description,
            created_at: line.railway_created_at,
            geometry: JSON.parse(line.geojson)
        };
    }
    async create(createDto) {
        const lineStringWKT = this.coordinatesToLineString(createDto.coordinates);
        const result = await this.railwayRepository.query(`INSERT INTO railway_line (geom, name, line_type, description) 
       VALUES (ST_GeomFromText($1, 4326)::geography, $2, $3, $4) 
       RETURNING id, created_at`, [lineStringWKT, createDto.name, createDto.line_type, createDto.description]);
        return result[0];
    }
    async update(id, updateDto) {
        const railway = await this.railwayRepository.findOne({ where: { id } });
        if (!railway) {
            throw new common_1.NotFoundException(`Railway line with ID ${id} not found`);
        }
        if (updateDto.coordinates) {
            const lineStringWKT = this.coordinatesToLineString(updateDto.coordinates);
            await this.railwayRepository.query(`UPDATE railway_line SET geom = ST_GeomFromText($1, 4326)::geography WHERE id = $2`, [lineStringWKT, id]);
        }
        if (updateDto.name !== undefined)
            railway.name = updateDto.name;
        if (updateDto.line_type !== undefined)
            railway.line_type = updateDto.line_type;
        if (updateDto.description !== undefined)
            railway.description = updateDto.description;
        return await this.railwayRepository.save(railway);
    }
    async remove(id) {
        const result = await this.railwayRepository.delete(id);
        if (result.affected === 0) {
            throw new common_1.NotFoundException(`Railway line with ID ${id} not found`);
        }
    }
    async findInBounds(minLat, minLng, maxLat, maxLng) {
        const bbox = `SRID=4326;POLYGON((${minLng} ${minLat}, ${maxLng} ${minLat}, ${maxLng} ${maxLat}, ${minLng} ${maxLat}, ${minLng} ${minLat}))`;
        const lines = await this.railwayRepository
            .createQueryBuilder('railway')
            .select([
            'railway.id',
            'railway.name',
            'railway.line_type',
            'ST_AsGeoJSON(railway.geom) as geojson'
        ])
            .where(`ST_Intersects(railway.geom, ST_GeomFromText('${bbox}'))`)
            .getRawMany();
        return lines.map(line => ({
            id: line.railway_id,
            name: line.railway_name,
            line_type: line.railway_line_type,
            geometry: JSON.parse(line.geojson)
        }));
    }
};
exports.RailwayService = RailwayService;
exports.RailwayService = RailwayService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(railway_line_entity_1.RailwayLine)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], RailwayService);
//# sourceMappingURL=railway.service.js.map