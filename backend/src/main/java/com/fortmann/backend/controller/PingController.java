package com.fortmann.backend.controller; 

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

// @RestController combina @Controller + @ResponseBody:
// cada método devuelve directamente el cuerpo de la respuesta (JSON), no una vista HTML.
@RestController
public class PingController {

    // Mapea las peticiones GET a /api/ping
    @GetMapping("/api/ping")
    public Map<String, Object> ping() {
        // Devolvemos un Map; Jackson (incluido en spring-boot-starter-web)
        // lo serializa automáticamente a JSON gracias a @RestController.
        return Map.of(
            "status", "ok",
            "message", "Backend de Cinnamon Translate funcionando",
            "timestamp", Instant.now().toString()
        );
    }
}