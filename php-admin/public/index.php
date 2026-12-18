<?php

declare(strict_types=1);

use App\Controllers\WebsiteController;
use App\Models\WebsiteConfig;

require_once __DIR__ . '/../vendor/autoload.php';

header('Content-Type: application/json; charset=utf-8');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$uri = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

$allowedOrigin = getenv('CORS_ALLOWED_ORIGIN') ?: '';
if ($allowedOrigin !== '') {
    header('Access-Control-Allow-Origin: ' . $allowedOrigin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond(array $data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function getPDO(): PDO
{
    $config = require __DIR__ . '/../config/database.php';
    foreach (['host', 'port', 'database', 'username', 'password'] as $key) {
        if (empty($config[$key])) {
            throw new RuntimeException("Konfigurasi database {$key} belum tersedia");
        }
    }

    $dsn = sprintf(
        'pgsql:host=%s;port=%s;dbname=%s;sslmode=require',
        $config['host'],
        $config['port'],
        $config['database']
    );

    return new PDO($dsn, $config['username'], $config['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
}

if ($uri === '/api/health' && $method === 'GET') {
    try {
        $row = getPDO()->query('SELECT current_database() AS database_name')->fetch();
        respond([
            'status' => 'ok',
            'database' => $row['database_name'] ?? null,
            'time' => date('c'),
        ]);
    } catch (Throwable $error) {
        error_log('Health check error: ' . $error->getMessage());
        respond(['status' => 'error', 'message' => 'Database tidak dapat dihubungi'], 500);
    }
}

if ($uri === '/api/website') {
    try {
        $controller = new WebsiteController(new WebsiteConfig(getPDO()));

        if ($method === 'GET') {
            $controller->index();
            exit;
        }
        if ($method === 'POST' || $method === 'PUT') {
            $controller->save();
            exit;
        }

        header('Allow: GET, POST, PUT, OPTIONS');
        respond(['success' => false, 'error' => 'Method tidak diizinkan'], 405);
    } catch (Throwable $error) {
        error_log('Website API error: ' . $error->getMessage());
        respond(['success' => false, 'error' => 'Terjadi kesalahan pada server'], 500);
    }
}

// Endpoint /api/pages lama sengaja dihapus: halaman berada di website_config.data.pages.
respond(['success' => false, 'error' => 'Not Found'], 404);
