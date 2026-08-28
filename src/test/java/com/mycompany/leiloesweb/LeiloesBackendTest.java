package com.mycompany.leiloesweb;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.Test;

public class LeiloesBackendTest {

    @Test
    public void testCalcularTaxaAdministrativa() {
        System.out.println("Teste: Calculando taxa administrativa de 5%");
        
        CalculadoraLeilao calc = new CalculadoraLeilao();
        double valorProduto = 1000.0;
        double resultadoEsperado = 50.0; 
        
        double resultadoObtido = calc.calcularTaxaAdministrativa(valorProduto);
        
        // O JUnit verifica se o resultado esperado é igual ao obtido
        assertEquals(resultadoEsperado, resultadoObtido, 0.001);
    }
}