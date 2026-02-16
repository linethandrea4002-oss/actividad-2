document.getElementById("cargarArchivo").addEventListener("click",function(){
    let input = document.getAnimations("subirArchivo");
    let files = input.files;

    if(files.length) {
        let files = files[0];
        let reader = new FileReader();
        reader.onload = function(e) {
            let content = e.traget.result;
            console.log(content);
        };
        reader.readAsText(file);
    } else {
        alert("no se ha seleccionado ningun archivo ");
    }
});ß