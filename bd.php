<?php
// Configurações do banco de dados
$host = "localhost";
$user = "root";
$pass = "";
$db = "gomartucci";

// Criar conexão
$conn = new mysqli($host, $user, $pass, $db);

// Configurar charset para UTF-8
$conn->set_charset("utf8");

// Verificar conexão
if ($conn->connect_error) {
    // Log do erro para debug
    error_log("Erro de conexão MySQL: " . $conn->connect_error);
    
    // Retornar erro em JSON se for uma requisição AJAX
    if (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) == 'xmlhttprequest') {
        header('Content-Type: application/json');
        echo json_encode([
            'status' => 'error',
            'message' => 'Erro de conexão com o banco de dados. Verifique se o MySQL está rodando.'
        ]);
        exit;
    } else {
        die("Erro de conexão: " . $conn->connect_error);
    }
}
?>




<!-- 
link 

http://localhost/atualizaoerradagomartucci-main/GoMartucci/index.html

sql:

-- Criar o banco de dados
CREATE DATABASE IF NOT EXISTS gomartucci CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Usar o banco de dados
USE gomartucci;

-- Criar tabela de usuários
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    ativo BOOLEAN DEFAULT TRUE
);

-- Criar índices para melhor performance
CREATE INDEX idx_email ON usuarios(email);
CREATE INDEX idx_ativo ON usuarios(ativo);

-- Inserir um usuário de teste (opcional)
INSERT INTO usuarios (nome, email, senha) VALUES 
('Admin', 'admin@gomartucci.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
-- Senha do usuário de teste: "password"
-->