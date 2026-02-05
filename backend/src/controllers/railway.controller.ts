import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  ValidationPipe,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { RailwayService } from '../services/railway.service';
import { CreateRailwayLineDto, UpdateRailwayLineDto } from '../dto/railway-line.dto';

@Controller('api/railway-lines')
export class RailwayController {
  constructor(private readonly railwayService: RailwayService) { }

  @Get()
  async findAll(@Query('bounds') bounds?: string) {
    if (bounds) {
      const [minLat, minLng, maxLat, maxLng] = bounds.split(',').map(Number);
      return this.railwayService.findInBounds(minLat, minLng, maxLat, maxLng);
    }
    return this.railwayService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.railwayService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body(ValidationPipe) createDto: CreateRailwayLineDto) {
    console.log(createDto);
    return this.railwayService.create(createDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateDto: UpdateRailwayLineDto
  ) {
    return this.railwayService.update(id, updateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.railwayService.remove(id);
  }
}
