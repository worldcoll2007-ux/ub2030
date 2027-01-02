/* ===== УБ-ын холбоос: Уянгын хэсгүүд эндхийн тоглоомтой зөв ойлголцоно ===== */
{
 /* turn signals live in the car panel (Машины самбар): 1 left, 2 right, 3 hazard */
 let sg=0;Object.defineProperty(UP,"sig",{get(){const c=M.life&&M.life.cr;return c?c.hz?3:c.l?1:c.r?2:0:sg},set(v){sg=v;const c=M.life&&M.life.cr;if(c){c.l=v===1?1:0;c.r=v===2?1:0;c.hz=v===3?1:0;const p=mt("crp");p&&!p.hidden&&M.life.panel()}}});
 /* nothing of the school or the ravine is here */
 UP.m5={on:0,want:0};
 /* a taxi and a police car wear another car's body */
 sc.taxi||(sc.taxi=sc.hyb2);sc.police||(sc.police=sc.saloon);
}
/* гэрлийн зураг (src/light.js): хотод 320 м өргөн, 330 м өндрөөс; нар, сүүдэр нь 2030.21-д аль хэдийн тохирсон */
UP.liW=320;UP.liH=330;UP.liC={sun:1.12,hemi:.92,low:1.35,sat:1.20,con:.09,ex:.98,glow:2.2,nh:[.040,.054,.104]};
