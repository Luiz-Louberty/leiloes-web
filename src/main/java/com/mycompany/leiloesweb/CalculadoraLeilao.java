package com.mycompany.leiloesweb;

public class CalculadoraLeilao {
    
    // Calcula 5% de taxa sobre o valor da venda
    public double calcularTaxaAdministrativa(double valorProduto) {
        if (valorProduto < 0) {
            throw new IllegalArgumentException("O valor do produto não pode ser negativo.");
        }
        return valorProduto * 0.05;
    }
}