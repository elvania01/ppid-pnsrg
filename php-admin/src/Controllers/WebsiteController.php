<?php

declare(strict_types=1);

namespace App\Controllers;

use App\Models\WebsiteConfig;
use Throwable;

final class WebsiteController
{
    public function __construct(private WebsiteConfig $model)
    {
    }

    private function respond(array $data, int $status = 200): void
    {
        http_response_code($status);
        echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }

    public function index(): void
    {
        try {
            $this->respond($this->model->get());
        } catch (Throwable $error) {
            error_log('Website GET error: ' . $error->getMessage());
            $this->respond(['success' => false, 'error' => 'Gagal mengambil data website'], 500);
        }
    }

    public function save(): void
    {
        try {
            $body = json_decode(file_get_contents('php://input') ?: '', true);
            if (!is_array($body) || array_is_list($body)) {
                $this->respond(['success' => false, 'error' => 'Format data website tidak valid'], 400);
                return;
            }

            $this->model->savePatch($body);
            $this->respond(['success' => true, 'message' => 'Data website berhasil disimpan']);
        } catch (Throwable $error) {
            error_log('Website SAVE error: ' . $error->getMessage());
            $this->respond(['success' => false, 'error' => 'Gagal menyimpan data website'], 500);
        }
    }
}
