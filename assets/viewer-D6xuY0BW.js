import{w as H,z as X,ap as F,J as V,b1 as $,y as c,X as J,aU as K,bd as Y,P as Z,U as ee,be as te,F as ae,bf as se,bg as ie,bh as oe,bi as ne,bj as re,bk as j,bl as le,bm as de,bn as pe,s as ce,t as ge,bo as he,C as ue,ae as fe,x as me,aa as G,ab as Me,aQ as we,G as _e,b3 as U,B as O,E as be,W as xe,H as Ce,o as Pe,q as Se,r as Ee,a as C,b8 as ve}from"./Pokemon-kpVG9q55.js";class Ae extends H{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new X;e.deleteAttribute("uv");const s=new F({side:V}),n=new F,l=new $(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);const h=new c(e,s);h.position.set(-.757,13.219,.717),h.scale.set(31.713,28.305,28.591),this.add(h);const d=new J(e,n,6),a=new K;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),d.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),d.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),d.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),d.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),d.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),d.setMatrixAt(5,a.matrix),this.add(d);const S=new c(e,u(50));S.position.set(-16.116,14.37,8.208),S.scale.set(.1,2.428,2.739),this.add(S);const E=new c(e,u(50));E.position.set(-16.109,18.021,-8.207),E.scale.set(.1,2.425,2.751),this.add(E);const v=new c(e,u(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);const A=new c(e,u(43));A.position.set(-.462,8.89,14.52),A.scale.set(4.38,5.441,.088),this.add(A);const N=new c(e,u(20));N.position.set(3.235,11.486,-12.541),N.scale.set(2.5,2,.1),this.add(N);const T=new c(e,u(100));T.position.set(0,20,0),T.scale.set(1,.1,1),this.add(T)}dispose(){const e=new Set;this.traverse(s=>{s.isMesh&&(e.add(s.geometry),e.add(s.material))});for(const s of e)s.dispose()}}function u(t){return new Y({color:0,emissive:16777215,emissiveIntensity:t})}const b={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ne extends Z{constructor(){super(),this.isOutputPass=!0,this.uniforms=ee.clone(b.uniforms),this.material=new te({name:b.name,uniforms:this.uniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this._fsQuad=new ae(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,s,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oe?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ne?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===re?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===j?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===le?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===de?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pe&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const L=new URLSearchParams(location.search),m=L.get("subject")??"all",W=L.get("angle")??"three_quarter",Te=L.get("bg")??"studio",Re=document.getElementById("app"),i=new ce({antialias:!1,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio,2));i.setSize(window.innerWidth,window.innerHeight);i.outputColorSpace=ge;i.toneMapping=j;i.toneMappingExposure=1.05;i.shadowMap.enabled=!0;i.shadowMap.type=he;Re.appendChild(i.domElement);const r=new H,Fe={studio:2764856,dark:855826,white:15262941}[Te]??2764856;r.background=new ue(Fe);const Ie=new fe(i);r.environment=Ie.fromScene(new Ae,.04).texture;r.environmentIntensity=.85;const p=new me(38,window.innerWidth/window.innerHeight,.01,50),o=new G(16773853,3.4);o.position.set(-1.4,2.2,1.9);o.castShadow=!0;o.shadow.mapSize.set(2048,2048);o.shadow.camera.near=.1;o.shadow.camera.far=8;o.shadow.camera.left=-1;o.shadow.camera.right=1;o.shadow.camera.top=1;o.shadow.camera.bottom=-1;o.shadow.bias=-8e-4;o.shadow.normalBias=.012;r.add(o);const q=new G(12375280,.85);q.position.set(2.2,.7,1.2);r.add(q);const Q=new G(16771528,2.1);Q.position.set(.6,1.1,-2.4);r.add(Q);r.add(new Me(10470632,4866616,.5));const z=new c(new we(3,64),new F({color:3817801,roughness:.92,metalness:0}));z.rotation.x=-Math.PI/2;z.receiveShadow=!0;r.add(z);const M=[],P=[],g=new _e;r.add(g);function x(t,e){const s=ve(t);s.group.position.x=e,s.attention=.5,g.add(s.group),M.push(s)}let f=.55;if(m==="all")x("bulbasaur",-.62),x("charmander",0),x("squirtle",.62),f=1.25;else if(m==="pokeball"){const t=U(1);t.group.position.y=.037,g.add(t.group),P.push(t),f=.075}else if(m==="pokeball_open"){const t=U(1);t.group.position.y=.037,t.setOpen(1),g.add(t.group),P.push(t),f=.09}else{x(m,0);const t=new O().setFromObject(M[0].group);f=Math.max(t.max.y-t.min.y,t.max.x-t.min.x)*.72}const I={front:[0,.12],three_quarter:[.62,.2],side:[Math.PI/2,.12],back:[Math.PI,.18],top:[.6,.85],low:[.5,-.05]},[B,R]=I[W]??I.three_quarter;function k(){const t=new O().setFromObject(g),e=t.getCenter(new C),s=t.getSize(new C),n=Math.max(s.x,s.y,s.z)*.62||f,l=n/Math.tan(p.fov*Math.PI/360)+n*.6;p.position.set(e.x+Math.sin(B)*Math.cos(R)*l,e.y+Math.sin(R)*l+s.y*.06,e.z+Math.cos(B)*Math.cos(R)*l),p.lookAt(e.x,e.y,e.z),p.updateProjectionMatrix(),o.target.position.copy(e),r.add(o.target)}k();const _=new be(i,new xe(window.innerWidth,window.innerHeight,{type:Ce,samples:4}));_.addPass(new Pe(r,p));_.addPass(new Ne);_.addPass(new Se);const D=new Ee;let y=!1;const w={triangles:0,calls:0};i.setAnimationLoop(()=>{const t=Math.min(D.getDelta(),.05),e=D.elapsedTime;for(const s of M)s.update(t,e);for(const s of P)s.update(t,e);y&&(g.rotation.y=e*.4),i.info.reset(),i.info.autoReset=!1,_.render(),w.triangles=i.info.render.triangles,w.calls=i.info.render.calls,i.info.autoReset=!0});window.addEventListener("resize",()=>{p.aspect=window.innerWidth/window.innerHeight,p.updateProjectionMatrix(),i.setSize(window.innerWidth,window.innerHeight),_.setSize(window.innerWidth,window.innerHeight),k()});window.addEventListener("keydown",t=>{t.code==="Space"&&(y=!y)});Object.assign(window,{__VIEWER__:{scene:r,camera:p,renderer:i,creatures:M,balls:P,root:g,frame:k,setAngle(t){const e=I[t];e&&ye(e[0],e[1])},celebrate(){for(const t of M)t.celebrate()},triangles:()=>w.triangles,drawCalls:()=>w.calls}});function ye(t,e){const s=new O().setFromObject(g),n=s.getCenter(new C),l=s.getSize(new C),h=Math.max(l.x,l.y,l.z)*.62||f,d=h/Math.tan(p.fov*Math.PI/360)+h*.6;p.position.set(n.x+Math.sin(t)*Math.cos(e)*d,n.y+Math.sin(e)*d+l.y*.06,n.z+Math.cos(t)*Math.cos(e)*d),p.lookAt(n.x,n.y,n.z)}window.dispatchEvent(new CustomEvent("viewer:ready"));requestAnimationFrame(()=>console.info(`[viewer] ${m} ${W} — ${(w.triangles/1e3).toFixed(1)}k tris`));
