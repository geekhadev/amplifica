<?php

namespace App\Traits;

trait HasFlashMessages
{
    /**
     * Flash a success message.
     */
    protected function flashSuccess(string $message = 'Operación exitosa', mixed $data = []): void
    {
        session()->flash('flash', [
            'type' => 'success',
            'message' => $message,
            'data' => $data,
        ]);
    }

    /**
     * Flash an error message.
     */
    protected function flashError(string $message, mixed $data = null): void
    {
        session()->flash('flash', [
            'type' => 'error',
            'message' => $message,
            'data' => $data,
        ]);
    }

    /**
     * Flash a custom message with any type.
     */
    protected function flash(string $type, string $message, mixed $data = []): void
    {
        session()->flash('flash', [
            'type' => $type,
            'message' => $message,
            'data' => $data,
        ]);
    }
}
