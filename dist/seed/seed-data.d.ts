import { Model } from 'mongoose';
import { UserDocument } from '../users/schemas/user.schema';
import { CategoryDocument } from '../categories/schemas/category.schema';
import { ArticleDocument } from '../articles/schemas/article.schema';
export declare class SeedService {
    private userModel;
    private categoryModel;
    private articleModel;
    constructor(userModel: Model<UserDocument>, categoryModel: Model<CategoryDocument>, articleModel: Model<ArticleDocument>);
    seedData(): Promise<void>;
}
