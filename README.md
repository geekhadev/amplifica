# Amplifica

Amplifica es una aplicación web moderna construida con Laravel 12, React 19, Inertia.js y Tailwind CSS. Es una plataforma completa de gestión empresarial que incluye módulos para configuración, ventas, almacén y soporte.

## 🚀 Funcionalidades alicadas

- **Configuración**: Configuración de la empresa, canales (solo WooCommerce)

- **Productos**: Sincronización de productos desde WooCommerce

> Se sincroniza cada vez que se accede a la ruta de productos (esto es mejorable aplicando caché u otras técnicas). También se sincroniza con un Schedule en la ruta `routes/console.php` que se ejecuta cada 10 segundos.

- **Pedidos**: Sincronización de pedidos desde WooCommerce.

> Se sincroniza cada vez que se accede a la ruta de pedidos (esto es mejorable aplicando caché u otras técnicas). También se sincroniza con un Schedule en la ruta `routes/console.php` que se ejecuta cada 10 segundos.

- **Soporte**: Gestión de usuarios.

## 🚀 Características

- **Backend**: Laravel 12 con PHP 8.2+
- **Frontend**: React 19 con Inertia.js
- **Estilos**: Tailwind CSS 4.0 con componentes Radix UI
- **Base de datos**: MySQL 8.0
- **Cache**: Redis 6
- **Autenticación**: Sistema completo de autenticación Laravel

## 📦 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/geekhadev/amplifica.git
cd amplifica
```

### 2. Instalar dependencias de PHP

```bash
composer install
```

### 3. Instalar dependencias de Node.js

```bash
npm install
```

### 4. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita el archivo `.env` con tu configuración:

```env
APP_NAME=Amplifica
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=amplifica_db
DB_USERNAME=amplifica_user
DB_PASSWORD=amplifica_pass

REDIS_HOST=127.0.0.1
REDIS_PASSWORD=null
REDIS_PORT=6379
```

### 5. Generar clave de aplicación

```bash
php artisan key:generate
```

### 6. Configurar base de datos

Si usas Docker (recomendado):

```bash
docker-compose up -d
```

Si usas instalación local, asegúrate de tener MySQL y Redis ejecutándose.

### 7. Ejecutar migraciones y seeders

```bash
php artisan migrate:refresh --seed
```

## 🚀 Ejecutar el Proyecto

### Opción 1: Comando de desarrollo completo (Recomendado)

Este comando inicia todos los servicios necesarios en paralelo:

```bash
composer run dev
```

Este comando ejecuta:

- Servidor de desarrollo Laravel (puerto 8000)
- Cola de trabajos
- Logs en tiempo real
- Servidor de desarrollo Vite (hot reload)

### Opción 2: Servicios individuales

## 🐳 Usar Docker (Opcional)

### Iniciar servicios de base de datos

```bash
docker-compose up -d
```

### Detener servicios

```bash
docker-compose down
```

## 📝 Comandos Útiles

### Desarrollo

```bash
# Limpiar cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Regenerar autoload
composer dump-autoload

# Ejecutar tests
composer test

# Formatear código PHP
composer run pint

# Formatear código JavaScript/React
npm run format

# Verificar formato de código
npm run format:check

# Linting de código
npm run lint
```
