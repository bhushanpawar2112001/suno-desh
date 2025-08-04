import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
export declare class ArticlesController {
    private readonly articlesService;
    constructor(articlesService: ArticlesService);
    create(createArticleDto: CreateArticleDto): Promise<import("./schemas/article.schema").Article>;
    findAll(query: any): Promise<import("./schemas/article.schema").Article[]>;
    getFeatured(): Promise<import("./schemas/article.schema").Article[]>;
    findOne(id: string): Promise<import("./schemas/article.schema").Article>;
    findBySlug(slug: string): Promise<import("./schemas/article.schema").Article>;
    update(id: string, updateArticleDto: UpdateArticleDto): Promise<import("./schemas/article.schema").Article>;
    remove(id: string): Promise<void>;
    incrementView(id: string): Promise<void>;
}
