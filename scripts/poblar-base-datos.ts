import pool from '../src/db/index.js';
import fs from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'public', 'uploads', 'a2-oficial', 'productos.json');

async function seed() {
    console.log('Conectando a PostgreSQL para poblar catálogo...');
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        
        // Ensure Categories exist
        const catQuery = await client.query(`SELECT id FROM categorias WHERE nombre = 'Software a2 Softway'`);
        const catId = catQuery.rows[0]?.id || 1;

        if (fs.existsSync(DATA_FILE)) {
            const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
            for (const prod of data) {
                console.log(`Insertando en DB: ${prod.titulo}`);
                await client.query(`
                    INSERT INTO productos 
                    (codigo_sku, titulo, slug, descripcion_corta, descripcion_detallada, especificaciones, imagen_principal, es_digital, es_oficial_a2, origen_url_a2, categoria_id) 
                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
                    ON CONFLICT (codigo_sku) DO UPDATE SET 
                        titulo = EXCLUDED.titulo,
                        descripcion_corta = EXCLUDED.descripcion_corta,
                        descripcion_detallada = EXCLUDED.descripcion_detallada
                `, [
                    prod.codigo_sku, prod.titulo, prod.slug, prod.descripcion_corta, prod.descripcion_detallada, 
                    JSON.stringify(prod.especificaciones), prod.imagen_principal, prod.es_digital, prod.es_oficial_a2, 
                    prod.origen_url_a2, catId
                ]);
            }
        } else {
            console.log('No se encontró el archivo de productos extraídos.');
        }

        // Insert own products
        await client.query(`
            INSERT INTO productos 
            (codigo_sku, titulo, slug, descripcion_corta, descripcion_detallada, precio_usd, es_digital, es_oficial_a2, categoria_id) 
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, (SELECT id FROM categorias WHERE nombre = 'Desarrollo Web y Apps' LIMIT 1))
            ON CONFLICT (codigo_sku) DO NOTHING
        `, [
            'DEV-WEB-001', 'Tienda Virtual E-commerce', 'tienda-virtual-ecommerce', 
            'Desarrollo de e-commerce completo con Next.js y Tailwind', 
            'Diseño premium, panel autogestionable, pasarelas de pago incluidas.', 
            450.00, true, false
        ]);

        await client.query('COMMIT');
        console.log('Catálogo híbrido poblado exitosamente.');
    } catch (e) {
        await client.query('ROLLBACK');
        console.error('Error poblando DB', e);
    } finally {
        client.release();
    }
}

seed().catch(console.error).finally(() => process.exit(0));
