import bcrypt from 'bcryptjs';
import { db } from '../db.js';

export const User = {
    byEmail: email => db('users').where({ email }).first(),
    byId: id => db('users').where({ id }).first(),
    async create({ email, password, role = 'user' }) {
        const password_hash = await bcrypt.hash(password, 12);
        const [user] = await db('users').insert({ email, password_hash, role }).returning('*');
        return user;
    },
    verifyPassword: (password, passwordHash) => bcrypt.compare(password, passwordHash),
    async update(id, { email, password }) {
        const updates = { updated_at: db.fn.now() };
        if (email !== undefined) updates.email = email;
        if (password !== undefined) updates.password_hash = await bcrypt.hash(password, 12);
        const [user] = await db('users').where({ id }).update(updates).returning('*');
        return user;
    },
    public({ id, email, role }) {
        return { id, email, role };
    }
};
