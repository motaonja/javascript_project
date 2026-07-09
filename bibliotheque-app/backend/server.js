const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Configuration de la base de données
const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '', // Mot de passe par défaut XAMPP
    database: 'bibliotheque_db',
    port: 3306
};

// Création du pool de connexions
const pool = mysql.createPool(dbConfig);

// Routes pour les livres
app.get('/api/livres', async (req, res) => {
    try {
        const { search } = req.query;
        let query = `
            SELECT l.*, a.nom as auteur_nom, a.prenom as auteur_prenom, c.nom as categorie_nom
            FROM livres l
            LEFT JOIN auteurs a ON l.auteur_id = a.id
            LEFT JOIN categories c ON l.categorie_id = c.id
        `;
        let params = [];
        
        if (search) {
            query += ` WHERE l.titre LIKE ? OR a.nom LIKE ? OR a.prenom LIKE ?`;
            const searchTerm = `%${search}%`;
            params = [searchTerm, searchTerm, searchTerm];
        }
        
        query += ` ORDER BY l.titre`;
        
        const [rows] = await pool.execute(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/livres/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT l.*, a.nom as auteur_nom, a.prenom as auteur_prenom, c.nom as categorie_nom
            FROM livres l
            LEFT JOIN auteurs a ON l.auteur_id = a.id
            LEFT JOIN categories c ON l.categorie_id = c.id
            WHERE l.id = ?
        `, [req.params.id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Livre non trouvé' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/livres', async (req, res) => {
    const { titre, isbn, auteur_id, categorie_id, date_publication, nombre_pages, editeur, langue, resume, quantite_totale } = req.body;
    try {
        const [result] = await pool.execute(`
            INSERT INTO livres (titre, isbn, auteur_id, categorie_id, date_publication, nombre_pages, editeur, langue, resume, quantite_totale, quantite_disponible)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [titre, isbn, auteur_id, categorie_id, date_publication, nombre_pages, editeur, langue, resume, quantite_totale, quantite_totale]);
        
        res.status(201).json({ id: result.insertId, message: 'Livre ajouté avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/livres/:id', async (req, res) => {
    const { titre, isbn, auteur_id, categorie_id, date_publication, nombre_pages, editeur, langue, resume, quantite_totale } = req.body;
    try {
        await pool.execute(`
            UPDATE livres 
            SET titre = ?, isbn = ?, auteur_id = ?, categorie_id = ?, date_publication = ?, 
                nombre_pages = ?, editeur = ?, langue = ?, resume = ?, quantite_totale = ?
            WHERE id = ?
        `, [titre, isbn, auteur_id, categorie_id, date_publication, nombre_pages, editeur, langue, resume, quantite_totale, req.params.id]);
        
        res.json({ message: 'Livre mis à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/livres/:id', async (req, res) => {
    try {
        await pool.execute('DELETE FROM livres WHERE id = ?', [req.params.id]);
        res.json({ message: 'Livre supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Routes pour les auteurs
app.get('/api/auteurs', async (req, res) => {
    try {
        const { search } = req.query;
        let query = 'SELECT * FROM auteurs';
        let params = [];
        
        if (search) {
            query += ' WHERE nom LIKE ? OR prenom LIKE ?';
            const searchTerm = `%${search}%`;
            params = [searchTerm, searchTerm];
        }
        
        query += ' ORDER BY nom, prenom';
        
        const [rows] = await pool.execute(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/auteurs/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM auteurs WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Auteur non trouvé' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/auteurs', async (req, res) => {
    const { nom, prenom, date_naissance, nationalite } = req.body;
    try {
        const [result] = await pool.execute(`
            INSERT INTO auteurs (nom, prenom, date_naissance, nationalite)
            VALUES (?, ?, ?, ?)
        `, [nom, prenom, date_naissance, nationalite]);
        
        res.status(201).json({ id: result.insertId, message: 'Auteur ajouté avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/auteurs/:id', async (req, res) => {
    const { nom, prenom, date_naissance, nationalite } = req.body;
    try {
        await pool.execute(`
            UPDATE auteurs 
            SET nom = ?, prenom = ?, date_naissance = ?, nationalite = ?
            WHERE id = ?
        `, [nom, prenom, date_naissance, nationalite, req.params.id]);
        
        res.json({ message: 'Auteur mis à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/auteurs/:id', async (req, res) => {
    try {
        await pool.execute('DELETE FROM auteurs WHERE id = ?', [req.params.id]);
        res.json({ message: 'Auteur supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Routes pour les catégories
app.get('/api/categories', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM categories ORDER BY nom');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/categories/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM categories WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Catégorie non trouvée' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/categories', async (req, res) => {
    const { nom, description } = req.body;
    try {
        const [result] = await pool.execute(`
            INSERT INTO categories (nom, description) VALUES (?, ?)
        `, [nom, description]);
        
        res.status(201).json({ id: result.insertId, message: 'Catégorie ajoutée avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/categories/:id', async (req, res) => {
    const { nom, description } = req.body;
    try {
        await pool.execute(`
            UPDATE categories SET nom = ?, description = ? WHERE id = ?
        `, [nom, description, req.params.id]);
        
        res.json({ message: 'Catégorie mise à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/categories/:id', async (req, res) => {
    try {
        await pool.execute('DELETE FROM categories WHERE id = ?', [req.params.id]);
        res.json({ message: 'Catégorie supprimée avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Routes pour les membres
app.get('/api/membres', async (req, res) => {
    try {
        const { search } = req.query;
        let query = 'SELECT * FROM membres';
        let params = [];
        
        if (search) {
            query += ' WHERE nom LIKE ? OR prenom LIKE ? OR email LIKE ?';
            const searchTerm = `%${search}%`;
            params = [searchTerm, searchTerm, searchTerm];
        }
        
        query += ' ORDER BY nom, prenom';
        
        const [rows] = await pool.execute(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/membres/:id', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM membres WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Membre non trouvé' });
        }
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/membres', async (req, res) => {
    const { nom, prenom, email, telephone, adresse } = req.body;
    try {
        const [result] = await pool.execute(`
            INSERT INTO membres (nom, prenom, email, telephone, adresse)
            VALUES (?, ?, ?, ?, ?)
        `, [nom, prenom, email, telephone, adresse]);
        
        res.status(201).json({ id: result.insertId, message: 'Membre ajouté avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/membres/:id', async (req, res) => {
    const { nom, prenom, email, telephone, adresse } = req.body;
    try {
        await pool.execute(`
            UPDATE membres 
            SET nom = ?, prenom = ?, email = ?, telephone = ?, adresse = ?
            WHERE id = ?
        `, [nom, prenom, email, telephone, adresse, req.params.id]);
        
        res.json({ message: 'Membre mis à jour avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/membres/:id', async (req, res) => {
    try {
        await pool.execute('DELETE FROM membres WHERE id = ?', [req.params.id]);
        res.json({ message: 'Membre supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Routes pour les emprunts
app.get('/api/emprunts', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT e.*, l.titre as livre_titre, m.nom as membre_nom, m.prenom as membre_prenom,
                   CASE 
                       WHEN e.date_retour_effective IS NOT NULL THEN 'retourne'
                       WHEN e.date_retour_prevue < CURDATE() THEN 'en_retard'
                       ELSE 'en_cours'
                   END as statut
            FROM emprunts e
            JOIN livres l ON e.livre_id = l.id
            JOIN membres m ON e.membre_id = m.id
            ORDER BY e.date_emprunt DESC
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/emprunts', async (req, res) => {
    const { livre_id, membre_id, date_retour_prevue } = req.body;
    
    try {
        // Vérifier la disponibilité du livre
        const [livre] = await pool.execute('SELECT quantite_disponible FROM livres WHERE id = ?', [livre_id]);
        
        if (livre.length === 0 || livre[0].quantite_disponible <= 0) {
            return res.status(400).json({ error: 'Livre non disponible' });
        }
        
        // Créer l'emprunt
        const [result] = await pool.execute(`
            INSERT INTO emprunts (livre_id, membre_id, date_emprunt, date_retour_prevue)
            VALUES (?, ?, CURDATE(), ?)
        `, [livre_id, membre_id, date_retour_prevue]);
        
        // Décrémenter la quantité disponible
        await pool.execute(`
            UPDATE livres SET quantite_disponible = quantite_disponible - 1 WHERE id = ?
        `, [livre_id]);
        
        res.status(201).json({ id: result.insertId, message: 'Emprunt créé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/api/emprunts/:id/retour', async (req, res) => {
    try {
        // Récupérer l'emprunt
        const [emprunt] = await pool.execute('SELECT livre_id FROM emprunts WHERE id = ?', [req.params.id]);
        
        if (emprunt.length === 0) {
            return res.status(404).json({ error: 'Emprunt non trouvé' });
        }
        
        // Marquer comme retourné
        await pool.execute(`
            UPDATE emprunts 
            SET date_retour_effective = CURDATE()
            WHERE id = ?
        `, [req.params.id]);
        
        // Incrémenter la quantité disponible
        await pool.execute(`
            UPDATE livres SET quantite_disponible = quantite_disponible + 1 WHERE id = ?
        `, [emprunt[0].livre_id]);
        
        res.json({ message: 'Retour enregistré avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Route de statistiques
app.get('/api/statistiques', async (req, res) => {
    try {
        const [totalLivres] = await pool.execute('SELECT COUNT(*) as count FROM livres');
        const [totalMembres] = await pool.execute('SELECT COUNT(*) as count FROM membres');
        const [empruntsActifs] = await pool.execute('SELECT COUNT(*) as count FROM emprunts WHERE date_retour_effective IS NULL');
        const [livresDisponibles] = await pool.execute('SELECT SUM(quantite_disponible) as count FROM livres');
        
        res.json({
            totalLivres: totalLivres[0].count,
            totalMembres: totalMembres[0].count,
            empruntsActifs: empruntsActifs[0].count,
            livresDisponibles: livresDisponibles[0].count || 0
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Route pour les activités récentes
app.get('/api/activites-recentes', async (req, res) => {
    try {
        const [emprunts] = await pool.execute(`
            SELECT 'emprunt' as type, 
                   CONCAT('Emprunt du livre "', l.titre, '"') as description,
                   e.date_emprunt as date,
                   CONCAT(m.prenom, ' ', m.nom) as user
            FROM emprunts e
            JOIN livres l ON e.livre_id = l.id
            JOIN membres m ON e.membre_id = m.id
            WHERE e.date_emprunt >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            ORDER BY e.date_emprunt DESC
            LIMIT 5
        `);
        
        const [retours] = await pool.execute(`
            SELECT 'retour' as type,
                   CONCAT('Retour du livre "', l.titre, '"') as description,
                   e.date_retour_effective as date,
                   CONCAT(m.prenom, ' ', m.nom) as user
            FROM emprunts e
            JOIN livres l ON e.livre_id = l.id
            JOIN membres m ON e.membre_id = m.id
            WHERE e.date_retour_effective >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            ORDER BY e.date_retour_effective DESC
            LIMIT 5
        `);
        
        // Combiner et trier les activités
        const activities = [...emprunts, ...retours]
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 10)
            .map((activity, index) => ({
                id: index + 1,
                ...activity
            }));
        
        res.json(activities);
    } catch (error) {
        console.error('Erreur activités récentes:', error);
        res.status(500).json({ error: error.message });
    }
});

// Route pour les livres populaires
app.get('/api/livres-populaires', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT l.id, l.titre, 
                   CONCAT(a.prenom, ' ', a.nom) as auteur,
                   COUNT(e.id) as emprunts_count,
                   l.quantite_disponible > 0 as disponible
            FROM livres l
            LEFT JOIN auteurs a ON l.auteur_id = a.id
            LEFT JOIN emprunts e ON l.id = e.livre_id
            GROUP BY l.id, l.titre, a.prenom, a.nom, l.quantite_disponible
            ORDER BY emprunts_count DESC, l.titre
            LIMIT 5
        `);
        
        res.json(rows);
    } catch (error) {
        console.error('Erreur livres populaires:', error);
        res.status(500).json({ error: error.message });
    }
});

// Route pour les statistiques mensuelles
app.get('/api/statistiques-mensuelles', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT 
                MONTH(date_emprunt) as mois,
                MONTHNAME(date_emprunt) as nom_mois,
                COUNT(*) as emprunts
            FROM emprunts 
            WHERE YEAR(date_emprunt) = YEAR(CURDATE())
            GROUP BY MONTH(date_emprunt), MONTHNAME(date_emprunt)
            ORDER BY MONTH(date_emprunt)
        `);
        
        res.json(rows);
    } catch (error) {
        console.error('Erreur statistiques mensuelles:', error);
        res.status(500).json({ error: error.message });
    }
});

// Route pour les statistiques par catégorie
app.get('/api/statistiques-categories', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT c.nom, COUNT(l.id) as nombre_livres
            FROM categories c
            LEFT JOIN livres l ON c.id = l.categorie_id
            GROUP BY c.id, c.nom
            ORDER BY nombre_livres DESC
        `);
        
        res.json(rows);
    } catch (error) {
        console.error('Erreur statistiques catégories:', error);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});