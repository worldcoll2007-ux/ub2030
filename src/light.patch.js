// Гэрэл: src/light.js-ийн зургийг бүх материал уншина (эргэн тойрны тусгал, тэнгэрийн сүүдэр). Хотод өндөр байшинтай тул том хүрээтэй.
module.exports=[
 ['Ys.setValue(H,"viewMatrix",rA.matrixWorldInverse);','Ys.setValue(H,"viewMatrix",rA.matrixWorldInverse);UPX.li&&UPX.li.set(Ys,H,rA);'],
 [`		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,`		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	uniform highp sampler2D tG5;uniform highp vec4 uG5;uniform highp mat4 uVi5;
	vec3 gi5(vec3 irr,highp vec3 vp,vec3 vn){if(uG5.w<.004)return irr;highp vec3 p=(uVi5*vec4(vp,1.)).xyz;vec3 n=mat3(uVi5)*vn;highp vec2 u=(p.xz-uG5.xy)/${'${G5W}'};vec2 e=abs(u-.5);float f=uG5.w*(1.-smoothstep(.40,.49,max(e.x,e.y)));if(f<.004)return irr;
	 highp float y=p.y-uG5.z;vec2 o=n.xz/${'${G5W}'};vec4 a=textureLod(tG5,u+o*${'${G5X}'},${'${G5A}'}),b=textureLod(tG5,u+o*${'${G5Y}'},${'${G5B}'}),c=textureLod(tG5,u+o*${'${G5Z}'},${'${G5C}'});
	 vec3 h=max(vec3(a.a,b.a,c.a)-y-vec3(.10,.16,.3),0.)*vec3(${'${G5H}'});h*=h;vec3 v3=1./(1.+h);float v=v3.x*v3.y*v3.z,w=.5*n.y+.5;v=mix(1.,v,.92);
	 vec3 L=(b.rgb*.55+c.rgb*.45)*3.14159,sk=hemisphereLights[0].skyColor*w*v,gr=mix(hemisphereLights[0].groundColor*.25,L,.82)*(1.-w)+L*(1.-v)*.16*w;return mix(irr,sk+gr,f);}
#endif`],
 [`			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif`,`			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
		irradiance=gi5(irradiance,geometryPosition,geometryNormal);
	#endif
#endif`],
];
