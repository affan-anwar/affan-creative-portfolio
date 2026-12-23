# Renders the concept creatives (PNG->WebP) and the motion showreel (MP4).
# Needs: pip install playwright pillow ; playwright install chromium ; ffmpeg
import base64, subprocess, tempfile, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image
R = Path(__file__).resolve().parent.parent
def uri(p, t="webp"): return f"data:image/{t};base64," + base64.b64encode((R/p).read_bytes()).decode()
def font(n, f): return "@font-face{font-family:%s;src:url(data:font/woff2;base64,%s)}" % (n, base64.b64encode((R/"node_modules"/f).read_bytes()).decode())
F = font("Fr","@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2") + font("Mr","@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2")
BASE = "<meta charset=utf-8><style>"+F+"*{margin:0;padding:0;box-sizing:border-box}body{font-family:Mr;overflow:hidden;color:#f4f1ea}h1{font-family:Fr;font-weight:500;line-height:1.02;letter-spacing:-.02em}small{font-size:24px;letter-spacing:.32em;text-transform:uppercase}div,img{position:absolute}</style>"
shot = lambda n, s: f"<img src='{uri(f'public/projects/{n}.webp')}' style='{s}'>"
C = {
 "workmate-social": (1080,1080,"<body style='width:1080px;height:1080px;background:#10231c'><small style='position:absolute;left:80px;top:80px;color:#4fd6a0'>WorkMate</small><h1 style='position:absolute;left:80px;top:150px;font-size:128px'>Small tasks.<br><i style='color:#4fd6a0'>Done.</i></h1>"+shot("workmate","left:150px;top:520px;width:1100px;border-radius:24px;transform:rotate(-6deg);box-shadow:0 40px 90px #0009")),
 "skycast-story": (1080,1350,"<body style='width:1080px;height:1350px;background:linear-gradient(#1d63d8,#0a1c4a)'><div style='width:440px;height:440px;border-radius:50%;background:#ffd45c;right:-90px;top:-90px'></div><small style='position:absolute;left:80px;top:100px'>SkyCast</small><h1 style='position:absolute;left:80px;top:360px;font-size:150px'>Look up<br>before you<br>step out.</h1><div style='left:80px;bottom:110px;font-size:36px;background:#fff;color:#0a1c4a;padding:28px 52px;border-radius:60px;font-weight:800'>Search your city</div>"),
 "tripnest-promo": (1600,900,"<body style='width:1600px;height:900px;background:#0c1728'>"+shot("tripnest-2","right:-260px;top:90px;width:1100px;border-radius:20px;transform:perspective(1600px) rotateY(-22deg)")+"<small style='position:absolute;left:100px;top:130px;color:#d3ab62'>TripNest</small><h1 style='position:absolute;left:100px;top:250px;font-size:120px'>Plan once.<br>Travel<br>easy.</h1><div style='left:100px;bottom:120px;font-size:32px'>Trips · Hotels · Airport rides</div>"),
 "dineflow-poster": (1080,1350,"<body style='width:1080px;height:1350px;background:#f1e8da;color:#221208'><div style='width:1000px;height:1000px;border-radius:50%;background:#ff8a2a;left:40px;top:640px'></div><small style='position:absolute;left:80px;top:90px'>DineFlow</small><h1 style='position:absolute;left:80px;top:180px;font-size:176px'>Order.<br>Track.<br><i>Enjoy.</i></h1>"+shot("dineflow-2","left:140px;top:850px;width:800px;border-radius:24px;box-shadow:0 30px 80px #0006")),
}
REEL = BASE + """<body style='width:1280px;height:720px;background:#0a0c0b'><div id=s></div><script>
const P=%s,ME="%s";const s=document.getElementById('s');
const e=t=>1-Math.pow(1-Math.min(Math.max(t,0),1),4);
const tx=(txt,x,y,sz,k,d=0,c='#f4f1ea',f='Fr')=>`<div style="left:${x}px;top:${y}px;font:500 ${sz}px ${f};color:${c};white-space:nowrap;opacity:${e((k-d)*2)};transform:translateY(${(1-e((k-d)*1.6))*50}px)">${txt}</div>`;
window.seek=t=>{let h='';
 if(t<3){const k=t; h=tx('MD AFFAN ANWAR',150,260,100,k)+tx('CREATIVE DEVELOPER TRAINEE',155,400,28,k,.5,'#4fd6a0','Mr')+`<div style="left:155px;top:460px;height:2px;width:${e(k/2)*970}px;background:#4fd6a0"></div>`}
 else if(t<6){const k=t-3, o=e((3-k)*3);
  const ring=(sz,sp)=>`<div style="left:${880-sz/2}px;top:${380-sz/2}px;width:${sz}px;height:${sz*.42}px;border:2px solid #4fd6a055;border-radius:50%%;transform:rotate(${sp}deg) scale(${e(k*.9)})"></div>`;
  h=`<div style="left:0;top:0;width:1280px;height:720px;opacity:${o}">`
  +Array.from({length:28},(_,i)=>`<div style="left:${(i*173)%%1240+20}px;top:${(i*97+640-k*(30+i%%5*14))%%680+20}px;width:${3+i%%4*2}px;height:${3+i%%4*2}px;border-radius:50%%;background:#4fd6a0;opacity:${(.25+i%%3*.2)*e(k-.2)}"></div>`).join('')
  +ring(760,-24+k*14)+ring(640,30-k*18)
  +`<div style="left:660px;top:${110+(1-e(k*.8))*300}px;width:440px;height:610px;border-radius:220px 220px 0 0;background:linear-gradient(#1f5a44,#0e1f19);transform:scale(${e(k*1.2)})"></div>`
  +`<img src="${ME}" style="left:${590-k*8}px;bottom:${-(1-e(k*.75))*560}px;width:${580+k*16}px;opacity:${e(k*2)}">`
  +tx("Hi, I'm",90,210,54,k,.4,'#4fd6a0')+tx('Affan.',84,280,150,k,.6)+tx('I design, code and animate.',92,480,28,k,.9,'#a9afac','Mr')+'</div>'}
 else if(t<14){const i=Math.floor((t-6)/2),k=(t-6)%%2,p=P[i];
  h=`<img src="${p[2]}" style="left:470px;top:110px;width:760px;border-radius:16px;transform:perspective(1400px) rotateY(${-24+14*e(k/2)}deg) scale(${1+k*.04});opacity:${e(k*2.5)}">`+tx('0'+(i+1),80,200,30,k,0,'#4fd6a0','Mr')+tx(p[0],80,260,66,k,.1)+tx(p[1],82,370,24,k,.25,'#a9afac','Mr')+`<div style="left:0;top:0;height:720px;width:1280px;background:#4fd6a0;transform:translateX(${k<.45?e(k*2.2)*101:101}%%)"></div>`}
 else{const k=t-14; h=tx("Let's create",250,230,120,k)+tx('something extraordinary.',250,375,70,k,.35,'#4fd6a0')}
 s.innerHTML=h};
</script>"""
import json
with sync_playwright() as p:
    b = p.chromium.launch()
    for n,(w,h,body) in C.items():
        pg = b.new_page(viewport={'width':w,'height':h}); pg.set_content(BASE+body); pg.wait_for_timeout(400)
        pg.screenshot(path=str(R/f"public/creatives/{n}.png")); pg.close()
        Image.open(R/f"public/creatives/{n}.png").convert("RGB").save(R/f"public/creatives/{n}.webp", quality=86); (R/f"public/creatives/{n}.png").unlink()
    P = [[a,c,uri(f"public/projects/{d}.webp")] for a,c,d in [("WorkMate","Task manager","workmate"),("SkyCast","Weather app","skycast"),("TripNest","Travel booking","tripnest"),("DineFlow","Food ordering","dineflow-2")]]
    pg = b.new_page(viewport={'width':1280,'height':720}); pg.set_content(REEL % (json.dumps(P), uri("public/images/affan.webp"))); pg.wait_for_timeout(800)
    with tempfile.TemporaryDirectory() as d:
        for i in range(17*30):
            pg.evaluate(f"seek({i/30})"); pg.screenshot(path=f"{d}/{i:04d}.jpg", type="jpeg", quality=90)
        subprocess.run(["ffmpeg","-y","-loglevel","error","-framerate","30","-i",f"{d}/%04d.jpg","-c:v","libx264","-pix_fmt","yuv420p","-crf","25","-movflags","+faststart",str(R/"public/videos/showreel.mp4")],check=True)
        Image.open(f"{d}/0075.jpg").save(R/"public/videos/poster.webp", quality=84)
    b.close()
