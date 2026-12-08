export async function up(knex) {
    await knex.schema.createTable('authors', table => {
        table.increments('id');
        table.string('name').notNullable();
        table.text('bio');
        table.integer('birth_year');
        table.timestamps(true, true);
    });
    await knex.schema.createTable('categories', table => {
        table.increments('id');
        table.string('name').notNullable().unique();
        table.text('description');
        table.timestamps(true, true);
    });
    await knex.schema.createTable('books', table => {
        table.increments('id');
        table.string('title').notNullable();
        table.integer('author_id').notNullable().references('id').inTable('authors').onDelete('RESTRICT').index();
        table.integer('category_id').references('id').inTable('categories').onDelete('SET NULL').index();
        table.string('isbn').unique();
        table.integer('year');
        table.timestamps(true, true);
    });
}

export async function down(knex) {
    await knex.schema.dropTable('books');
    await knex.schema.dropTable('categories');
    await knex.schema.dropTable('authors');
}
