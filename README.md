# Calculadora

Calculadora web com back-end em Java e Spring Boot e front-end em HTML, CSS e JavaScript.

## 👉 [Testar a calculadora](https://calculadora-hzw7.onrender.com/)

> O projeto está em um plano gratuito. Se o site estiver inativo, o primeiro acesso pode levar cerca de um minuto.

## Funcionalidades

- Soma, subtração, multiplicação e divisão
- Porcentagem e números decimais
- Botões para apagar o último dígito (DEL) e limpar tudo (AC)
- Mensagem de erro na divisão por zero

## Tecnologias

- Java 21 e Spring Boot
- HTML, CSS e JavaScript
- Maven
- Docker
- Render

## Como funciona

O front-end envia os números para a API, e o Java faz a conta. A porcentagem é calculada no próprio navegador.

| Rota | Operação |
|---|---|
| `GET /calculadora/somar?n1=10&n2=5` | Soma |
| `GET /calculadora/subtrair?n1=10&n2=5` | Subtração |
| `GET /calculadora/multiplicar?n1=10&n2=5` | Multiplicação |
| `GET /calculadora/dividir?n1=10&n2=5` | Divisão |

## Como rodar no seu computador

1. Instale o JDK 21 ou mais novo.
2. Clone este repositório e abra a pasta no IntelliJ IDEA.
3. Execute a classe principal da aplicação (a que tem `@SpringBootApplication`).
4. Acesse `http://localhost:8080`.
