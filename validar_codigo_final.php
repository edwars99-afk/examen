<?php

include("conexion.php");
session_start();

$codigo1 = $_SESSION["codigo_temp"];
$codigo2 = $_POST["codigo2"];

if ($codigo1 != $codigo2) {
    echo "<script>
        alert('Los códigos no coinciden');
        window.location='repetir_codigo.php';

    </script>";
    exit();
}

// guardar en BD final
$sql = "INSERT INTO codigos (codigo) VALUES ('$codigo1')";
$conexion->query($sql);

// limpiar sesión
// unset($_SESSION["codigo_temp"]);

// ir a instrucciones
header("Location: instrucciones.php");
exit();

?>