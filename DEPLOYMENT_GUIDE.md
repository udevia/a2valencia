# Guía de Despliegue en Portainer

## Prerrequisitos
- Servidor con Docker y Docker Compose instalados
- Portainer instalado y configurado
- Dominio apuntando al servidor (opcional pero recomendado)
- SSL/TLS configurado (recomendado para producción)

---

## Paso 1: Preparar el Repositorio

### 1.1 Subir cambios a Git
```bash
git add .
git commit -m "feat: reestructuración completa en 3 divisiones de negocio"
git push origin main
```

### 1.2 Crear archivo .env.production
El archivo `.env.production` ya está creado. **IMPORTANTE**: Cambia las siguientes variables antes de desplegar:
- `NEXT_PUBLIC_SITE_URL`: Tu dominio real
- `NEXTAUTH_SECRET`: Genera uno nuevo con `openssl rand -base64 32`
- `JWT_SECRET`: Genera uno nuevo con `openssl rand -base64 32`

---

## Paso 2: Configurar Portainer

### Opción A: Usando Stacks (Recomendado)

#### 2.1 Acceder a Portainer
1. Ingresa a tu instancia de Portainer (ej: `https://portainer.tudominio.com`)
2. Selecciona tu entorno (Docker o Swarm)

#### 2.2 Crear un Nuevo Stack
1. Ve a **Stacks** en el menú lateral
2. Haz clic en **+ Add stack**
3. Nombre: `a2-valencia-web`
4. Selecciona **Web Editor** o **Repository**

#### 2.3 Si usas Web Editor:
Copia y pega el contenido completo del `docker-compose.yml`:

```yaml
version: '3.8'

services:
  web:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://a2_user:a2_password@db:5432/a2_valencia
      - REDIS_URL=redis://redis:6379
      - NEXT_PUBLIC_SITE_URL=https://tudominio.com
      - NODE_ENV=production
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    networks:
      - a2_network
    restart: unless-stopped

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=a2_user
      - POSTGRES_PASSWORD=a2_password
      - POSTGRES_DB=a2_valencia
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./docker/postgres/init.sql:/docker-entrypoint-initdb.d/init.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U a2_user -d a2_valencia"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - a2_network
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    networks:
      - a2_network
    restart: unless-stopped

volumes:
  postgres_data:

networks:
  a2_network:
    driver: bridge
```

#### 2.4 Si usas Repository (Git):
1. Selecciona **Repository** como método de despliegue
2. URL del repositorio: `https://github.com/tu-usuario/a2-valencia.git`
3. Branch: `main`
4. Path al compose: `docker-compose.yml`
5. Environment variables: Agrega las del archivo `.env.production`

#### 2.5 Desplegar el Stack
1. Haz clic en **Deploy the stack**
2. Espera a que todos los servicios estén en estado **Running** (puede tomar 3-5 minutos la primera vez)

---

## Paso 3: Verificar el Despliegue

### 3.1 Verificar Logs
En Portainer, ve a **Containers** y revisa los logs de cada servicio:
- `a2-valencia-web-web-1`: La aplicación Next.js
- `a2-valencia-web-db-1`: PostgreSQL
- `a2-valencia-web-redis-1`: Redis

### 3.2 Probar la Aplicación
Accede a: `http://tu-servidor-ip:3000`

Deberías ver la página principal con las 3 divisiones:
- Partner a2 Softway
- Servicios Web
- Soluciones Propias

---

## Paso 4: Configuración Avanzada (Opcional)

### 4.1 Agregar Nginx como Reverse Proxy
Si quieres usar dominios personalizados y SSL:

1. Crea una red externa en Portainer:
   - Ve a **Networks** → **+ Add network**
   - Nombre: `proxy-network`
   - Driver: `bridge`

2. Modifica el `docker-compose.yml` para agregar Nginx Proxy Manager o Traefik

### 4.2 Configurar SSL con Let's Encrypt
Usando Nginx Proxy Manager (recomendado para principiantes):
1. Despliega Nginx Proxy Manager desde Portainer Templates
2. Configura el proxy host para `tudominio.com` → `a2-valencia-web-web-1:3000`
3. Solicita certificado SSL desde la interfaz de NPM

### 4.3 Backup Automático de Base de Datos
Agrega este servicio al docker-compose.yml:

```yaml
  backup:
    image: prodrigestivill/postgres-backup-local
    environment:
      - POSTGRES_HOST=db
      - POSTGRES_DB=a2_valencia
      - POSTGRES_USER=a2_user
      - POSTGRES_PASSWORD=a2_password
      - SCHEDULE=@daily
      - BACKUP_KEEP_DAYS=7
    volumes:
      - ./backups:/backups
    networks:
      - a2_network
```

---

## Paso 5: Monitoreo y Mantenimiento

### 5.1 Verificar Estado
- En Portainer, revisa que todos los contenedores estén **Running**
- Revisa los logs periódicamente buscando errores

### 5.2 Actualizar la Aplicación
```bash
# En el servidor o desde Portainer Stack
docker-compose pull
docker-compose up -d --build
```

O desde Portainer UI:
1. Ve a **Stacks** → Selecciona tu stack
2. Haz clic en **Update**
3. Marca **Pull latest image** y **Recreate**

### 5.3 Acceder a la Base de Datos
```bash
# Desde el servidor
docker exec -it a2-valencia-web-db-1 psql -U a2_user -d a2_valencia

# Consultas útiles:
SELECT * FROM categorias;
SELECT COUNT(*) FROM productos;
```

---

## Troubleshooting

### Error: "Database not ready"
- Verifica que el healthcheck de PostgreSQL esté pasando
- Revisa los logs del contenedor `db`
- Aumenta el tiempo de espera en `depends_on`

### Error: "Build failed"
- Verifica que `package.json` y `package-lock.json` estén actualizados
- Revisa los logs del servicio `web` durante el build
- Asegúrate de tener suficiente memoria RAM (mínimo 2GB recomendados)

### Error: "Connection refused" en puerto 3000
- Verifica que el puerto 3000 no esté en uso por otro servicio
- Revisa los firewall rules del servidor
- Confirma que `EXPOSE 3000` esté en el Dockerfile

---

## Seguridad Recomendada

1. **Cambiar contraseñas por defecto** en `.env.production`
2. **No exponer puertos de base de datos** públicamente (remover `ports` de `db` en producción)
3. **Usar HTTPS** siempre en producción
4. **Configurar firewall** (UFW o iptables) para permitir solo puertos necesarios
5. **Actualizar regularmente** imágenes Docker y dependencias

---

## Soporte

Para problemas específicos de Portainer, consulta: https://docs.portainer.io/
Para problemas de Next.js: https://nextjs.org/docs
