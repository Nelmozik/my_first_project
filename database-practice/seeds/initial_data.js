export async function seed(db) {
    await db.transaction(async trx => {
        const description = { name: 'Фантастика', description: 'Научная и социальная фантастика' };
        await trx('categories').insert(description).onConflict('name').ignore();
        const category = await trx('categories').where({ name: description.name }).first();
        const name = 'Александр Беляев';
        let author = await trx('authors').where({ name }).first();
        if (!author) {
            [author] = await trx('authors').insert({ name, birth_year: 1884, bio: 'Писатель-фантаст' }).returning('*');
        }
        await trx('books').insert({
            title: 'Человек-амфибия', author_id: author.id, category_id: category.id, year: 1928, isbn: 'demo-1928'
        }).onConflict('isbn').ignore();
    });
}
