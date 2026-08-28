package com.mycompany.leiloesweb;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class conectaDAO {
    
    public Connection connectDB(){
        Connection conn = null;
        
        try {
            conn = DriverManager.getConnection("jdbc:mysql://localhost/uc11?user=root&password=");
            
        } catch (SQLException erro){
            System.out.println("Erro ConectaDAO: " + erro.getMessage());
        }
        return conn;
    }
    
}