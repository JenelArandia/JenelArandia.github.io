<?php

declare(strict_types=1);

if (!defined('PORTFOLIO_APP')) {
    http_response_code(403);
    exit;
}

/** Escape dynamic strings for safe HTML output. */
function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

/** Encode PHP arrays into XSS-safe JSON for inline application/json scripts. */
function encodeJsonForScript(array $payload): string
{
    return (string) json_encode(
        $payload,
        JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR
    );
}
