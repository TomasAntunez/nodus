# Configuración Docker + PostgreSQL + Prisma

## 🚀 Configuración completada

Se han creado los siguientes archivos:

1. **docker-compose.yml** - Configuración de PostgreSQL y pgAdmin
2. **prisma/schema.prisma** - Esquema base de Prisma con modelos de ejemplo
3. **.env** - Variables de entorno actualizadas

## 📋 Próximos pasos para completar la configuración

### 1. Instalar dependencias de Prisma

```bash
pnpm add prisma @prisma/client
pnpm add -D prisma
```

### 2. Levantar la base de datos

```bash
# Levantar PostgreSQL en Docker
docker-compose up -d postgres

# Verificar que esté funcionando
docker-compose ps
```

### 3. Configurar Prisma

```bash
# Generar el cliente de Prisma
npx prisma generate

# Crear y aplicar la primera migración
npx prisma migrate dev --name init

# (Opcional) Abrir Prisma Studio para ver la DB
npx prisma studio
```

### 4. Acceso a pgAdmin (opcional)

- URL: http://localhost:5050
- Email: admin@riskinsight.com
- Password: admin

Para conectar a la DB desde pgAdmin:

- Host: postgres (nombre del servicio en Docker)
- Port: 5432
- Database: riskinsight_gastro
- Username: postgres
- Password: postgres

## 📁 Variables de entorno configuradas

```env
DATABASE_NAME=riskinsight_gastro
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/riskinsight_gastro?schema=public
```

## 🔧 Comandos útiles

```bash
# Parar los servicios
docker-compose down

# Ver logs de PostgreSQL
docker-compose logs postgres

# Resetear la base de datos
npx prisma migrate reset

# Aplicar cambios al schema
npx prisma db push
```

## 📊 Modelos de ejemplo incluidos

- **User**: Usuario básico con email único
- **RiskAnalysis**: Análisis de riesgo para tu aplicación

Puedes modificar estos modelos en `prisma/schema.prisma` según tus necesidades específicas.
