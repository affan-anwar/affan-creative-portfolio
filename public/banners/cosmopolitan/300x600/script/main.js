var tl;

var FRAME_GAP = 3;

function init() {
    resetAnim();
    startAnimation();
    clickEventListener();
};

function resetAnim() {
    gsap.set("#copy1", { opacity: 0, y: -20 });
    gsap.set("#copy2", { opacity: 0, scale: 0.5, transformOrigin: "50% 50%" });
    gsap.set("#copy3", { opacity: 0, x: -30 });
    gsap.set("#copy4", { opacity: 0, y: 20 });
    gsap.set("#copy5", { opacity: 0 });
    gsap.set("#copy6", { opacity: 0 });
    gsap.set("#copy7", { opacity: 0, scale: 0.8, transformOrigin: "150px 571.5px" });
    gsap.set(".photo", { opacity: 0 });
}

function startAnimation() {
    tl = gsap.timeline({
        repeat: 1,
        repeatDelay: 3,
        defaults: {
            duration: 0.5,
            ease: "quad.out"
        }
    });

    tl.addLabel("ini", "0");
    tl.to("#container", { opacity: 1 }, "ini+=0.2");

    tl.to("#copy1", { opacity: 1, y: 0, duration: 0.7 }, "ini+=0.5");
    tl.to("#copy2", { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "ini+=1.1");
    tl.to("#copy3", { opacity: 1, x: 0 }, "ini+=1.7");
    tl.to("#copy4", { opacity: 1, y: 0 }, "ini+=2.3");
    tl.to("#copy5", { opacity: 1 }, "ini+=2.9");
    tl.to("#copy6", { opacity: 1 }, "ini+=3.5");
    tl.to("#copy7", { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)" }, "ini+=4.1");
    tl.to("#copy7", { scale: 1.08, duration: 0.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, "ini+=5.0");
    tl.to("#photo1", { opacity: 1 }, "ini+=0.5");

    tl.to("#photo2", { opacity: 1 }, "+=" + FRAME_GAP);
    tl.to("#photo3", { opacity: 1 }, "+=" + FRAME_GAP);
    tl.to("#photo4", { opacity: 1 }, "+=" + FRAME_GAP);

    console.log(tl.totalDuration());
}

function clickEventListener() {
    var container = document.getElementById("container");
    container.addEventListener("click", exitHandler, false);
}

function exitHandler() {
    window.open(clickTAG || "https://www.cosmopolitanshutters.com.au", "_blank");
}

window.onload = function() {
    init();
};
