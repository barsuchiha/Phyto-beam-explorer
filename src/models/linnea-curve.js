// Smooth far-field approximation fitted to LEDiL's J Series 2835 summary:
// 28° FWHM; 56/58° FWTM. NOT the vendor IES or a near-field ray file.
// Azimuth-averaged 57° FWTM; variation is audited in the study.
export function createLinneaCurve(fwhm=28,fwtm=57){
 const ratio=(Math.tan(fwtm*Math.PI/360)/Math.tan(fwhm*Math.PI/360))**2;
 let lo=1e-8,hi=100;
 for(let i=0;i<80;i++){const x=(lo+hi)/2;if(Math.log1p(ratio*x)/Math.log1p(x)>Math.log(10)/Math.log(2))lo=x;else hi=x;}
 const x=(lo+hi)/2,b=Math.log(2)/Math.log1p(x),a=Math.tan(fwhm*Math.PI/360)/Math.sqrt(x);
 const relative=mu=>mu<=0?0:Math.pow(1+(1-mu*mu)/(mu*mu*a*a),-b);
 const N=4096,h=1/N;let sum=0;for(let i=0;i<=N;i++)sum+=(i===0||i===N?1:i%2?4:2)*relative(i*h);
 const integral=2*Math.PI*sum*h/3;
 return {id:'linnea-fitted-far-field',fwhm,fwtm,normalizedIntensity(theta){return relative(Math.cos(theta))/integral;}};
}
export const linneaCurve=createLinneaCurve();
