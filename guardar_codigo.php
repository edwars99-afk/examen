<?php
session_start();

$codigo = $_POST["codigo"];

// validar formato
if (strlen($codigo) != 8 || !preg_match('/^[a-z0-9]{8}$/', $codigo)) {
    echo "<script>
        alert('Código inválido (8 minúsculas y números)');
        window.location='codigo.php';
    </script>";
    exit();
}

// guardar temporalmente
$_SESSION["codigo_temp"] = $codigo;

// ir a confirmación
header("Location: repetir_codigo.php");
exit();
?>