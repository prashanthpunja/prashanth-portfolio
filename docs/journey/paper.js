/* The painted colour behind the flight and the case studies, and its tide of dots.
   The paper's texture never changes, so it is painted once per size and kept as a picture; a frame then only reads it.
   Working it out again for every pixel of every frame made scrolling stick on an iPad (28 Dec 2026). */
export function makePaper(gb){
 const sh=(k,s)=>{const o=gb.createShader(k);gb.shaderSource(o,s);gb.compileShader(o);if(!gb.getShaderParameter(o,gb.COMPILE_STATUS))console.error(gb.getShaderInfoLog(o));return o;};
 const prog=(fs,names)=>{const p=gb.createProgram();gb.attachShader(p,sh(gb.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gb.attachShader(p,sh(gb.FRAGMENT_SHADER,fs));gb.bindAttribLocation(p,0,'p');gb.linkProgram(p);const u={};for(const k of names)u[k]=gb.getUniformLocation(p,k);return [p,u];};
 /* r: the ragged edge of the tide, g: the brush strokes, b: the grain */
 const [bp,bu]=prog(`precision highp float;uniform vec2 R;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float fb(vec2 p){return n(p)*.5+n(p*2.1)*.26+n(p*4.4)*.15+n(p*9.1)*.09;}
 void main(){vec2 q=gl_FragCoord.xy,u=q/R.y;gl_FragColor=vec4(fb(u*3.),fb(vec2(u.x*2.2+u.y*.9,u.y*5.)*3.),h(q),1.);}`,['R']);
 const [dp,U]=prog(`precision highp float;uniform sampler2D N;uniform vec2 R,O;uniform vec3 A,B;uniform float t,m,d,o;
 void main(){vec2 q=gl_FragCoord.xy,u=q/R.y;vec3 z=texture2D(N,q/R).rgb;float f=m<.5?u.y:m<1.5?distance(u,O)/1.5:1.-q.x/R.x;f+=(z.r-.5)*.22;
  float w=clamp((t*1.5-f-.12)*3.2,0.,1.);vec2 g=mat2(.866,.5,-.5,.866)*q/d;float k=length(fract(g)-.5);float s=t<=0.?0.:t>=1.?1.:(1.-smoothstep(w*.76-.05,w*.76+.05,k))*smoothstep(0.,.07,w);
  vec3 c=mix(o>.5?B:A,B,s);c*=1.+(z.g-.5)*.10;c+=(z.b-.5)*.022;vec2 v=q/R-.5;c*=1.04-.16*dot(v,v);float al=o>.5?s:1.;gl_FragColor=vec4(clamp(c,0.,1.)*al,al);}`,['N','R','O','A','B','t','m','d','o']);
 gb.bindBuffer(gb.ARRAY_BUFFER,gb.createBuffer());gb.bufferData(gb.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gb.STATIC_DRAW);gb.enableVertexAttribArray(0);gb.vertexAttribPointer(0,2,gb.FLOAT,false,0,0);
 const tx=gb.createTexture(),fbo=gb.createFramebuffer();let W=0,H=0,seen='';
 function size(w,h){gb.viewport(0,0,w,h);seen='';if(w===W&&h===H||!w||!h)return;W=w;H=h;gb.bindTexture(gb.TEXTURE_2D,tx);gb.texImage2D(gb.TEXTURE_2D,0,gb.RGBA,w,h,0,gb.RGBA,gb.UNSIGNED_BYTE,null);for(const [k,v] of [[gb.TEXTURE_MIN_FILTER,gb.NEAREST],[gb.TEXTURE_MAG_FILTER,gb.NEAREST],[gb.TEXTURE_WRAP_S,gb.CLAMP_TO_EDGE],[gb.TEXTURE_WRAP_T,gb.CLAMP_TO_EDGE]])gb.texParameteri(gb.TEXTURE_2D,k,v);
  gb.bindFramebuffer(gb.FRAMEBUFFER,fbo);gb.framebufferTexture2D(gb.FRAMEBUFFER,gb.COLOR_ATTACHMENT0,gb.TEXTURE_2D,tx,0);gb.useProgram(bp);gb.uniform2f(bu.R,w,h);gb.drawArrays(gb.TRIANGLES,0,3);gb.bindFramebuffer(gb.FRAMEBUFFER,null);}
 /* a frame that would look the same as the last one is not drawn again */
 function draw(A,B,t,{m=0,ox=.5,oy=.5,d=6,over=false}={}){const key=[A,B,t.toFixed(4),m,ox.toFixed(3),oy.toFixed(3),d.toFixed(3),over].join();if(key===seen)return;seen=key;
  gb.useProgram(dp);gb.uniform1i(U.N,0);gb.uniform2f(U.R,W,H);gb.uniform2f(U.O,ox,oy);gb.uniform3fv(U.A,A);gb.uniform3fv(U.B,B);gb.uniform1f(U.t,t);gb.uniform1f(U.m,m);gb.uniform1f(U.d,d);gb.uniform1f(U.o,over?1:0);if(over){gb.clearColor(0,0,0,0);gb.clear(gb.COLOR_BUFFER_BIT);}gb.drawArrays(gb.TRIANGLES,0,3);}
 return {size,draw};}
