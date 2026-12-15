package com.example.demo;

public class Calculadora {

    public double adicao(double n1, double n2){
        return n1+n2;
    }

    public double subtracao(double n1, double n2) {
        return n1-n2;
    }

    public double divisao(double n1, double n2) {
        if (n2 == 0){
            throw new IllegalArgumentException(
                    "Não é possivel dividir por zero!!"
            );
        }
        return n1/n2;
    }

    public double multiplicacao(double n1, double n2) {
        return n1*n2;
    }

    public double porcentagem(double n1, double n2) {
        return (n1/100)*n2;
    }
}
