<?php

declare(strict_types=1);

namespace App\Models;

use PDO;
use RuntimeException;

final class WebsiteConfig
{
    private const CONFIG_ID = 'main';

    public function __construct(private PDO $pdo)
    {
    }

    public function defaultData(): array
    {
        return [
            'global' => [
                'siteName' => 'PPID',
                'siteSubName' => 'Pengadilan Negeri Sragen',
                'logoUrl' => '/logo-pn.png',
                'primaryColor' => '#2563eb',
            ],
            'pages' => [],
            'navbar' => null,
        ];
    }

    private function normalizePages($pages): array
    {
        if (!is_array($pages)) return [];

        foreach ($pages as &$page) {
            if (!is_array($page)) continue;
            if (isset($page['customData']) && is_string($page['customData'])) {
                $decoded = json_decode($page['customData'], true);
                $page['customData'] = json_last_error() === JSON_ERROR_NONE ? $decoded : [];
            }
        }
        unset($page);

        return $pages;
    }

    private function decodeRow($raw): array
    {
        if (is_array($raw)) return $raw;
        if (is_string($raw)) {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) return $decoded;
        }
        return $this->defaultData();
    }

    public function get(): array
    {
        $stmt = $this->pdo->prepare(
            'SELECT data FROM website_config WHERE id = :id LIMIT 1'
        );
        $stmt->execute([':id' => self::CONFIG_ID]);
        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        $stored = $row ? $this->decodeRow($row['data']) : [];
        $defaults = $this->defaultData();

        $result = array_merge($defaults, $stored);
        $result['global'] = array_merge(
            $defaults['global'],
            is_array($stored['global'] ?? null) ? $stored['global'] : []
        );
        $result['pages'] = $this->normalizePages(
            is_array($stored['pages'] ?? null) ? $stored['pages'] : $defaults['pages']
        );
        $result['navbar'] = array_key_exists('navbar', $stored)
            ? $stored['navbar']
            : $defaults['navbar'];

        return $result;
    }

    /**
     * Simpan hanya key yang dikirim. Key lain dipertahankan.
     * ON CONFLICT melakukan merge di database dalam satu statement,
     * sehingga tidak ada pola read-modify-write di sisi aplikasi.
     */
    public function savePatch(array $patch): bool
    {
        $allowed = ['global', 'pages', 'navbar'];
        if (!$patch || array_diff(array_keys($patch), $allowed)) {
            throw new RuntimeException('Payload website tidak valid');
        }

        if (array_key_exists('global', $patch) && !is_array($patch['global'])) {
            throw new RuntimeException('Field global harus berupa object');
        }
        if (array_key_exists('pages', $patch) && !is_array($patch['pages'])) {
            throw new RuntimeException('Field pages harus berupa array');
        }
        if (
            array_key_exists('navbar', $patch) &&
            $patch['navbar'] !== null &&
            !is_array($patch['navbar'])
        ) {
            throw new RuntimeException('Field navbar harus berupa array atau null');
        }

        if (array_key_exists('pages', $patch)) {
            $patch['pages'] = $this->normalizePages($patch['pages']);
        }

        $jsonPatch = json_encode(
            $patch,
            JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
        );
        $jsonDefaults = json_encode(
            $this->defaultData(),
            JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
        );

        if ($jsonPatch === false || $jsonDefaults === false) {
            throw new RuntimeException('Gagal mengubah data menjadi JSON');
        }

        $sql = <<<'SQL'
            INSERT INTO website_config (id, data, updated_at)
            VALUES (:id, CAST(:defaults AS jsonb) || CAST(:patch AS jsonb), NOW())
            ON CONFLICT (id)
            DO UPDATE SET
                data = jsonb_set(
                    COALESCE(website_config.data, '{}'::jsonb) || (CAST(:patch AS jsonb) - 'global'),
                    '{global}',
                    COALESCE(website_config.data->'global', '{}'::jsonb)
                        || COALESCE(CAST(:patch AS jsonb)->'global', '{}'::jsonb),
                    true
                ),
                updated_at = NOW()
            SQL;

        $stmt = $this->pdo->prepare($sql);
        return $stmt->execute([
            ':id' => self::CONFIG_ID,
            ':defaults' => $jsonDefaults,
            ':patch' => $jsonPatch,
        ]);
    }
}
