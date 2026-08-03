package com.fortmann.backend.controller;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import com.fortmann.backend.dto.TranslationRequest;
import com.fortmann.backend.dto.TranslationResponse;

@RestController
public class TranslationController {

    @PostMapping("/api/translate")
    // @Valid activa las validaciones definidas en TranslationRequest (@NotBlank).
    // Si fallan, Spring devuelve automáticamente un 400 Bad Request con el detalle del error.
    public TranslationResponse translate(@Valid @RequestBody TranslationRequest request) {

        return new TranslationResponse(
            request.text(),
            "stub-detected-lang",
            "[traducción pendiente] " + request.text(),
            request.targetLanguage()
        );
    }
}