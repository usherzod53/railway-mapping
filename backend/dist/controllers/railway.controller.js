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
exports.RailwayController = void 0;
const common_1 = require("@nestjs/common");
const railway_service_1 = require("../services/railway.service");
const railway_line_dto_1 = require("../dto/railway-line.dto");
let RailwayController = class RailwayController {
    constructor(railwayService) {
        this.railwayService = railwayService;
    }
    async findAll(bounds) {
        if (bounds) {
            const [minLat, minLng, maxLat, maxLng] = bounds.split(',').map(Number);
            return this.railwayService.findInBounds(minLat, minLng, maxLat, maxLng);
        }
        return this.railwayService.findAll();
    }
    async findOne(id) {
        return this.railwayService.findOne(id);
    }
    async create(createDto) {
        console.log(createDto);
        return this.railwayService.create(createDto);
    }
    async update(id, updateDto) {
        return this.railwayService.update(id, updateDto);
    }
    async remove(id) {
        await this.railwayService.remove(id);
    }
};
exports.RailwayController = RailwayController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('bounds')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], RailwayController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RailwayController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [railway_line_dto_1.CreateRailwayLineDto]),
    __metadata("design:returntype", Promise)
], RailwayController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)(common_1.ValidationPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, railway_line_dto_1.UpdateRailwayLineDto]),
    __metadata("design:returntype", Promise)
], RailwayController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RailwayController.prototype, "remove", null);
exports.RailwayController = RailwayController = __decorate([
    (0, common_1.Controller)('api/railway-lines'),
    __metadata("design:paramtypes", [railway_service_1.RailwayService])
], RailwayController);
//# sourceMappingURL=railway.controller.js.map