import { Document, Types } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { Category } from '../../categories/schemas/category.schema';
export type ArticleDocument = Article & Document;
export declare enum ArticleStatus {
    DRAFT = "draft",
    PUBLISHED = "published",
    ARCHIVED = "archived"
}
export declare class Article {
    title: string;
    titleHindi: string;
    slug: string;
    content: string;
    contentHindi: string;
    excerpt?: string;
    excerptHindi?: string;
    featuredImage?: string;
    tags: string[];
    category: Category;
    author: User;
    status: ArticleStatus;
    viewCount: number;
    likeCount: number;
    isFeatured: boolean;
    publishedAt?: Date;
    isActive: boolean;
}
export declare const ArticleSchema: import("mongoose").Schema<Article, import("mongoose").Model<Article, any, any, any, Document<unknown, any, Article> & Article & {
    _id: Types.ObjectId;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Article, Document<unknown, {}, import("mongoose").FlatRecord<Article>> & import("mongoose").FlatRecord<Article> & {
    _id: Types.ObjectId;
}>;
