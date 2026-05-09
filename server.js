import express from 'express';
import session from 'express-session';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use(session({
    secret: 'mi_secreto_super_seguro',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // false for local HTTP dev
        maxAge: 1000 * 60 * 60 * 24 // 1 day
    }
}));

// Admin credentials
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';

const dataDir = path.join(__dirname, 'data');
const dataFile = path.join(dataDir, 'content.json');

// Ensure data folder and file exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}
if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify({
        "hero_title": "Travel One - Your Next Adventure",
        "hero_desc": "Discover the most beautiful places in the world with Travel One. We curate the best experiences for your perfect getaway."
    }, null, 2));
}

// 1. Login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (username === ADMIN_USER && password === ADMIN_PASS) {
        req.session.isAuthenticated = true;
        res.json({ success: true, message: 'Autenticado correctamente' });
    } else {
        res.status(401).json({ success: false, message: 'Credenciales incorrectas' });
    }
});

// 2. Logout
app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true, message: 'Sesión cerrada' });
});

// 3. Check auth status
app.get('/api/check-auth', (req, res) => {
    if (req.session.isAuthenticated) {
        res.json({ isAuthenticated: true });
    } else {
        res.json({ isAuthenticated: false });
    }
});

// 4. Get content
app.get('/api/content', (req, res) => {
    fs.readFile(dataFile, 'utf8', (err, data) => {
        if (err) {
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
        res.json(JSON.parse(data));
    });
});

// Middleware to protect routes
const requireAuth = (req, res, next) => {
    if (req.session.isAuthenticated) {
        next();
    } else {
        res.status(401).json({ error: 'No autorizado' });
    }
};

// 5. Save content (merge with existing so we never lose keys not in the request)
app.post('/api/save', requireAuth, (req, res) => {
    const incoming = req.body;

    if (typeof incoming !== 'object' || incoming === null) {
        return res.status(400).json({ error: 'Formato de datos inválido' });
    }

    const merge = (existing, updates) => {
        const out = { ...existing };
        for (const key of Object.keys(updates)) {
            const upd = updates[key];
            if (typeof upd === 'object' && upd !== null && !Array.isArray(upd) && typeof existing[key] === 'object' && existing[key] !== null && !Array.isArray(existing[key])) {
                out[key] = merge(existing[key], upd);
            } else {
                out[key] = upd;
            }
        }
        return out;
    };

    fs.readFile(dataFile, 'utf8', (readErr, data) => {
        let existing = {};
        if (!readErr && data) {
            try {
                existing = JSON.parse(data);
            } catch (_) { }
        }
        const merged = merge(existing, incoming);

        fs.writeFile(dataFile, JSON.stringify(merged, null, 2), 'utf8', (err) => {
            if (err) {
                console.error('Error al guardar:', err);
                return res.status(500).json({ error: 'Error al guardar los cambios' });
            }
            res.json({ success: true, message: 'Cambios guardados correctamente' });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Backend API Server running at http://localhost:${PORT}`);
});
