import { ArticleStatus } from '../schemas/article.schema';
export declare class CreateArticleDto {
    title: string;
    slug: string;
    content: string;
    excerpt?: string;
    featuredImage?: string;
    tags?: string[];
    category: string;
    status?: ArticleStatus;
    isFeatured?: boolean;
}
