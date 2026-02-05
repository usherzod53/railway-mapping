"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RailwayModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const railway_line_entity_1 = require("../entities/railway-line.entity");
const railway_service_1 = require("../services/railway.service");
const railway_controller_1 = require("../controllers/railway.controller");
let RailwayModule = class RailwayModule {
};
exports.RailwayModule = RailwayModule;
exports.RailwayModule = RailwayModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([railway_line_entity_1.RailwayLine])],
        controllers: [railway_controller_1.RailwayController],
        providers: [railway_service_1.RailwayService],
        exports: [railway_service_1.RailwayService]
    })
], RailwayModule);
//# sourceMappingURL=railway.module.js.map