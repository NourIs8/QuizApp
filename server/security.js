const crypto = require('node:crypto');

function safeEqual(left, right) {
    const leftBuffer = Buffer.from(left || '');
    const rightBuffer = Buffer.from(right || '');
    return leftBuffer.length === rightBuffer.length && crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function requireCsrf(req, res, next) {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
        next();
        return;
    }

    const origin = req.get('origin');
    if (origin && origin !== `${req.protocol}://${req.get('host')}`) {
        res.status(403).json({ error: 'Request origin was not accepted.' });
        return;
    }

    if (!req.session.csrfToken || !safeEqual(req.get('x-csrf-token'), req.session.csrfToken)) {
        res.status(403).json({ error: 'Your session expired. Refresh the page and try again.' });
        return;
    }

    next();
}

function requireUser(req, res, next) {
    if (!req.session.user) {
        res.status(401).json({ error: 'Please sign in to continue.' });
        return;
    }

    next();
}

function requireAdmin(req, res, next) {
    if (!req.session.user || req.session.user.role !== 'admin') {
        res.status(403).json({ error: 'Administrator access is required.' });
        return;
    }

    next();
}

module.exports = { requireAdmin, requireCsrf, requireUser };
