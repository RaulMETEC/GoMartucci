<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include 'bd.php';
session_start();

$action = $_POST['action'] ?? '';

if ($action === 'register') {
    $nome  = trim($_POST['nome']  ?? '');
    $email = trim($_POST['email'] ?? '');
    $senha = $_POST['senha'] ?? '';

    // Validações
    if (!$nome || !$email || !$senha) {
        echo json_encode(['status' => 'error', 'message' => 'Preencha todos os campos!']);
        exit;
    }

    if (strlen($senha) < 6) {
        echo json_encode(['status' => 'error', 'message' => 'A senha deve ter pelo menos 6 caracteres']);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(['status' => 'error', 'message' => 'Email inválido']);
        exit;
    }

    if ($conn->connect_error) {
        echo json_encode(['status' => 'error', 'message' => 'Erro de conexão com o banco de dados']);
        exit;
    }

    // Verificar se email já existe
    $stmt = $conn->prepare("SELECT id FROM usuarios WHERE email = ?");
    if (!$stmt) {
        echo json_encode(['status' => 'error', 'message' => 'Erro interno do servidor: ' . $conn->error]);
        exit;
    }
    
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        echo json_encode(['status' => 'error', 'message' => 'Este email já está cadastrado']);
        $stmt->close();
        exit;
    }
    $stmt->close();

    // Inserir novo usuário
    $senha_hash = password_hash($senha, PASSWORD_DEFAULT);

    $stmt = $conn->prepare("INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)");
    if (!$stmt) {
        echo json_encode(['status' => 'error', 'message' => 'Erro interno do servidor: ' . $conn->error]);
        exit;
    }
    
    $stmt->bind_param("sss", $nome, $email, $senha_hash);

    if ($stmt->execute()) {
        $user_id = $conn->insert_id;
        
        // Configurar sessão após registro
        $_SESSION['user_id'] = $user_id;
        $_SESSION['user_nome'] = $nome;
        $_SESSION['user_email'] = $email;
        
        echo json_encode([
            'status' => 'success', 
            'message' => 'Usuário cadastrado com sucesso!',
            'nome' => $nome
        ]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Erro ao criar conta: ' . $stmt->error]);
    }
    
    $stmt->close();
    exit;
}

if ($action === 'login') {
    $email = trim($_POST['email'] ?? '');
    $senha = $_POST['senha'] ?? '';

    if (!$email || !$senha) {
        echo json_encode(['status' => 'error', 'message' => 'Preencha todos os campos!']);
        exit;
    }

    $stmt = $conn->prepare("SELECT id, nome, senha FROM usuarios WHERE email = ? AND ativo = 1");
    if (!$stmt) {
        echo json_encode(['status' => 'error', 'message' => 'Erro interno do servidor: ' . $conn->error]);
        exit;
    }
    
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($row = $result->fetch_assoc()) {
        if (password_verify($senha, $row['senha'])) {
            // Configurar sessão
            $_SESSION['user_id'] = $row['id'];
            $_SESSION['user_nome'] = $row['nome'];
            $_SESSION['user_email'] = $email;
            
            echo json_encode([
                'status' => 'success', 
                'nome' => $row['nome'],
                'message' => 'Login realizado com sucesso'
            ]);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Senha incorreta']);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Usuário não encontrado']);
    }
    
    $stmt->close();
    exit;
}

echo json_encode(['status' => 'error', 'message' => 'Ação inválida!']);
$conn->close();
?>