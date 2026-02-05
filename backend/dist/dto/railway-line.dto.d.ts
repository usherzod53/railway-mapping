declare class CoordinateDto {
    lat: number;
    lng: number;
}
export declare class CreateRailwayLineDto {
    coordinates: CoordinateDto[];
    name?: string;
    line_type?: string;
    description?: string;
}
export declare class UpdateRailwayLineDto {
    coordinates?: CoordinateDto[];
    name?: string;
    line_type?: string;
    description?: string;
}
export {};
