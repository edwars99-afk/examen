<?php

include("conexion.php");

$codigo1 = $_POST["codigo1"];
$codigo2 = $_POST["codigo2"];

session_start();

// validar largo
if (strlen($codigo1) != 8) {
    echo "<script>alert('El código debe tener 8 caracteres'); window.location='codigo.php';</script>";
    exit();
}

// validar formato
if (!preg_match('/^[a-z0-9]{8}$/', $codigo1)) {
    echo "<script>alert('Solo minúsculas y números'); window.location='codigo.php';</script>";
    exit();
}

// validar igualdad
if ($codigo1 != $codigo2) {
    echo "<script>alert('Los códigos no coinciden'); window.location='codigo.php';</script>";
    exit();
}

// guardar en BD
$sql = "INSERT INTO codigos (codigo) VALUES ('$codigo1')";
$conexion->query($sql);

// guardar sesión
$_SESSION["codigo"] = $codigo1;

// IMPORTANTE: siguiente paso
header("Location: repetir_codigo.php");
exit();

?>