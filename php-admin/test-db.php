<?php

$config = require __DIR__ . '/config/database.php';

try {
    $pdo = new PDO(
        "pgsql:host={$config['host']};port={$config['port']};dbname={$config['database']};sslmode=require",
        $config['username'],
        $config['password']
    );

    echo "Koneksi berhasil!<br>";

    $stmt = $pdo->query("
        SELECT current_database(), current_user, current_schema()
    ");

    $result = $stmt->fetch(PDO::FETCH_ASSOC);

    echo "<pre>";
    print_r($result);
    echo "</pre>";

} catch (PDOException $e) {
    echo "Koneksi gagal: " . $e->getMessage();
}