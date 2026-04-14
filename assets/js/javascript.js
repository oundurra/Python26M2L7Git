$("#btnClick").click(function() {
    $("#myDIV").toggle();
})

$("#btnOculta").click(function() {
    $("ul").toggle();
    if($("ul").is(":visible")) {
        $("#btnOculta").text("Ocultar");
    } else {
        $("#btnOculta").text("Mostrar");
    }
})

$("#btnColor").click(function() {
    if ( $("li").css("color") != "rgb(0, 128, 0)") {
        $("li").css("color", "green");
    } else {
        $("li").css("color", "red");
    }
})