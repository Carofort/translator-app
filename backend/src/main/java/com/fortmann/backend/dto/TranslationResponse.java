package com.fortmann.backend.dto;


public record TranslationResponse(
    String originalText,
    String detectedLanguage, 
    String translatedText, 
    String targetLanguage
) {}