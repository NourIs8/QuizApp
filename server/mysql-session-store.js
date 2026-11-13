const session = require('express-session');

class MySqlSessionStore extends session.Store {
    constructor(pool, options = {}) {
        super();
        this.pool = pool;
        this.maxAge = options.maxAge || 1000 * 60 * 60 * 24 * 7;
    }

    get(sessionId, callback) {
        this.pool.execute(
            'SELECT expires_at, session_data FROM app_sessions WHERE session_id = ?',
            [sessionId]
        ).then(async ([rows]) => {
            if (rows.length === 0) {
                callback(null, null);
                return;
            }

            if (Number(rows[0].expires_at) <= Date.now()) {
                await this.destroy(sessionId, error => {
                    if (error) callback(error);
                    else callback(null, null);
                });
                return;
            }

            try {
                callback(null, JSON.parse(rows[0].session_data));
            } catch (error) {
                callback(error);
            }
        }).catch(callback);
    }

    set(sessionId, sessionData, callback = () => {}) {
        const expiresAt = sessionData.cookie && sessionData.cookie.expires
            ? new Date(sessionData.cookie.expires).getTime()
            : Date.now() + this.maxAge;

        this.pool.execute(
            `INSERT INTO app_sessions (session_id, expires_at, session_data)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE expires_at = VALUES(expires_at), session_data = VALUES(session_data)`,
            [sessionId, expiresAt, JSON.stringify(sessionData)]
        ).then(() => callback()).catch(callback);
    }

    destroy(sessionId, callback = () => {}) {
        this.pool.execute('DELETE FROM app_sessions WHERE session_id = ?', [sessionId])
            .then(() => callback())
            .catch(callback);
    }

    touch(sessionId, sessionData, callback = () => {}) {
        const expiresAt = sessionData.cookie && sessionData.cookie.expires
            ? new Date(sessionData.cookie.expires).getTime()
            : Date.now() + this.maxAge;

        this.pool.execute(
            'UPDATE app_sessions SET expires_at = ? WHERE session_id = ?',
            [expiresAt, sessionId]
        ).then(() => callback()).catch(callback);
    }
}

module.exports = MySqlSessionStore;
