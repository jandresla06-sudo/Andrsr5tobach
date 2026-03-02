const inputs = document.querySelectorAll("input, textarea");

inputs.forEach(input => {
    input.addEventListener("input", actualizarPreview);
});

// FOTO
document.getElementById("foto").addEventListener("change", function(event){
    const reader = new FileReader();
    reader.onload = function(){
        document.getElementById("previewFoto").src = reader.result;
    }
    if(event.target.files[0]){
        reader.readAsDataURL(event.target.files[0]);
    }
});

function actualizarPreview(){
    prevNombre.innerText = nombre.value || "Tu Nombre";
    prevProfesion.innerText = profesion.value;
    prevCorreo.innerText = correo.value;
    prevTelefono.innerText = telefono.value;
    prevPerfil.innerText = perfil.value;
    prevEducacion.innerText = educacion.value;
    prevExperiencia.innerText = experiencia.value;
    prevRefPersonal.innerText = refPersonal.value;
    prevRefLaboral.innerText = refLaboral.value;

    let lista = document.getElementById("prevHabilidades");
    lista.innerHTML = "";

    habilidades.value.split(",").forEach(h => {
        if(h.trim()){
            let li = document.createElement("li");
            li.textContent = h.trim();
            lista.appendChild(li);
        }
    });
}

// COLOR CORPORATIVO
document.getElementById("colorPicker").addEventListener("input", function(){
    const color = this.value;

    document.querySelectorAll(".section h2").forEach(h => {
        h.style.borderBottom = "2px solid " + color;
    });

    document.querySelector("button").style.background = color;
    document.getElementById("photoBox").style.border = "3px solid " + color;
});

// PDF EXACTO
function generarPDF(){
    const { jsPDF } = window.jspdf;

    html2canvas(document.getElementById("cvPreview"), { scale: 2 })
    .then(canvas => {

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");

        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save("CV_Minimalista.pdf");
    });
}