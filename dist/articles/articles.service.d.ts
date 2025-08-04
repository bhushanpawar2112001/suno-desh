import { Model } from 'mongoose';
import { Article, ArticleDocument } from './schemas/article.schema';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
export declare class ArticlesService {
    private articleModel;
    constructor(articleModel: Model<ArticleDocument>);
    create(createArticleDto: CreateArticleDto, authorId: string): Promise<Article>;
    findAll(query?: any): Promise<Article[]>;
    findOne(id: string): Promise<Article>;
    findBySlug(slug: string): Promise<Article>;
    update(id: string, updateArticleDto: UpdateArticleDto): Promise<Article>;
    remove(id: string): Promise<void>;
    incrementViewCount(id: string): Promise<void>;
    getFeaturedArticles(): Promise<Article[]>;
}
