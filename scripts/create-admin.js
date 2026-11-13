require('dotenv').config();

const bcrypt = require('bcryptjs');
const pool = require('../server/db');

async function createAdmin() {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;
    const username = process.env.ADMIN_USERNAME?.trim() || 'admin';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Set ADMIN_EMAIL to a valid email address before creating the admin.');
    }
    if (!password || password.length < 12 || Buffer.byteLength(password, 'utf8') > 72) {
        throw new Error('Set ADMIN_PASSWORD to a unique password between 12 and 72 characters.');
    }
    if (!/^[\p{L}\p{N}_-]{3,40}$/u.test(username)) {
        throw new Error('ADMIN_USERNAME must be 3–40 letters, numbers, underscores, or hyphens.');
    }

    try {
        const passwordHash = await bcrypt.hash(password, 12);
        await pool.execute(
            `INSERT INTO users (username, email, password_hash, role)
             VALUES (?, ?, ?, 'admin')
             ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'admin'`,
            [username, email, passwordHash]
        );
        console.log(`Administrator account ready for ${email}.`);
    } finally {
        await pool.end();
    }
}

createAdmin().catch(error => {
    console.error('Unable to create the administrator account.', error);
    process.exitCode = 1;
});
