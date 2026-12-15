package com.example.demo;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/calculadora")
@CrossOrigin(origins = {
        "http://127.0.0.1:5500",
        "http://localhost:8080"
})
public class CalculadoraController {

    private final Calculadora calculadora = new Calculadora();

    @GetMapping("/somar")
    public double somar(
            @RequestParam double n1,
            @RequestParam double n2
    ) {
        return calculadora.adicao(n1, n2);
    }

    @GetMapping("/subtrair")
    public double subtrair(
            @RequestParam double n1,
            @RequestParam double n2
    ) {
        return calculadora.subtracao(n1, n2);
    }

    @GetMapping("/multiplicar")
    public double multiplicar(
            @RequestParam double n1,
            @RequestParam double n2
    ) {
        return calculadora.multiplicacao(n1, n2);
    }

    @GetMapping("/dividir")
    public double dividir(
            @RequestParam double n1,
            @RequestParam double n2
    ) {
        return calculadora.divisao(n1, n2);
    }
}