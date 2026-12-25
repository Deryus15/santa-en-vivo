// Anima la imagen del trineo en la GPU: cada reno sube, baja y mueve las patas a su ritmo
function galope({src, deer}) {
  const c = document.createElement('canvas'), gl = c.getContext('webgl', {premultipliedAlpha:true});
  const img = new Image(); let ready = false, uT;
  img.onload = () => {
    c.width = img.width; c.height = img.height;
    const sh = (type, code) => { const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0,1);}'));
    const asp = (img.height / img.width).toFixed(4);
    const body = deer.map(([x,y,r], i) => `
      { vec2 d=(v-vec2(${x},${y}))*vec2(1.,${asp}); float r=${r};
        float ph=t*9.+${(i*1.7).toFixed(2)};
        float w=exp(-dot(d,d)/(r*r*.55));
        o.y+=sin(ph)*r*.11*w/${asp};
        vec2 l=d-vec2(0.,r*.95); float wl=exp(-dot(l,l)/(r*r*.22));
        o.y+=sin(ph+1.6)*r*.22*wl/${asp};
        o.x+=sin(ph+.6)*r*.2*wl*sign(d.x); }`).join('');
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float t;uniform sampler2D s;
      void main(){ vec2 o=vec2(0.); ${body} gl_FragColor=texture2D(s,v+o); }`));
    gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    uT = gl.getUniformLocation(p, 't'); gl.viewport(0, 0, c.width, c.height); ready = true;
  };
  img.src = src;
  return { draw(g, sec, x, y, rot) {
    if (!ready) return;
    gl.uniform1f(uT, sec % 1000); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const k = Math.min(640/c.width, 660/c.height), w = c.width*k, h = c.height*k;
    g.save(); g.translate(x, y); g.rotate(rot);
    const halo = g.createRadialGradient(0, h*.2, 0, 0, h*.2, w*.6);
    halo.addColorStop(0, 'rgba(255,180,80,.16)'); halo.addColorStop(1, 'rgba(255,180,80,0)');
    g.fillStyle = halo; g.fillRect(-w, -h*.6, w*2, h*1.3);
    g.drawImage(c, -w/2, -h/2, w, h);
    g.restore();
  }};
}
