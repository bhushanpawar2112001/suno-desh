import { SeedService } from './seed-data';
export declare class SeedController {
    private readonly seedService;
    constructor(seedService: SeedService);
    seedDatabase(): Promise<{
        message: string;
    }>;
}
