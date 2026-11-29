document.addEventListener("DOMContentLoaded", function () {
  menuMovil(); contador(); calculadora(); formulario();
});

/* Menú móvil */
function menuMovil() {
  var b = document.querySelector(".menu-btn"), n = document.getElementById("menu");
  if (!b || !n) return;
  b.addEventListener("click", function () {
    var abierto = n.classList.toggle("abierto");
    b.setAttribute("aria-expanded", abierto);
  });
}

/* Contador de compromisos (se guarda en este navegador) */
function leer() { try { return parseInt(localStorage.getItem("compromisos"), 10) || 0; } catch (e) { return 0; } }
function guardar(v) { try { localStorage.setItem("compromisos", v); } catch (e) {} }
function contador() { var c = document.getElementById("contador"); if (c) c.textContent = leer(); }

/* Calculadora de distancia de frenado */
function calculadora() {
  var vel = document.getElementById("vel"); if (!vel) return;
  var cel = document.getElementById("cel"), res = document.getElementById("res");
  var out = document.getElementById("vel-out"), br = document.getElementById("b-react"), bf = document.getElementById("b-freno");
  function calcular() {
    var v = parseInt(vel.value, 10), ms = v / 3.6;
    var react = ms * (cel.checked ? 2.5 : 1.5);
    var freno = (ms * ms) / (2 * 0.7 * 9.8);
    var total = react + freno, max = 170;
    out.textContent = v;
    br.style.width = (react / max * 100) + "%";
    bf.style.width = (freno / max * 100) + "%";
    res.textContent = "A " + v + " km/h necesitas unos " + Math.round(total) + " metros para detenerte: " +
      Math.round(react) + " m antes de reaccionar y " + Math.round(freno) + " m frenando.";
  }
  vel.addEventListener("input", calcular); cel.addEventListener("change", calcular); calcular();
}

/* Formulario con validación */
function formulario() {
  var f = document.getElementById("form-compromiso"); if (!f) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = document.getElementById("nombre"), c = document.getElementById("correo");
    var marcados = f.querySelectorAll('input[name="compromiso"]:checked');
    var ok = true, exito = document.getElementById("mensaje-exito");
    exito.textContent = "";
    if (n.value.trim().length < 2) { error(n, "error-nombre", "Escribe tu nombre (mínimo 2 letras)."); ok = false; } else limpiar(n, "error-nombre");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value.trim())) { error(c, "error-correo", "Escribe un correo válido, por ejemplo: nombre@correo.com"); ok = false; } else limpiar(c, "error-correo");
    var ec = document.getElementById("error-compromiso");
    if (!marcados.length) { ec.textContent = "Elige al menos un compromiso."; ok = false; } else ec.textContent = "";
    if (ok) {
      var nuevo = leer() + 1; guardar(nuevo);
      document.getElementById("contador").textContent = nuevo;
      exito.textContent = "¡Gracias, " + n.value.trim() + "! Tu compromiso quedó registrado.";
      f.reset();
    } else { var p = f.querySelector(".input-invalido"); if (p) p.focus(); }
  });
}
function error(el, id, msg) { el.classList.add("input-invalido"); el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", id); document.getElementById(id).textContent = msg; }
function limpiar(el, id) { el.classList.remove("input-invalido"); el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); document.getElementById(id).textContent = ""; }
