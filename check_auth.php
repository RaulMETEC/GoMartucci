<?php
session_start();
header("Content-Type: application/json");

if (isset($_SESSION['user_id'])) {
    echo json_encode([
        "authenticated" => true,
        "user_nome" => $_SESSION['user_nome']
    ]);
} else {
    echo json_encode([
        "authenticated" => false
    ]);
}
?>