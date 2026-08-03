package com.fortmann.backend.dto;

import jakarta.validation.constraints.NotBlank;

public record TranslationRequest(

    @NotBlank(message = "El texto a traducir no puede estar vacío")
    String text,

    // Restringimos a los 3 idiomas soportados por tu app: es, en, de.
    // La validación estricta de estos valores la haremos en el controlador (Fase 6),
    // aquí solo garantizamos que no llegue vacío.
    @NotBlank(message = "El idioma destino es obligatorio")
    String targetLanguage

) {}