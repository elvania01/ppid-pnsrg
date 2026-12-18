<?php

declare(strict_types=1);

/**
 * Isi melalui environment variable di server.
 * Jangan commit kredensial database ke Git.
 */
return [
    'host' => getenv('DB_HOST') ?: '',
    'port' => getenv('DB_PORT') ?: '5432',
    'database' => getenv('DB_NAME') ?: '',
    'username' => getenv('DB_USER') ?: '',
    'password' => getenv('DB_PASSWORD') ?: '',
];
