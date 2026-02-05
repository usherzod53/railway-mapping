// import { Injectable, NotFoundException } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { RailwayLine } from '../entities/railway-line.entity';
// import { CreateRailwayLineDto, UpdateRailwayLineDto } from '../dto/railway-line.dto';

// @Injectable()
// export class RailwayService {
//   constructor(
//     @InjectRepository(RailwayLine)
//     private railwayRepository: Repository<RailwayLine>,
//   ) {}

//   // Koordinatalardan LINESTRING yaratish
//   private coordinatesToLineString(coordinates: { lat: number; lng: number }[]): string {
//     const points = coordinates.map(coord => `${coord.lng} ${coord.lat}`).join(', ');
//     return `SRID=4326;LINESTRING(${points})`;
//   }

//   // Barcha railway linelarni olish
//   async findAll(): Promise<any[]> {
//     const lines = await this.railwayRepository
//       .createQueryBuilder('railway')
//       .select([
//         'railway.id',
//         'railway.name',
//         'railway.line_type',
//         'railway.description',
//         'railway.created_at',
//         'ST_AsGeoJSON(railway.geom) as geojson'
//       ])
//       .getRawMany();

//     return lines.map(line => ({
//       id: line.railway_id,
//       name: line.railway_name,
//       line_type: line.railway_line_type,
//       description: line.railway_description,
//       created_at: line.railway_created_at,
//       geometry: JSON.parse(line.geojson)
//     }));
//   }

//   // ID bo'yicha topish
//   async findOne(id: number): Promise<any> {
//     const line = await this.railwayRepository
//       .createQueryBuilder('railway')
//       .select([
//         'railway.id',
//         'railway.name',
//         'railway.line_type',
//         'railway.description',
//         'railway.created_at',
//         'ST_AsGeoJSON(railway.geom) as geojson'
//       ])
//       .where('railway.id = :id', { id })
//       .getRawOne();

//     if (!line) {
//       throw new NotFoundException(`Railway line with ID ${id} not found`);
//     }

//     return {
//       id: line.railway_id,
//       name: line.railway_name,
//       line_type: line.railway_line_type,
//       description: line.railway_description,
//       created_at: line.railway_created_at,
//       geometry: JSON.parse(line.geojson)
//     };
//   }

//   // Yangi railway line yaratish
//   async create(createDto: CreateRailwayLineDto): Promise<RailwayLine> {
//     const lineString = this.coordinatesToLineString(createDto.coordinates);

//     const railway = this.railwayRepository.create({
//       geom: lineString,
//       name: createDto.name,
//       line_type: createDto.line_type,
//       description: createDto.description
//     });

//     return await this.railwayRepository.save(railway);
//   }

//   // Railway line yangilash
//   async update(id: number, updateDto: UpdateRailwayLineDto): Promise<RailwayLine> {
//     const railway = await this.railwayRepository.findOne({ where: { id } });

//     if (!railway) {
//       throw new NotFoundException(`Railway line with ID ${id} not found`);
//     }

//     if (updateDto.coordinates) {
//       railway.geom = this.coordinatesToLineString(updateDto.coordinates);
//     }

//     if (updateDto.name !== undefined) railway.name = updateDto.name;
//     if (updateDto.line_type !== undefined) railway.line_type = updateDto.line_type;
//     if (updateDto.description !== undefined) railway.description = updateDto.description;

//     return await this.railwayRepository.save(railway);
//   }

//   // Railway line o'chirish
//   async remove(id: number): Promise<void> {
//     const result = await this.railwayRepository.delete(id);

//     if (result.affected === 0) {
//       throw new NotFoundException(`Railway line with ID ${id} not found`);
//     }
//   }

//   // Bounds ichidagi railway linelarni olish
//   async findInBounds(minLat: number, minLng: number, maxLat: number, maxLng: number): Promise<any[]> {
//     const bbox = `SRID=4326;POLYGON((${minLng} ${minLat}, ${maxLng} ${minLat}, ${maxLng} ${maxLat}, ${minLng} ${maxLat}, ${minLng} ${minLat}))`;

//     const lines = await this.railwayRepository
//       .createQueryBuilder('railway')
//       .select([
//         'railway.id',
//         'railway.name',
//         'railway.line_type',
//         'ST_AsGeoJSON(railway.geom) as geojson'
//       ])
//       .where(`ST_Intersects(railway.geom, ST_GeomFromText('${bbox}'))`)
//       .getRawMany();

//     return lines.map(line => ({
//       id: line.railway_id,
//       name: line.railway_name,
//       line_type: line.railway_line_type,
//       geometry: JSON.parse(line.geojson)
//     }));
//   }
// }

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RailwayLine } from '../entities/railway-line.entity';
import { CreateRailwayLineDto, UpdateRailwayLineDto } from '../dto/railway-line.dto';

@Injectable()
export class RailwayService {
  constructor(
    @InjectRepository(RailwayLine)
    private railwayRepository: Repository<RailwayLine>,
  ) { }

  // Koordinatalardan LINESTRING yaratish (WKT format)
  private coordinatesToLineString(coordinates: { lat: number; lng: number }[]): string {
    const points = coordinates.map(coord => `${coord.lng} ${coord.lat}`).join(', ');
    return `LINESTRING(${points})`;
  }

  // Barcha railway linelarni olish
  async findAll(): Promise<any[]> {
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

  // ID bo'yicha topish
  async findOne(id: number): Promise<any> {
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
      throw new NotFoundException(`Railway line with ID ${id} not found`);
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

  // Yangi railway line yaratish
  async create(createDto: CreateRailwayLineDto): Promise<RailwayLine> {
    const lineStringWKT = this.coordinatesToLineString(createDto.coordinates);

    // Raw query ishlatib to'g'ri saqlash
    const result = await this.railwayRepository.query(
      `INSERT INTO railway_line (geom, name, line_type, description) 
       VALUES (ST_GeomFromText($1, 4326)::geography, $2, $3, $4) 
       RETURNING id, created_at`,
      [lineStringWKT, createDto.name, createDto.line_type, createDto.description]
    );

    return result[0];
  }

  // Railway line yangilash
  async update(id: number, updateDto: UpdateRailwayLineDto): Promise<RailwayLine> {
    const railway = await this.railwayRepository.findOne({ where: { id } });

    if (!railway) {
      throw new NotFoundException(`Railway line with ID ${id} not found`);
    }

    if (updateDto.coordinates) {
      const lineStringWKT = this.coordinatesToLineString(updateDto.coordinates);
      await this.railwayRepository.query(
        `UPDATE railway_line SET geom = ST_GeomFromText($1, 4326)::geography WHERE id = $2`,
        [lineStringWKT, id]
      );
    }

    if (updateDto.name !== undefined) railway.name = updateDto.name;
    if (updateDto.line_type !== undefined) railway.line_type = updateDto.line_type;
    if (updateDto.description !== undefined) railway.description = updateDto.description;

    return await this.railwayRepository.save(railway);
  }

  // Railway line o'chirish
  async remove(id: number): Promise<void> {
    const result = await this.railwayRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Railway line with ID ${id} not found`);
    }
  }

  // Bounds ichidagi railway linelarni olish
  async findInBounds(minLat: number, minLng: number, maxLat: number, maxLng: number): Promise<any[]> {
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
}
