<?php

include("conexion.php");

$usuario = $_POST["usuario"];
$password = $_POST["password"];

$sql = "SELECT * FROM usuarios
        WHERE usuario='$usuario'
        AND password='$password'
        AND estado='activo'";

$resultado = $conexion->query($sql);

if ($resultado->num_rows > 0) {

    header("Location: codigo.php");
    exit();

} else {

    echo "<script>
            alert('Usuario o contraseña incorrectos');
            window.location='login.php';
          </script>";
}

?>