CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS productos (
    id SERIAL PRIMARY KEY,
    codigo_sku VARCHAR(50) UNIQUE NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    descripcion_corta TEXT,
    descripcion_detallada TEXT,
    especificaciones JSONB DEFAULT '{}'::jsonb,
    imagen_principal VARCHAR(500),
    galeria_imagenes JSONB DEFAULT '[]'::jsonb,
    precio_usd NUMERIC(12, 2) DEFAULT 0.00,
    precio_oferta_usd NUMERIC(12, 2),
    stock_disponible INT DEFAULT 0,
    es_digital BOOLEAN DEFAULT FALSE,
    es_oficial_a2 BOOLEAN DEFAULT FALSE,
    origen_url_a2 VARCHAR(500),
    categoria_id INT REFERENCES categorias(id),
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS videos (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    url_video VARCHAR(500) NOT NULL,
    plataforma VARCHAR(50) DEFAULT 'youtube',
    thumbnail_url VARCHAR(500),
    orden INT DEFAULT 0,
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS redes_sociales (
    id SERIAL PRIMARY KEY,
    plataforma VARCHAR(50) NOT NULL UNIQUE,
    nombre_display VARCHAR(100) NOT NULL,
    url_perfil VARCHAR(500) NOT NULL,
    handle VARCHAR(100),
    descripcion TEXT,
    seguidores_display VARCHAR(50),
    color_acento VARCHAR(20),
    orden INT DEFAULT 0,
    activo BOOLEAN DEFAULT TRUE,
    creado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    actualizado_en TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insertar categorías base
INSERT INTO categorias (nombre) VALUES 
('Software a2 Softway'),
('Equipos Fiscales y POS'),
('Desarrollo Web y Apps');

INSERT INTO videos (titulo, descripcion, url_video, plataforma, orden) VALUES
('Introducción a a2 Administrativo', 'Conoce las funcionalidades principales del software administrativo a2 Softway.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'youtube', 1),
('Configuración de Punto de Venta', 'Aprende a configurar tu módulo POS en minutos.', 'https://www.youtube.com/watch?v=jNQXAC9IVRw', 'youtube', 2),
('Reportes y Dashboards en a2', 'Genera reportes financieros y de inventario en tiempo real.', 'https://www.youtube.com/watch?v=M7lc1UVf-VE', 'youtube', 3);

INSERT INTO redes_sociales (plataforma, nombre_display, url_perfil, handle, descripcion, seguidores_display, orden) VALUES
('instagram', 'Instagram', 'https://instagram.com/a2valencia', '@a2valencia', 'Tips, tutoriales y novedades del ecosistema a2.', '2.4K', 1),
('facebook', 'Facebook', 'https://facebook.com/a2valencia', 'a2valencia', 'Comunidad de usuarios y soporte en vivo.', '5.1K', 2),
('youtube', 'YouTube', 'https://youtube.com/@a2valencia', '@a2valencia', 'Videos tutoriales y demos completas.', '1.8K', 3),
('whatsapp', 'WhatsApp', 'https://wa.me/584241234567', '+58 241-123-4567', 'Atención directa y cotizaciones al instante.', NULL, 4),
('tiktok', 'TikTok', 'https://tiktok.com/@a2valencia', '@a2valencia', 'Contenido rápido sobre productividad empresarial.', '890', 5),
('linkedin', 'LinkedIn', 'https://linkedin.com/company/a2valencia', 'a2valencia', 'Noticias corporativas y casos de éxito.', '1.2K', 6);
