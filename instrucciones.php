<?php
session_start();

// seguridad básica
if (!isset($_SESSION["codigo_temp"])) {
    header("Location: login.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Instrucciones</title>
</head>
<body>

<!-- STEP 1 -->
<div id="step1">
    <h2>Instrucciones 1</h2>
    <button onclick="nextStep()">Continue</button>
</div>

<!-- STEP 2 -->
<div id="step2" style="display:none">
    <h2>Instrucciones 2</h2>
    <button onclick="nextStep()">Continue</button>
</div>

<!-- STEP 3 -->
<div id="step3" style="display:none">

    <div class="panelPais">

        <h2>TOEIC Native Country Codes</h2>

        <p>Please indicate your Native Country and Language.</p>

        <select id="pais">
            <option value="">Choose Country</option>
            <option value="Peru">Peru</option>
            <option value="Chile">Chile</option>
            <option value="Colombia">Colombia</option>
            <option value="Ecuador">Ecuador</option>
            <option value="Argentina">Argentina</option>
        </select>

        <select id="idioma">
            <option value="">Choose Language</option>
            <option value="Spanish">Spanish</option>
            <option value="English">English</option>
        </select>

        <br><br>

        <button onclick="guardarPaisIdioma()">Continue</button>

    </div>

</div>

<!-- STEP 4 -->
<div id="step4" style="display:none">

    <h2>Sound Test</h2>

    <p>
        Click <b>Play</b> to verify that you can hear the audio.
    </p>

    <audio id="audioTest">
        <source src="audio/test.mp3" type="audio/mpeg">
    </audio>

    <button onclick="reproducirAudio()">▶ Play</button>

    <br><br>

    <p>Can you hear the sound?</p>

    <button onclick="confirmarAudio()">Yes</button>

</div>

<!-- STEP 5 -->
<div id="step5" style="display:none">
    <h2>Instrucciones finales</h2>
    <button onclick="startExam()">START</button>
</div>

<script>

let step = 1;

function showStep(n) {
    for (let i = 1; i <= 5; i++) {
        let el = document.getElementById("step" + i);
        if (el) el.style.display = "none";
    }

    let actual = document.getElementById("step" + n);
    if (actual) actual.style.display = "block";
}

function nextStep() {
    step++;
    showStep(step);
}

function startExam() {
    window.location.href = "listening.php";
}

function guardarPaisIdioma() {

    let pais = document.getElementById("pais").value;
    let idioma = document.getElementById("idioma").value;

    if (pais == "" || idioma == "") {
        alert("Seleccione su país e idioma.");
        return;
    }

    nextStep();

}

function reproducirAudio() {

    document.getElementById("audioTest").play();

}

function confirmarAudio() {

    nextStep();

}

// iniciar
showStep(step);

</script>

</body>
</html>