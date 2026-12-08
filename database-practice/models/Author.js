import { db } from '../db.js';
import { Book } from './Book.js';
import { repository } from './repository.js';

export const Author = {
    ...repository('authors'),
    async books(id, page, limit) {
        const author = await this.find(id);
        if (!author) return null;
        const books = await Book.list(page, limit, db('books').where({ author_id: id }));
        return { author, books };
    }
};
