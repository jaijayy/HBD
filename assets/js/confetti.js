
export function burstConfetti(canvas){
  const ctx = canvas.getContext('2d', { alpha: true })
  const W = canvas.width = canvas.offsetWidth
  const H = canvas.height = canvas.offsetHeight
  const particles = Array.from({length:90}, () => ({
    x: W/2, y: H/2, r: 2+Math.random()*4, a: Math.random()*Math.PI*2,
    v: 2+Math.random()*6, g: .15+Math.random()*.25, c: `hsl(${Math.random()*360},90%,60%)`, o: 1
  }))
  let t = 0
  function tick(){
    t++
    ctx.clearRect(0,0,W,H)
    for(const p of particles){
      p.v *= 0.98
      p.x += Math.cos(p.a)*p.v
      p.y += Math.sin(p.a)*p.v + p.g*t*0.02
      p.o *= 0.985
      ctx.globalAlpha = p.o
      ctx.fillStyle = p.c
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill()
    }
    ctx.globalAlpha = 1
    if(t<120) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
