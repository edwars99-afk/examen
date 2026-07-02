<?php

$conexion = new mysqli("localhost", "root", "", "exameneszzz");

if ($conexion->connect_error) {
    die("Error de conexión: " . $conexion->connect_error);
}

?>