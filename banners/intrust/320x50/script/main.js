var tl;

function init() {
	resetAnim();
	startAnimation();
	clickEventListener();
};

function resetAnim() {
	gsap.set(["#logo"], { opacity: 1 });
	gsap.set(["#img1"], { opacity: 1 });
	gsap.set(["#img2, #img3, #img4"], { opacity: 0 });
	gsap.set(["#copy1, #copy2, #copy3, #copy4, #icons, #cta"], { opacity: 0, y: 6 });
}

function startAnimation() {
	tl = gsap.timeline({ repeat: 0, defaults: { duration: .35, ease: "quad.out" } });

	tl.addLabel("ini", "0");
	tl.to("#container", { opacity: 1 }, "ini");

	tl.addLabel("frame1");
	tl.to("#copy1", { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, "frame1+=0.25");
	tl.to("#cta", { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, "frame1+=0.5");

	tl.addLabel("frame2", "+=2.5");
	tl.to("#copy1", { opacity: 0, ease: "power2.out", duration: 0.5 }, "frame2");
	tl.to("#img2", { opacity: 1, duration: 0.5 }, "frame2");
	tl.to("#img1", { opacity: 0, duration: 0.5 }, "frame2+=0.5");
	tl.to("#copy2", { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, "frame2+=0.5");

	tl.addLabel("frame3", "+=2.5");
	tl.to("#copy2", { opacity: 0, ease: "power2.out", duration: 0.5 }, "frame3");
	tl.to("#img3", { opacity: 1, duration: 0.5 }, "frame3");
	tl.to("#img2", { opacity: 0, duration: 0.5 }, "frame3+=0.5");
	tl.to("#copy3", { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, "frame3+=0.5");

	tl.addLabel("frame4", "+=2.5");
	tl.to("#copy3", { opacity: 0, ease: "power2.out", duration: 0.5 }, "frame4");
	tl.to("#img4", { opacity: 1, duration: 0.5 }, "frame4");
	tl.to("#img3", { opacity: 0, duration: 0.5 }, "frame4+=0.5");
	tl.to("#copy4", { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, "frame4+=0.5");
	tl.to("#icons", { opacity: 1, y: 0, ease: "power2.out", duration: 0.5 }, "frame4+=0.75");
}

function clickEventListener() {
	var container = document.getElementById("container");
	container.addEventListener("click", exitHandler, false);
}

function exitHandler() {
	window.open(clickTAG, "_blank");
}

window.onload = function () { init(); }
