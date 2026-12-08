export async function up(knex) {
    await knex.schema.createTable('users', table => {
        table.increments('id');
        table.string('email', 254).notNullable().unique();
        table.string('password_hash', 60).notNullable();
        table.enu('role', ['user', 'admin']).notNullable().defaultTo('user');
        table.timestamps(true, true);
    });
}

export async function down(knex) {
    await knex.schema.dropTable('users');
}
