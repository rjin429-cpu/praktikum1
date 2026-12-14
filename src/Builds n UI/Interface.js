export function interFace() {

    const interFC = document.getElementById("Interface");
    const play = document.getElementById("Play");
    const htPlay = document.getElementById("HTP");
    const abtUs = document.getElementById("aUs");
    const back = document.getElementById("Back");
    const htp = document.getElementById("HTP1");
    const htpNone = document.querySelector("#HTPBlur");
    // // Hapus kalau sudah selesai smua
    // interFC.style.display = "none";
    htpNone.style.display = "none";

    play.addEventListener("click", function () {
        interFC.style.display = "none";
    });

    htPlay.addEventListener("click", function () {
        interFC.style.display = "none";
        htpNone.style.display = "flex";

        back.addEventListener("click", function () {
            htpNone.style.display = "none";
            interFC.style.display = "flex";

        });
    });

};