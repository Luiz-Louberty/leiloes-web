package com.mycompany.leiloesweb;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/produtos")
public class ProdutoController {

    // 1. Rota para LISTAR produtos (Traz os dados do banco para a tela inicial)
    @GetMapping("/listar")
    public List<ProdutosDTO> listarProdutos() {
        ProdutosDAO dao = new ProdutosDAO();
        return dao.listarProdutos(); 
    }

    // 2. Rota para CADASTRAR produto (Recebe os dados do formulário e salva no banco)
    @PostMapping("/cadastrar")
    public void cadastrarProduto(@RequestBody ProdutosDTO produto) {
        ProdutosDAO dao = new ProdutosDAO();
        dao.cadastrarProduto(produto);
    }

    // 3. Rota para VENDER produto (Muda o status no banco)
    @PutMapping("/vender/{id}")
    public void venderProduto(@PathVariable Integer id) {
        ProdutosDAO dao = new ProdutosDAO();
        dao.venderProduto(id);
    }
}