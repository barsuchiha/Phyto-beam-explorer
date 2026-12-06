function jo(s=28,e=57){let t=(Math.tan(e*Math.PI/360)/Math.tan(s*Math.PI/360))**2,n=1e-8,i=100;for(let u=0;u<80;u++){let p=(n+i)/2;Math.log1p(t*p)/Math.log1p(p)>Math.log(10)/Math.log(2)?n=p:i=p}let r=(n+i)/2,a=Math.log(2)/Math.log1p(r),o=Math.tan(s*Math.PI/360)/Math.sqrt(r),l=u=>u<=0?0:Math.pow(1+(1-u*u)/(u*u*o*o),-a),c=4096,h=1/c,d=0;for(let u=0;u<=c;u++)d+=(u===0||u===c?1:u%2?4:2)*l(u*h);let m=2*Math.PI*d*h/3;return{id:"linnea-fitted-far-field",fwhm:s,fwtm:e,normalizedIntensity(u){return l(Math.cos(u))/m}}}var oa=jo();var de=(s,e,t,n=.9,i)=>({min:s,max:e,initial:t,width:n,depth:.85,crown:.85,form:"broad",...i?{note:i}:{}}),pe=(s,e,t,n,i)=>({habit:s,leaf:e,count:t,...n?{pattern:n}:{},...i?{leaflets:i}:{}}),me=(s,e,t,n,i,r,a,o={})=>({habit:s,pitch:e,bend:t,length:n,width:i,lengthLimit:r,note:a,cup:.035,twist:4,petiole:.08,...o}),fe=(s,e,t,n,i,r,a,o)=>({name:s,size:e,group:t,url:`https://plants.ces.ncsu.edu/plants/${n}/`,shape:i,art:r,architecture:a,lightNote:o}),dn="\u041B\u0438\u0430\u043D\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435: \u0432\u044B\u0441\u043E\u0442\u0430 \u043E\u0442 \u0433\u0440\u0443\u043D\u0442\u0430, \u0430 \u043D\u0435 \u0434\u043B\u0438\u043D\u0430 \u0441\u0432\u0438\u0441\u0430\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u0431\u0435\u0433\u0430.",dt={adansonii:fe("\u041C\u043E\u043D\u0441\u0442\u0435\u0440\u0430 \u041C\u0430\u043D\u043A\u0438 \xB7 \u0430\u0434\u0430\u043D\u0441\u043E\u043D\u0438\u044F","\u043B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435","medium","monstera-adansonii",de(20,180,65,.65,dn),pe("climber","perforated",[5,28]),me("climber",[-10,25],-22,.28,.2,30,"\u041B\u0438\u0430\u043D\u0430 \u0441 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u043F\u0435\u0440\u0444\u043E\u0440\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438; \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u044E\u0442 \u043B\u0443\u0447\u0438.",{petiole:.1}),"\u041F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u041C\u0430\u043D\u043A\u0438 \u0437\u0434\u0435\u0441\u044C \u2014 \u043C\u043E\u043D\u0441\u0442\u0435\u0440\u0430 \u0430\u0434\u0430\u043D\u0441\u043E\u043D\u0438\u044F (Monkey Mask), \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043D\u0430\u044F \u043D\u0430 \u043E\u043F\u043E\u0440\u0435; \u0444\u043E\u0440\u043C\u0430 \u0438 \u0447\u0438\u0441\u043B\u043E \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u0439 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435."),nolina:fe("\u041D\u043E\u043B\u0438\u043D\u0430 \xB7 \u0431\u043E\u043A\u0430\u0440\u043D\u0435\u044F","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","high","beaucarnea-recurvata",de(25,200,80,.8),pe("canes","strap",[24,70]),me("ponytail",[45,78],-125,.85,.022,120,"\u0423\u0442\u043E\u043B\u0449\u0451\u043D\u043D\u043E\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u0442\u0432\u043E\u043B\u0430 \u0438 \u0432\u0435\u0440\u0445\u0443\u0448\u0435\u0447\u043D\u044B\u0439 \u043F\u0443\u0447\u043E\u043A \u0434\u043B\u0438\u043D\u043D\u044B\u0445 \u0434\u0443\u0433\u043E\u043E\u0431\u0440\u0430\u0437\u043D\u044B\u0445 \u043B\u0435\u043D\u0442.",{cup:.08,twist:2}),"\u0421\u0432\u0435\u0442\u043E\u043B\u044E\u0431\u0438\u0432\u0430: \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0435 \u043E\u043A\u043D\u043E. \u042D\u0442\u043E \u0431\u043E\u043A\u0430\u0440\u043D\u0435\u044F \u0441 \u0437\u0430\u043F\u0430\u0441\u043E\u043C \u0432\u043E\u0434\u044B \u0432 \u0443\u0442\u043E\u043B\u0449\u0451\u043D\u043D\u043E\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0441\u0442\u0432\u043E\u043B\u0430, \u0430 \u043D\u0435 \u043F\u0430\u043B\u044C\u043C\u0430 \u0434\u043B\u044F \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u0443\u0433\u043B\u0430."),albo:fe("\u041C\u043E\u043D\u0441\u0442\u0435\u0440\u0430 \u0410\u043B\u044C\u0431\u0430","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","medium","monstera-deliciosa",de(30,220,90,.85,dn),pe("climber","split",[4,18],"albo"),me("climber",[-20,20],-25,.33,.3,80,"\u0411\u0435\u043B\u043E\u043F\u0451\u0441\u0442\u0440\u0430\u044F \u043C\u043E\u043D\u0441\u0442\u0435\u0440\u0430 deliciosa \u043D\u0430 \u043E\u043F\u043E\u0440\u0435. \u0411\u0435\u043B\u044B\u0435 \u0443\u0447\u0430\u0441\u0442\u043A\u0438 \u2014 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043E\u043A\u0440\u0430\u0441\u043A\u0430.",{petiole:.14}),"\u041D\u0443\u0436\u0435\u043D \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0443\u0447\u0430\u0441\u0442\u043E\u043A \u0441 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u043C \u0441\u0432\u0435\u0442\u043E\u043C. \u041F\u0435\u0441\u0442\u0440\u043E\u043B\u0438\u0441\u0442\u043D\u044B\u0435 \u043C\u043E\u043D\u0441\u0442\u0435\u0440\u044B \u043E\u0431\u044B\u0447\u043D\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0435\u0435 \u043A \u0441\u0432\u0435\u0442\u0443, \u0447\u0435\u043C \u0437\u0435\u043B\u0451\u043D\u044B\u0435. \u0417\u0434\u0435\u0441\u044C Albo Variegata: \u0431\u0435\u043B\u044B\u0435 \u0441\u0435\u043A\u0442\u043E\u0440\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0446\u0432\u0435\u0442\u043E\u043C, \u043D\u043E \u0438\u0445 \u0444\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437 \u043D\u0435 \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u0443\u0435\u0442\u0441\u044F. PPFD \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u0432\u0441\u0435\u0439 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0435; \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u043D\u043E\u0440\u043C\u044B DLI \u0434\u043B\u044F \u0410\u043B\u044C\u0431\u044B \u0443 \u043D\u0430\u0441 \u043D\u0435\u0442."),rhaphidophora:fe("\u0420\u0430\u0444\u0438\u0434\u043E\u0444\u043E\u0440\u0430 \u0442\u0435\u0442\u0440\u0430\u0441\u043F\u0435\u0440\u043C\u0430","\u043B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435","medium","rhaphidophora-tetrasperma",de(25,200,85,.65,dn),pe("climber","split",[6,30]),me("climber",[-5,25],-18,.23,.2,30,"\u041B\u0438\u0430\u043D\u0430 \u0441 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u043C\u0438 \u0440\u0430\u0441\u0441\u0435\u0447\u0451\u043D\u043D\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438.",{petiole:.08}),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u0421\u0438\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u044F\u043C\u043E\u0435 \u0441\u043E\u043B\u043D\u0446\u0435 \u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u0436\u0438\u0433\u0430\u0442\u044C \u043B\u0438\u0441\u0442\u044C\u044F. \u042D\u0442\u043E \u0440\u0430\u0444\u0438\u0434\u043E\u0444\u043E\u0440\u0430, \u0445\u043E\u0442\u044F \u0435\u0451 \u0447\u0430\u0441\u0442\u043E \u043D\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u043C\u0438\u043D\u0438-\u043C\u043E\u043D\u0441\u0442\u0435\u0440\u043E\u0439."),scindapsus:fe("\u0421\u0446\u0438\u043D\u0434\u0430\u043F\u0441\u0443\u0441 \u043F\u0438\u043A\u0442\u0443\u0441","\u043B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435","medium","scindapsus-pictus",de(20,150,60,.7,dn),pe("climber","heart",[6,30],"satin"),me("climber",[-15,20],-20,.26,.22,20,"\u041B\u0438\u0430\u043D\u0430 \u0441 \u0441\u0435\u0440\u0434\u0446\u0435\u0432\u0438\u0434\u043D\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438 \u0438 \u0441\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u043C\u0438 \u043F\u044F\u0442\u043D\u0430\u043C\u0438."),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u0431\u0435\u0437 \u043F\u0440\u044F\u043C\u043E\u0433\u043E \u0441\u043E\u043B\u043D\u0446\u0430. \u0421\u0435\u0440\u0435\u0431\u0440\u0438\u0441\u0442\u044B\u0435 \u043F\u044F\u0442\u043D\u0430 \u2014 \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043E\u043A\u0440\u0430\u0441\u043A\u0430; \u043E\u043D\u0438 \u043D\u0435 \u0434\u0430\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u043E\u043F\u0440\u0430\u0432\u043A\u0438 \u043A \u0440\u0430\u0441\u0447\u0451\u0442\u0443 \u0441\u0432\u0435\u0442\u0430."),hoya:fe("\u0425\u043E\u0439\u044F \u043A\u0430\u0440\u043D\u043E\u0437\u0430","\u043B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435","medium","hoya-carnosa",de(20,160,60,.7,dn),pe("climber","oval",[8,40]),me("climber",[5,30],-12,.22,.12,13,"\u0421\u0443\u043F\u0440\u043E\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u043B\u043E\u0442\u043D\u044B\u0435 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0432\u0434\u043E\u043B\u044C \u043B\u0438\u0430\u043D\u044B.",{opposite:!0,petiole:.03}),"\u041D\u0443\u0436\u0435\u043D \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043A\u0440\u0443\u0433\u043B\u044B\u0439 \u0433\u043E\u0434. \u041A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440 \u043E\u0446\u0435\u043D\u0438\u0432\u0430\u0435\u0442 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u0442\u044C\u0435\u0432 \u0438 \u043D\u0435 \u043E\u0431\u0435\u0449\u0430\u0435\u0442 \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u0435: \u043E\u043D\u043E \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043D\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0442 \u0441\u0432\u0435\u0442\u0430."),pilea:fe("\u041F\u0438\u043B\u0435\u044F \u043F\u0435\u043F\u0435\u0440\u043E\u043C\u0438\u0435\u0432\u0438\u0434\u043D\u0430\u044F","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","medium","pilea-peperomioides",de(10,50,25,1.2),pe("tree","coin",[6,24]),me("tree",[-5,20],-5,.3,.3,12,"\u041A\u0440\u0443\u0433\u043B\u044B\u0435 \u0449\u0438\u0442\u043E\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u0434\u043B\u0438\u043D\u043D\u044B\u0445 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445, \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0445 \u043A \u0446\u0435\u043D\u0442\u0440\u0443 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438.",{petiole:.3,cup:.03}),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u041F\u0440\u0438 \u043D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043A\u0435 \u0441\u0432\u0435\u0442\u0430 \u043F\u043E\u0431\u0435\u0433\u0438 \u0432\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u044E\u0442\u0441\u044F; \u043A\u0440\u0443\u0433\u043B\u044B\u0439 \u043B\u0438\u0441\u0442 \u043A\u0440\u0435\u043F\u0438\u0442\u0441\u044F \u043A \u0447\u0435\u0440\u0435\u0448\u043A\u0443 \u0431\u043B\u0438\u0436\u0435 \u043A \u0446\u0435\u043D\u0442\u0440\u0443."),oxalis:fe("\u041A\u0438\u0441\u043B\u0438\u0446\u0430 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0430\u044F","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","medium","oxalis-triangularis",de(10,40,22,1.2),pe("palmate","triangle",[5,18],"purple",3),me("trifoliate",[0,15],-7,.28,.32,10,"\u0422\u0440\u0438 \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u044B\u0445 \u043B\u0438\u0441\u0442\u043E\u0447\u043A\u0430 \u043D\u0430 \u043E\u0434\u043D\u043E\u043C \u0447\u0435\u0440\u0435\u0448\u043A\u0435; \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0434\u043D\u0435\u0432\u043D\u043E\u0435 \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435.",{cup:.015}),"\u041F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043C\u0435\u0441\u0442\u043E: \u0432\u0438\u0434 \u0440\u0430\u0441\u0442\u0451\u0442 \u043D\u0430 \u0441\u043E\u043B\u043D\u0446\u0435 \u0438 \u0432 \u043F\u043E\u043B\u0443\u0442\u0435\u043D\u0438. \u0417\u0434\u0435\u0441\u044C \u043B\u0438\u0441\u0442\u044C\u044F \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u044B \u0434\u043D\u0451\u043C; \u043D\u043E\u0447\u043D\u043E\u0435 \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u043D\u0438\u0435 \u043D\u0435 \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u0443\u0435\u0442\u0441\u044F."),maranta:fe("\u041C\u0430\u0440\u0430\u043D\u0442\u0430 \u0431\u0435\u043B\u043E\u0436\u0438\u043B\u044C\u0447\u0430\u0442\u0430\u044F","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","medium","maranta-leuconeura",de(10,50,25,1.3),pe("basal","oval",[6,26],"prayer"),me("basal",[0,20],-10,.48,.3,18,"\u041D\u0438\u0437\u043A\u0438\u0439 \u0440\u0430\u0441\u043A\u0438\u0434\u0438\u0441\u0442\u044B\u0439 \u043A\u0443\u0441\u0442 \u0441 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u0443\u0437\u043E\u0440\u0447\u0430\u0442\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438, \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u044B\u043C\u0438 \u0434\u043D\u0451\u043C."),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442, \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442 \u0431\u043E\u043B\u0435\u0435 \u0441\u043B\u0430\u0431\u043E\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435. \u041F\u0440\u044F\u043C\u043E\u0433\u043E \u0441\u043E\u043B\u043D\u0446\u0430 \u043B\u0443\u0447\u0448\u0435 \u0438\u0437\u0431\u0435\u0433\u0430\u0442\u044C. \u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0434\u043D\u0435\u0432\u043D\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u0442\u044C\u0435\u0432."),audrey:fe("\u0424\u0438\u043A\u0443\u0441 \u041E\u0434\u0440\u0438 \xB7 \u0431\u0435\u043D\u0433\u0430\u043B\u044C\u0441\u043A\u0438\u0439","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","medium","ficus-benghalensis",de(35,240,110,.65),pe("tree","oval",[7,32],"pale-vein"),me("tree",[10,35],-15,.25,.16,30,"\u0414\u0435\u0440\u0435\u0432\u0446\u0435 \u0441 \u0448\u0438\u0440\u043E\u043A\u0438\u043C\u0438 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u043E\u0439 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0436\u0438\u043B\u043A\u043E\u0439.",{petiole:.04}),"\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u0417\u0434\u0435\u0441\u044C \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u0433\u043E\u0440\u0448\u0435\u0447\u043D\u044B\u0439 \u041E\u0434\u0440\u0438; \u0440\u0430\u0437\u043C\u0435\u0440\u044B \u0434\u0438\u043A\u043E\u0433\u043E \u0431\u0435\u043D\u0433\u0430\u043B\u044C\u0441\u043A\u043E\u0433\u043E \u0444\u0438\u043A\u0443\u0441\u0430 \u043A \u043F\u043E\u043B\u0437\u0443\u043D\u043A\u0443 \u043D\u0435 \u043E\u0442\u043D\u043E\u0441\u044F\u0442\u0441\u044F."),schefflera:fe("\u0428\u0435\u0444\u0444\u043B\u0435\u0440\u0430 \u0434\u0440\u0435\u0432\u043E\u0432\u0438\u0434\u043D\u0430\u044F","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","medium","heptapleurum-arboricola",de(30,200,90,.8),pe("palmate","oval",[4,18],null,7),me("palmate",[5,25],-12,.19,.085,15,"\u041F\u0430\u043B\u044C\u0447\u0430\u0442\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F: \u0441\u0435\u043C\u044C \u043B\u0438\u0441\u0442\u043E\u0447\u043A\u043E\u0432 \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u043E\u0442 \u043A\u043E\u043D\u0446\u0430 \u043E\u0434\u043D\u043E\u0433\u043E \u0447\u0435\u0440\u0435\u0448\u043A\u0430.",{leaflets:7,petiole:.18}),"\u041F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u0421\u0438\u043B\u044C\u043D\u043E\u0435 \u043F\u0440\u044F\u043C\u043E\u0435 \u0441\u043E\u043B\u043D\u0446\u0435 \u043C\u043E\u0436\u0435\u0442 \u043E\u0431\u0436\u0435\u0447\u044C \u043B\u0438\u0441\u0442\u044C\u044F. \u0421\u043E\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u043E\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0432\u0438\u0434\u0430 \u2014 Heptapleurum arboricola."),pachira:fe("\u041F\u0430\u0445\u0438\u0440\u0430 \u0432\u043E\u0434\u043D\u0430\u044F","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","medium","pachira-aquatica",de(30,220,100,.8),pe("palmate","lance",[4,18],null,5),me("palmate",[5,30],-18,.25,.09,30,"\u0414\u0435\u0440\u0435\u0432\u0446\u0435 \u0441 \u043F\u0430\u043B\u044C\u0447\u0430\u0442\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438; \u0432 \u043C\u043E\u0434\u0435\u043B\u0438 \u043F\u044F\u0442\u044C \u043B\u0438\u0441\u0442\u043E\u0447\u043A\u043E\u0432 \u043D\u0430 \u0447\u0435\u0440\u0435\u0448\u043A\u0435.",{leaflets:5,petiole:.17}),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u0438 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442 \u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E\u0435 \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435. \u041F\u0440\u044F\u043C\u044B\u0435 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u044B\u0435 \u043B\u0443\u0447\u0438 \u043C\u043E\u0433\u0443\u0442 \u043E\u0431\u0436\u0438\u0433\u0430\u0442\u044C \u043B\u0438\u0441\u0442\u044C\u044F."),yucca:fe("\u042E\u043A\u043A\u0430 \u0441\u043B\u043E\u043D\u043E\u0432\u0430\u044F","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","high","yucca-gigantea",de(40,240,120,.65),pe("canes","sword",[18,54]),me("canes",[20,75],-18,.42,.055,65,"\u0416\u0451\u0441\u0442\u043A\u0438\u0435 \u043C\u0435\u0447\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0432 \u0432\u0435\u0440\u0445\u0443\u0448\u0435\u0447\u043D\u044B\u0445 \u0440\u043E\u0437\u0435\u0442\u043A\u0430\u0445 \u043D\u0430 \u0441\u0442\u0432\u043E\u043B\u0430\u0445.",{leafKind:"sword",cup:.08}),"\u0421\u0432\u0435\u0442\u043E\u043B\u044E\u0431\u0438\u0432\u0430, \u043F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E. \u0412 \u0442\u0451\u043C\u043D\u043E\u043C \u0443\u0433\u043B\u0443 \u0440\u0430\u0437\u0443\u043C\u043D\u043E \u043E\u0436\u0438\u0434\u0430\u0442\u044C \u0431\u043E\u043B\u044C\u0448\u0443\u044E \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u044C \u0432 \u0434\u043E\u0441\u0432\u0435\u0442\u043A\u0435, \u0447\u0435\u043C \u0443 \u0442\u0435\u043D\u0435\u0432\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u044B\u0445 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0439."),croton:fe("\u041A\u0440\u043E\u0442\u043E\u043D \xB7 \u043A\u043E\u0434\u0438\u0435\u0443\u043C","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","high","codiaeum-variegatum",de(20,160,65,.8),pe("succulent","pointed",[8,38],"croton"),me("branched",[10,40],-20,.32,.14,30,"\u0412\u0435\u0442\u0432\u044F\u0449\u0438\u0439\u0441\u044F \u043A\u0443\u0441\u0442 \u0441 \u0440\u0430\u0437\u043D\u043E\u0446\u0432\u0435\u0442\u043D\u044B\u043C\u0438 \u0443\u0434\u043B\u0438\u043D\u0451\u043D\u043D\u044B\u043C\u0438 \u043B\u0438\u0441\u0442\u044C\u044F\u043C\u0438; \u0432\u044B\u0431\u0440\u0430\u043D \u043E\u0434\u0438\u043D \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0439 \u043E\u0431\u043B\u0438\u043A \u0441\u043E\u0440\u0442\u0430."),"\u0414\u043B\u044F \u044F\u0440\u043A\u043E\u0439 \u043E\u043A\u0440\u0430\u0441\u043A\u0438 \u043D\u0443\u0436\u0435\u043D \u044F\u0440\u043A\u0438\u0439 \u0441\u0432\u0435\u0442, \u0432 \u0442\u043E\u043C \u0447\u0438\u0441\u043B\u0435 \u043D\u0435\u043A\u043E\u0442\u043E\u0440\u043E\u0435 \u043F\u0440\u044F\u043C\u043E\u0435 \u0441\u043E\u043B\u043D\u0446\u0435. \u041F\u0440\u0438 \u0441\u0438\u043B\u044C\u043D\u043E\u043C \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0438 \u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u0438 \u043D\u0438\u0436\u043D\u0438\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043C\u043E\u0433\u0443\u0442 \u0442\u0435\u0440\u044F\u0442\u044C\u0441\u044F. \u0420\u0430\u0437\u043D\u044B\u0435 \u0441\u043E\u0440\u0442\u0430 \u0437\u0430\u043C\u0435\u0442\u043D\u043E \u0440\u0430\u0437\u043B\u0438\u0447\u0430\u044E\u0442\u0441\u044F."),dieffenbachia:fe("\u0414\u0438\u0444\u0444\u0435\u043D\u0431\u0430\u0445\u0438\u044F","\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440","medium","dieffenbachia-seguine",de(25,180,80,.9),pe("basal","oval",[6,28],"cream"),me("shortCanes",[15,45],-28,.4,.25,50,"\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0451\u0441\u0442\u0440\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u043F\u0440\u044F\u043C\u044B\u0445 \u0441\u0442\u0435\u0431\u043B\u044F\u0445."),"\u041D\u0443\u0436\u0435\u043D \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u0441 \u0437\u0430\u0449\u0438\u0442\u043E\u0439 \u043E\u0442 \u043F\u0440\u044F\u043C\u044B\u0445 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u044B\u0445 \u043B\u0443\u0447\u0435\u0439. \u041F\u0451\u0441\u0442\u0440\u0430\u044F \u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u0432\u0438\u0437\u0443\u0430\u043B\u044C\u043D\u043E, \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0444\u043E\u0442\u043E\u0441\u0438\u043D\u0442\u0435\u0437 \u0441\u0432\u0435\u0442\u043B\u044B\u0445 \u0443\u0447\u0430\u0441\u0442\u043A\u043E\u0432 \u043D\u0435 \u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F."),asplenium:fe("\u0410\u0441\u043F\u043B\u0435\u043D\u0438\u0443\u043C \u0433\u043D\u0435\u0437\u0434\u043E\u0432\u043E\u0439","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","medium","asplenium-nidus",de(15,100,40,1.3),pe("rosette","strap",[8,28]),me("leafRosette",[25,75],-35,.95,.2,100,"\u0412\u043E\u0440\u043E\u043D\u043A\u043E\u0432\u0438\u0434\u043D\u0430\u044F \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u0446\u0435\u043B\u044C\u043D\u044B\u0445 \u0448\u0438\u0440\u043E\u043A\u0438\u0445 \u0432\u0430\u0439 \u0441 \u0442\u0451\u043C\u043D\u043E\u0439 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0436\u0438\u043B\u043A\u043E\u0439.",{cup:.12}),"\u041F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u0438\u043B\u0438 \u043B\u0451\u0433\u043A\u043E\u0435 \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 \u0443 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430. \u0418\u0437\u0431\u044B\u0442\u043E\u043A \u043F\u0440\u044F\u043C\u043E\u0433\u043E \u0441\u043E\u043B\u043D\u0446\u0430 \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u043F\u043E\u0436\u0435\u043B\u0442\u0435\u043D\u0438\u0435 \u043B\u0438\u0441\u0442\u044C\u0435\u0432."),nephrolepis:fe("\u041D\u0435\u0444\u0440\u043E\u043B\u0435\u043F\u0438\u0441 \u0432\u043E\u0437\u0432\u044B\u0448\u0435\u043D\u043D\u044B\u0439","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","medium","nephrolepis-exaltata",de(15,90,40,1.4),pe("fern","lance",[6,18]),me("fern",[0,20],-15,.2,.06,10,"\u041F\u0435\u0440\u0438\u0441\u0442\u044B\u0435 \u0434\u0443\u0433\u043E\u043E\u0431\u0440\u0430\u0437\u043D\u044B\u0435 \u0432\u0430\u0439\u0438 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0438\u0437 \u043F\u0440\u0438\u043A\u043E\u0440\u043D\u0435\u0432\u043E\u0433\u043E \u043F\u0443\u0447\u043A\u0430; \u043C\u0435\u043B\u043A\u0438\u0435 \u043B\u0438\u0441\u0442\u043E\u0447\u043A\u0438 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u044B \u043F\u043E\u043F\u0430\u0440\u043D\u043E."),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u044F\u0440\u043A\u0438\u0439 \u0440\u0430\u0441\u0441\u0435\u044F\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u0421\u0432\u0435\u0442 \u2014 \u043B\u0438\u0448\u044C \u0447\u0430\u0441\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0439: \u043F\u0430\u043F\u043E\u0440\u043E\u0442\u043D\u0438\u043A\u0443 \u0442\u0430\u043A\u0436\u0435 \u0432\u0430\u0436\u043D\u044B \u0432\u043B\u0430\u0436\u043D\u043E\u0441\u0442\u044C \u0432\u043E\u0437\u0434\u0443\u0445\u0430 \u0438 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u043F\u0435\u0440\u0435\u0441\u0443\u0448\u0438\u0432\u0430\u043D\u0438\u044F."),phalaenopsis:fe("\u0424\u0430\u043B\u0435\u043D\u043E\u043F\u0441\u0438\u0441 \xB7 \u0433\u0438\u0431\u0440\u0438\u0434","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","low","phalaenopsis",de(8,35,18,1.8,"\u0412\u044B\u0441\u043E\u0442\u0430 \u043B\u0438\u0441\u0442\u0432\u044B \u043E\u0442 \u0441\u0443\u0431\u0441\u0442\u0440\u0430\u0442\u0430, \u0431\u0435\u0437 \u0446\u0432\u0435\u0442\u043E\u043D\u043E\u0441\u0430. \u0426\u0432\u0435\u0442\u0435\u043D\u0438\u0435 \u0438 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u043A\u043E\u0440\u043D\u0435\u0439 \u043D\u0435 \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u0443\u044E\u0442\u0441\u044F."),pe("basal","banana",[3,10]),me("distichous",[5,40],-25,.8,.36,35,"\u041F\u043B\u043E\u0442\u043D\u044B\u0435 \u0448\u0438\u0440\u043E\u043A\u0438\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0432 \u0434\u0432\u0443\u0445 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u044B\u0445 \u0440\u044F\u0434\u0430\u0445 \u0443 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E \u0441\u0442\u0435\u0431\u043B\u044F.",{cup:.05}),"\u041F\u043E\u0434\u043E\u0439\u0434\u0451\u0442 \u043C\u044F\u0433\u043A\u0438\u0439 \u0441\u0432\u0435\u0442 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u0438\u043B\u0438 \u043F\u0440\u0438\u0442\u0435\u043D\u0451\u043D\u043D\u043E\u0433\u043E \u044E\u0436\u043D\u043E\u0433\u043E \u0438 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0433\u043E. \u0417\u0434\u0435\u0441\u044C \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043B\u0438\u0441\u0442\u044C\u044F \u0431\u0435\u0437 \u0446\u0432\u0435\u0442\u043E\u043D\u043E\u0441\u0430; \u0441\u0432\u0435\u0442 \u043A\u043E\u0440\u043D\u0435\u0439 \u0438 \u0443\u0441\u043B\u043E\u0432\u0438\u044F \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u044F \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F."),aloe:fe("\u0410\u043B\u043E\u044D \u0432\u0435\u0440\u0430","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","high","aloe-vera",de(12,80,35,1.2),pe("rosette","sword",[6,22],"glaucous"),me("leafRosette",[25,80],-12,.95,.18,65,"\u0420\u043E\u0437\u0435\u0442\u043A\u0430 \u043C\u044F\u0441\u0438\u0441\u0442\u044B\u0445 \u0437\u0430\u043E\u0441\u0442\u0440\u0451\u043D\u043D\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432: \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u044B, \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0435 \u043F\u043E\u0434\u043D\u044F\u0442\u044B.",{cup:.15}),"\u0421\u0432\u0435\u0442\u043E\u043B\u044E\u0431\u0438\u0432\u044B\u0439 \u0441\u0443\u043A\u043A\u0443\u043B\u0435\u043D\u0442: \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0438\u043B\u0438 \u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E\u0435 \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435. \u041C\u043E\u0434\u0435\u043B\u044C \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043F\u0430\u0434\u0430\u044E\u0449\u0438\u0439 \u0441\u0432\u0435\u0442, \u0431\u0435\u0437 \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u0437\u0430\u043F\u0430\u0441\u0430 \u0432\u043E\u0434\u044B \u0438 \u0441\u0443\u043A\u043A\u0443\u043B\u0435\u043D\u0442\u043D\u043E\u0433\u043E \u043E\u0431\u043C\u0435\u043D\u0430 \u0432\u0435\u0449\u0435\u0441\u0442\u0432."),echeveria:fe("\u042D\u0445\u0435\u0432\u0435\u0440\u0438\u044F \u0438\u0437\u044F\u0449\u043D\u0430\u044F","\u0441\u0440\u0435\u0434\u043D\u0435\u0435","high","echeveria-elegans",de(5,25,12,1.5,"\u0412\u044B\u0441\u043E\u0442\u0430 \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0431\u0435\u0437 \u0446\u0432\u0435\u0442\u043E\u043D\u043E\u0441\u0430; \u0440\u0430\u0437\u043C\u0435\u0440\u044B \u043E\u0442\u043D\u043E\u0441\u044F\u0442\u0441\u044F \u043A \u0433\u043E\u0440\u0448\u0435\u0447\u043D\u043E\u043C\u0443 \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440\u0443."),pe("rosette","spoon",[12,40],"glaucous"),me("leafRosette",[15,70],-5,.75,.38,10,"\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F \u0441\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u043E\u0437\u0435\u0442\u043A\u0430 \u043B\u043E\u0436\u043A\u043E\u0432\u0438\u0434\u043D\u044B\u0445 \u0441\u0438\u0437\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432.",{cup:.15}),"\u041F\u0440\u0435\u0434\u043F\u043E\u0447\u0438\u0442\u0430\u0435\u0442 \u0441\u043E\u043B\u043D\u0435\u0447\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E, \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442 \u0447\u0430\u0441\u0442\u0438\u0447\u043D\u043E\u0435 \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435. \u0414\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u043D\u0430 \u0441\u0432\u0435\u0442\u043E\u043B\u044E\u0431\u0438\u0432\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430; \u043A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u043E\u0441\u0442\u044C \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0438 \u0446\u0432\u0435\u0442\u0435\u043D\u0438\u0435 \u043F\u043E \u043E\u0434\u043D\u043E\u0439 \u0434\u043E\u0437\u0435 \u0441\u0432\u0435\u0442\u0430 \u043D\u0435 \u043F\u0440\u0435\u0434\u0441\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442\u0441\u044F.")};var kt={monstera:{min:30,max:240,initial:100,width:.85,depth:.8,crown:.75,form:"split"},elastica:{min:30,max:250,initial:120,width:.55,depth:.8,crown:.75,form:"broad"},lyrata:{min:40,max:250,initial:120,width:.55,depth:.8,crown:.7,form:"broad"},strelitzia:{min:50,max:250,initial:140,width:.65,depth:.75,crown:.65,form:"lance"},dracaena:{min:40,max:250,initial:120,width:.45,depth:.9,crown:.5,form:"ribbon"},peace:{min:20,max:100,initial:50,width:1,depth:.85,crown:.85,form:"lance"},aglaonema:{min:20,max:100,initial:50,width:1.05,depth:.85,crown:.85,form:"broad"},zz:{min:20,max:150,initial:70,width:.7,depth:.85,crown:.85,form:"pinnate"},spider:{min:15,max:60,initial:35,width:1.4,depth:1,crown:.85,form:"grass"},jade:{min:15,max:120,initial:50,width:.9,depth:.85,crown:.75,form:"round"},pothos:{min:25,max:200,initial:80,width:.65,depth:.8,crown:.9,form:"heart-vine",note:"\u041B\u0438\u0430\u043D\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435: \u043F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u0437\u0430\u0434\u0430\u0451\u0442 \u0432\u044B\u0441\u043E\u0442\u0443, \u043D\u0435 \u0434\u043B\u0438\u043D\u0443 \u0441\u0432\u0438\u0441\u0430\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u0431\u0435\u0433\u0430."},philodendron:{min:25,max:180,initial:70,width:.65,depth:.8,crown:.9,form:"heart-vine",note:"\u041B\u0438\u0430\u043D\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435: \u043F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u0437\u0430\u0434\u0430\u0451\u0442 \u0432\u044B\u0441\u043E\u0442\u0443, \u043D\u0435 \u0434\u043B\u0438\u043D\u0443 \u0441\u0432\u0438\u0441\u0430\u044E\u0449\u0435\u0433\u043E \u043F\u043E\u0431\u0435\u0433\u0430."},syngonium:{min:20,max:130,initial:45,width:.9,depth:.85,crown:.9,form:"arrow"},snake:{min:20,max:120,initial:60,width:.55,depth:.75,crown:.98,form:"sword"},palm:{min:30,max:180,initial:90,width:.95,depth:.8,crown:.75,form:"palm"},calathea:{min:15,max:100,initial:50,width:1.1,depth:.85,crown:.8,form:"striped-round"},alocasia:{min:15,max:60,initial:35,width:1,depth:.85,crown:.85,form:"shield"},anthurium:{min:20,max:70,initial:40,width:1,depth:.85,crown:.85,form:"flower-heart"},benjamina:{min:30,max:250,initial:110,width:.75,depth:.8,crown:.75,form:"weeping"},peperomia:{min:10,max:60,initial:25,width:1.15,depth:.85,crown:.85,form:"spoon"}};Object.assign(kt,Object.fromEntries(Object.entries(dt).map(([s,e])=>[s,(t=>t.shape)(e)])));var Rr=[1,.995,.985,.965,.941,.908,.869,.826,.774,.711,.642,.566,.484,.397,.306,.211,.126,.055,0];function Pr(s){let e=Math.max(0,Math.min(18,s*180/Math.PI/5)),t=Math.min(17,Math.floor(e));return Rr[t]+(Rr[t+1]-Rr[t])*(e-t)}var ca=0,la=Math.PI/2/1800;for(let s=0;s<1800;s++){let e=(s+.5)*la;ca+=Pr(e)*Math.sin(e)*la}var ha=1/(2*Math.PI*ca),qo=2*(55+5*(.566-.5)/(.566-.484));function ua(s,e,t,n=1){let i=[];for(let r of s){let a=[];if(r.points)a.push(...r.points);else if(r.disc){let o=4*n,l=24*n;for(let c=0;c<o;c++)for(let h=0;h<l;h++){let d=Math.sqrt((c+.5)/o),m=2*Math.PI*(h+.5)/l;a.push([r.w/2*d*Math.cos(m),r.d/2*d*Math.sin(m)])}}else{let o=Math.max(4,Math.ceil(r.w/.01))*n,l=Math.max(3,Math.ceil(r.d/.01))*n;for(let c=0;c<o;c++)for(let h=0;h<l;h++)a.push([r.w*((c+.5)/o-.5),r.d*((h+.5)/l-.5)])}for(let[o,l,c]of a)i.push({x:r.x+o*Math.cos(t),y:r.y+l,z:e+o*Math.sin(t),weight:(r.weight??1/s.length)*(c??1/a.length)})}return i}function Ir(s,e,t,n,i,r){if(r===0)return 0;let a=Math.log(.5)/Math.log(Math.cos(n*Math.PI/360)),o=r*(a+1)/(2*Math.PI),l=Math.sin(i),c=Math.cos(i),h=0;for(let d of t){let m=s-d.x,u=e-d.y,p=m*m+u*u+d.z*d.z,f=Math.sqrt(p),g=(l*m+c*d.z)/f;if(typeof n=="object"&&d.z>0){let v=Math.acos(Math.max(-1,Math.min(1,g))),_=Math.atan2(u,c*m-l*d.z),x=r*n.normalizedIntensity(v,_);h+=x*d.weight*d.z/(p*f)}else if(g>0&&d.z>0){let v=n==="lm301b"?r*ha*Pr(Math.acos(Math.min(1,g))):o*Math.pow(Math.min(1,g),a);h+=v*d.weight*d.z/(p*f)}}return h}function Yo(s,e,t,n,i,r=1){let a=ua(s,e,t,r),o=12*r,l=48*r,c=0,h=[];for(let d=0;d<o;d++)for(let m=0;m<l;m++){let u=Math.sqrt((d+.5)/o),p=2*Math.PI*(m+.5+d%2*.5)/l,f=Ir(.28*u*Math.cos(p),.22*u*Math.sin(p),a,n,t,i);c+=f,h.push({i:d,j:m,value:f})}return{mean:c/(o*l),center:Ir(0,0,a,n,t,i),samples:h,nr:o,na:l}}var ze={sampleEmitters:ua,fieldAt:Ir,summarize:Yo,relative:Pr,curveNorm:ha,nativeAngle:qo};var ne=(s,e)=>s.reduce((t,n,i)=>t+n*e[i],0),V=(s,e)=>s.map((t,n)=>t+e[n]),j=(s,e)=>s.map((t,n)=>t-e[n]),W=(s,e)=>s.map(t=>t*e),Ve=s=>W(s,1/Math.hypot(...s)),da=s=>s*Math.PI/180;function Lr(s,e=0){let t=da(e%360);if(!t)return s;let n=Math.cos(t),i=Math.sin(t);return[s[0]*n-s[1]*i,s[0]*i+s[1]*n,s[2]]}var pa=(s,e)=>Lr(j(e,s.center),-(s.turn??0));function ma(s){let e=kt[s.plant],t=(s.plantSize??e.initial)/100,n=t*e.width/2,i=n*e.depth,r=t*e.crown/2;return{height:t,rx:n,ry:i,rz:r,center:[0,0,t-r],spec:e,turn:s.plantTurn??0}}function Kn(s,e,t=0){if(s==="linnea30")return oa.normalizedIntensity(Math.acos(Math.max(-1,Math.min(1,e))),t);if(typeof s=="object")return s.normalizedIntensity(Math.acos(Math.max(-1,Math.min(1,e))),t);if(e<=0)return 0;if(s==="lm301b")return ze.curveNorm*ze.relative(Math.acos(Math.min(1,e)));let n=Math.log(.5)/Math.log(Math.cos(da(s/2)));return(n+1)/(2*Math.PI)*Math.pow(e,n)}var Ur=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]];function pn(s,e={}){let[t,n,i]=s,r=j(n,t),a=j(i,t);return{a:t,e1:r,e2:a,n:Ve(Ur(r,a)),min:t.map((o,l)=>Math.min(t[l],n[l],i[l])),max:t.map((o,l)=>Math.max(t[l],n[l],i[l])),...e}}function Ae(s){let e=s.map(n=>pn(n.points,{leaf:n.leaf,patch:n.patch}));function t(n){let i=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(let l of n)for(let c=0;c<3;c++)i[c]=Math.min(i[c],l.min[c]),r[c]=Math.max(r[c],l.max[c]);if(n.length<=8)return{min:i,max:r,items:n};let a=[0,1,2].sort((l,c)=>r[c]-i[c]-(r[l]-i[l]))[0];n.sort((l,c)=>l.min[a]+l.max[a]-c.min[a]-c.max[a]);let o=Math.floor(n.length/2);return{min:i,max:r,left:t(n.slice(0,o)),right:t(n.slice(o))}}return e.length?t(e):null}function Dr(s,e,t,n){let i=0,r=n;for(let a=0;a<3;a++)if(Math.abs(t[a])<1e-14){if(e[a]<s.min[a]-1e-10||e[a]>s.max[a]+1e-10)return 1/0}else{let o=(s.min[a]-e[a]-1e-10)/t[a],l=(s.max[a]-e[a]+1e-10)/t[a];if(i=Math.max(i,Math.min(o,l)),r=Math.min(r,Math.max(o,l)),r<i)return 1/0}return i}function ke(s,e,t,n=1/0){let i=n,r=null;function a(o){if(!(!o||Dr(o,e,t,i)===1/0))if(o.items)for(let l of o.items){let c=Ur(t,l.e2),h=ne(l.e1,c);if(Math.abs(h)<1e-14)continue;let d=j(e,l.a),m=ne(d,c)/h;if(m<0||m>1)continue;let u=Ur(d,l.e1),p=ne(t,u)/h;if(p<0||m+p>1)continue;let f=ne(l.e2,u)/h;f>1e-7&&f<i&&(i=f,r=l)}else{let l=Dr(o.left,e,t,i),c=Dr(o.right,e,t,i);l<c?(a(o.left),a(o.right)):(a(o.right),a(o.left))}}return a(s),r?{distance:i,leaf:r.leaf,patch:r.patch,side:ne(t,r.n)<0?0:1}:null}var fa=new WeakMap;function Zo(s,e,t){let n=`${e}:${t}`,i=fa.get(s);if(i||(i=new Map,fa.set(s,i)),i.has(n))return i.get(n);let r=[];for(let o of s.meshes)if(!(o.color[3]<1||o.cutoff&&(!e||o.podBeam!==t)))for(let l=0;l<o.t.length;l+=3){let c=o.t.slice(l,l+3).map(h=>o.v.slice(h*3,h*3+3).map(d=>d/1e4));r.push({points:c,patch:r.length})}let a=Ae(r);return i.set(n,a),a}function ga(s,e,t,n=!0,i=1,r=30){let a=Zo(s,n,r);return{initialTransmission:i,hit(o,l,c=1/0){let h=ke(a,j(o,[0,t,e]),l,c);return h?{distance:h.distance,kind:"housing",material:"absorb",reflectance:0}:null}}}var Jo=.9,Nr=new WeakMap,Ko=/Petal_shell|Petal_shade|Four_panel_shade|Blue_corolla|Dome_cap|_-_Crown/;function $o(s){if(Nr.has(s))return Nr.get(s);let e=[],t=new Map,n=s.sources[0].center[2]/1e3;for(let a of s.meshes){let o=[],l=[];for(let c=0;c<a.t.length;c+=3){let h=a.t.slice(c,c+3),d=h.map(g=>a.v.slice(g*3,g*3+3).map(v=>v/1e4)),m=pn(d).n,u=d[0].map((g,v)=>d.reduce((_,x)=>_+x[v],0)/3),p=Math.hypot(u[0],u[1]),f=Ko.test(a.name)&&a.color[3]===1&&(p>1e-6&&(m[0]*u[0]+m[1]*u[1])/p<-.02||u[2]>n&&m[2]<-.9);(f?o:l).push(...h),a.color[3]===1&&e.push({points:d,n:m,inward:f})}t.set(a,{inner:o,outer:l})}let i=Ae(e.map((a,o)=>({points:a.points,patch:o}))),r={groups:t,triangles:e,bvh:i};return Nr.set(s,r),r}function va(s,e,t,n={}){let i=n.material??"mirror",r=i==="absorb"?0:n.reflectance??Jo,a=$o(s);return{hit(o,l,c=1/0){let h=ke(a.bvh,j(o,[0,t,e]),l,c);if(!h)return null;let d=a.triangles[h.patch],m=d.inward&&ne(l,d.n)<0;return{distance:h.distance,n:d.n,kind:m?"screen":"housing",material:i,reflectance:r}}}}var _a=[[25,2.625],[55,2.67],[80,2.71],[120,2.757],[160,2.8],[200,2.84],[320,3.015],[480,3.18]],Qo=[[25,.5],[55,1],[80,1.43],[120,2.13],[160,2.8],[200,3.43],[320,5.2],[480,7.5]];function Fr(s,e){let t=Math.max(0,s.findIndex((r,a)=>a<s.length-1&&e<=s[a+1][0])),[n,i]=[s[t],s[t+1]];return n[1]+(i[1]-n[1])*(e-n[0])/(i[0]-n[0])}function el(s){let e=25,t=200,n=s*.9;for(let o=0;o<50;o++){let l=(e+t)/2;72*l/1e3*Fr(_a,l)>n?t=l:e=l}let i=(e+t)/2,r=Fr(_a,i),a=Fr(Qo,i);return{currentMA:i,voltage:r,relativeFlux:a,totalLEDW:n,totalWallW:s}}var pt=Object.fromEntries([[12,72],[24,144],[36,216]].map(([s,e])=>{let t=e*2.67*.055/.9,n=el(t);return["podLinnea"+s,{name:`LINNEA \xB7 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u2248${s} \u0412\u0442 \xB7 3 \u043F\u043B\u0430\u0442\u044B \xD7 24 LED`,type:"panel",technology:"pod-linnea",mounts:["podLinneaRail"],size:[24,280,1.6],emitterSize:[43,283.6],ledCount:24,watts:t/3,ledWatts:n.totalLEDW/3,...n,ppfLevels:[.8,.9,1].map(i=>24*.42*n.relativeFlux*i),dimmable:!1,prototype:!0,url:"./design/pod1000/linnea30/README.md",evidence:`\u0422\u0440\u0438 \u043F\u043B\u0430\u0442\u044B \u043F\u043E 24 Cree J Series 2835 4000 K CRI \u226590. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C/PPF \u0443\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u041E\u0414\u041D\u041E\u0419 \u043F\u043B\u0430\u0442\u044B; \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0441\u043E\u0441\u0442\u043E\u0438\u0442 \u0438\u0437 \u0442\u0440\u0451\u0445. \u0420\u0430\u0431\u043E\u0447\u0430\u044F \u0442\u043E\u0447\u043A\u0430 \u2248${n.currentMA.toFixed(1)} \u043C\u0410, ${n.voltage.toFixed(3)} \u0412 \u043D\u0430 LED: \u0438\u043D\u0442\u0435\u0440\u043F\u043E\u043B\u044F\u0446\u0438\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u043E\u0432 Cree, \u043D\u0435 \u0437\u0430\u043C\u0435\u0440. \u041E\u0431\u0449\u0438\u0439 \u041A\u041F\u0414 \u043F\u0438\u0442\u0430\u043D\u0438\u044F \u043F\u0440\u0438\u043D\u044F\u0442 90%. PPF \u0434\u043E \u043B\u0438\u043D\u0437: \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u044B\u0435 0,42 \xD7 \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A \xD7 80/90/100%; \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u0441\u0446\u0435\u043D\u0430\u0440\u043D\u044B\u0439. \u041F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0430, \u043F\u043E\u0441\u0430\u0434\u043A\u0430 \u043A\u043B\u0438\u043F\u0441 \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u044B.`}]}));var mt=Object.fromEntries([[12,72],[24,144],[36,216]].map(([s,e])=>["podLED"+s,{name:`\u0421\u0442\u0440\u0443\u0447\u043E\u043A \xB7 ${s} \u0412\u0442 \xB7 ${e} LED \xB7 \u043F\u0440\u043E\u0435\u043A\u0442`,type:"panel",technology:"pod-led",mounts:["podRail"],size:[10,900,1.6],emitterSize:[2.8,900],ledCount:e,watts:e*2.67*.055/.9,ledWatts:e*2.67*.055,ppfLevels:[.85,.9,.95].map(t=>e*.42*t),dimmable:!1,prototype:!0,url:"./design/pod1000/README.md",evidence:`${e} Cree JB2835BWT-G-U40EAHGRO-N00A0001, 4000 K, CRI \u226590, 55 \u043C\u0410. \u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0438\u0437 \u0441\u0435\u0442\u0438 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 90% \u041A\u041F\u0414 \u043F\u0438\u0442\u0430\u043D\u0438\u044F. PPF \u0434\u043E \u043A\u0430\u0441\u0441\u0435\u0442\u044B: \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A LED \xD7 85 / 90 / 95% \u043D\u0430 \u0442\u0435\u043C\u043F\u0435\u0440\u0430\u0442\u0443\u0440\u043D\u044B\u0435 \u0438 \u0442\u0435\u0445\u043D\u043E\u043B\u043E\u0433\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u043E\u0442\u0435\u0440\u0438. \u041A\u0430\u0441\u0441\u0435\u0442\u0430 \u0438 \u043A\u043E\u0440\u043F\u0443\u0441 \u0442\u0440\u0430\u0441\u0441\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E. \u0421\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u0432\u044B\u0445\u043E\u0434 900 \u043C\u043C, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0448\u0438\u0440\u0438\u043D\u043E\u0439 2,8 \u043C\u043C \u2014 \u043A\u043E\u043D\u0441\u0435\u0440\u0432\u0430\u0442\u0438\u0432\u043D\u0430\u044F \u043D\u0435\u043F\u0440\u0435\u0440\u044B\u0432\u043D\u0430\u044F \u0430\u043F\u043F\u0440\u043E\u043A\u0441\u0438\u043C\u0430\u0446\u0438\u044F. \u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435, \u043F\u0438\u0442\u0430\u043D\u0438\u0435 \u0438 \u043E\u043F\u0442\u0438\u043A\u0430 \u2014 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0435; \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0439 \u043D\u0435\u0442.`}]));var ft=Object.fromEntries([["customE27_8",48,65,"8 \u0412\u0442 \xB7 \u0442\u0435\u043D\u0435\u0432\u044B\u043D\u043E\u0441\u043B\u0438\u0432\u044B\u0435"],["customE27_16",96,80,"16 \u0412\u0442 \xB7 \u0441\u0440\u0435\u0434\u043D\u044F\u044F \u043F\u043E\u0442\u0440\u0435\u0431\u043D\u043E\u0441\u0442\u044C"],["customE27_24",144,100,"24 \u0412\u0442 \xB7 \u0441\u0432\u0435\u0442\u043E\u043B\u044E\u0431\u0438\u0432\u044B\u0435"]].map(([s,e,t,n])=>[s,{name:`\u041A\u0430\u0441\u0442\u043E\u043C\u043D\u0430\u044F E27 \xB7 ${n} \xB7 \u043F\u0440\u043E\u0435\u043A\u0442`,type:"bulb",technology:"custom-e27",mounts:["bellE27"],size:[t,t,144],emitterDiameter:t-10,ledCount:e,watts:e*2.67*.055/.9,ppfLevels:[.85,.9,.95].map(i=>e*.42*i*i),angle:60,dimmable:!1,prototype:!0,url:"./design/bellflower/custom-e27.md",evidence:`${e} LED \xB7 4000 K \xB7 CRI \u226590. \u041A\u043E\u0440\u043F\u0443\u0441 \xD8${t} \xD7 144 \u043C\u043C; \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0435\u0441\u044F \u043E\u043A\u043D\u043E \xD8${t-10} \u043C\u043C. PPF \u2014 \u0440\u0430\u0441\u0447\u0451\u0442 \u043F\u043E \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u044B\u043C \u0434\u0430\u043D\u043D\u044B\u043C Cree \u0441 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u0438\u044F\u043C\u0438 \u043D\u0430 \u043D\u0430\u0433\u0440\u0435\u0432 \u0438 \u043E\u043A\u043D\u043E \u043B\u0430\u043C\u043F\u044B, \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435. \u0411\u0430\u0437\u0430: 90% \xD7 90%; \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D: 85% \xD7 85% \u2014 95% \xD7 95%. \u041F\u0440\u043E\u0435\u043A\u0442\u043D\u0430\u044F \u043E\u043F\u0442\u0438\u043A\u0430 \u043B\u0430\u043C\u043F\u044B: \u043F\u0443\u0447\u043E\u043A 60\xB0 \u043F\u043E \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0435 \u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C\u0430, \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435. \u0415\u0441\u043B\u0438 \u0443 \u043F\u043B\u0430\u0444\u043E\u043D\u0430 \u0435\u0441\u0442\u044C \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u0447\u0430\u0448\u0430, \u0435\u0451 \u043F\u043E\u0442\u0435\u0440\u0438 \u0438 \u043F\u0440\u0435\u043B\u043E\u043C\u043B\u0435\u043D\u0438\u0435 \u043F\u043E\u043A\u0430 \u043D\u0435 \u0443\u0447\u0442\u0435\u043D\u044B; \u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u043A\u0438 \u0442\u0440\u0430\u0441\u0441\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E. \u0414\u0440\u0430\u0439\u0432\u0435\u0440 \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438.`}]));var xa="MiniFermer \u0437\u0430\u043F\u0440\u0435\u0449\u0430\u0435\u0442 \u043D\u0430\u043A\u0440\u044B\u0432\u0430\u0442\u044C \u044D\u0442\u0438 \u043B\u0430\u043C\u043F\u044B \u043F\u043B\u0430\u0444\u043E\u043D\u043E\u043C \u0438\u043B\u0438 \u043E\u0442\u0440\u0430\u0436\u0430\u0442\u0435\u043B\u0435\u043C \u0438 \u0440\u0435\u043A\u043E\u043C\u0435\u043D\u0434\u0443\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u0430\u0442\u0440\u043E\u043D. \u042D\u043A\u0440\u0430\u043D \u0437\u0434\u0435\u0441\u044C \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0433\u0438\u043F\u043E\u0442\u0435\u0437\u0430: \u0434\u0430\u0436\u0435 \u043F\u0440\u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u043C \u0440\u0430\u0434\u0438\u0430\u0442\u043E\u0440\u0435 \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u043E\u0441\u0442\u044C \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430; \u043D\u0430\u0433\u0440\u0435\u0432 \u043D\u0435 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D.",Or={efficacy:[1.5,1.9,2.3],angles:[110,120,130]},Gt={mfE27_12:{name:"MiniFermer E27 \xB7 12 \u0412\u0442 \xB7 \u0424\u0443\u043B\u043B \u041A\u043E\u043C\u0444\u043E\u0440\u0442 4000 K + 660 \u043D\u043C",watts:[10,12.5,15],size:[100,100,100],mass:.45,dimensionsNote:"\u0412 \u0442\u0435\u043A\u0441\u0442\u0435 \xD895 \xD7 100 \u043C\u043C, \u043D\u0430 \u0444\u043E\u0442\u043E \xD8100 \xD7 100 \u043C\u043C; \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0438 \u043F\u0440\u0438\u043D\u044F\u0442 \u0431\u043E\u043B\u044C\u0448\u0438\u0439 \u0434\u0438\u0430\u043C\u0435\u0442\u0440 100 \u043C\u043C.",powerNote:"\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u2014 12 \u0412\u0442, \u0432 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430\u0445 \u043D\u043E\u043C\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0435 15 \u0412\u0442 \u0438 \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 10\u201315 \u0412\u0442. \u0411\u0430\u0437\u0430 12,5 \u0412\u0442 \u2014 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0430 \u044D\u0442\u043E\u0433\u043E \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043D\u0435 \u0437\u0430\u043C\u0435\u0440.",ledNote:"\u0412 \u0442\u0435\u043A\u0441\u0442\u0435 Samsung SMD; \u043F\u043E\u043B\u043D\u044B\u0439 \u0430\u0440\u0442\u0438\u043A\u0443\u043B, \u0447\u0438\u0441\u043B\u043E LED \u0438 \u0442\u043E\u043A \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B.",vendorPPFD:[230,125,100,89],url:"https://minifermer.ru/product_2786.html",measurementURL:"https://minifermer.ru/data/11/e27-12w-4k.jpg"},mfE27_25:{name:"MiniFermer E27 \xB7 25 \u0412\u0442 \xB7 \u0424\u0443\u043B\u043B \u041A\u043E\u043C\u0444\u043E\u0440\u0442 4000 K + 660 \u043D\u043C",watts:[20,22.5,25],size:[130,130,130],mass:.5,dimensionsNote:"\u0412 \u0442\u0435\u043A\u0441\u0442\u0435 \xD8124 \xD7 130 \u043C\u043C, \u043D\u0430 \u0441\u0445\u0435\u043C\u0435 \u0424\u0443\u043B\u043B \u041A\u043E\u043C\u0444\u043E\u0440\u0442 \xD8130 \u043C\u043C; \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0438 \u043F\u0440\u0438\u043D\u044F\u0442 \u0431\u043E\u043B\u044C\u0448\u0438\u0439 \u0434\u0438\u0430\u043C\u0435\u0442\u0440 130 \u043C\u043C.",powerNote:"\u041F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 20\u201325 \u0412\u0442 \u043F\u043E \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435. \u0411\u0430\u0437\u0430 22,5 \u0412\u0442 \u2014 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0430 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043D\u0435 \u0437\u0430\u043C\u0435\u0440.",ledNote:"\u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u0424\u0443\u043B\u043B \u041A\u043E\u043C\u0444\u043E\u0440\u0442: 105 Samsung LM281B+ Pro \u0438 15 Epileds 660 \u043D\u043C. \u0411\u0438\u043D, \u0442\u043E\u043A \u0438 \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u043F\u0430\u0440\u0442\u0438\u0438 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u044B.",vendorPPFD:[485,287,216,180],url:"https://minifermer.ru/product_2549.html",measurementURL:"https://minifermer.ru/data/11/e27-specs-25w-fullcomfort.jpg"}};var Ht={v22d:{name:"Bridgelux V22D \xB7 35,6 \u0412\u0442",part:"BXRE-40E65F0-D-93",type:"panel",technology:"cob",size:[28,28,null],watts:35.6,current:1050,ppfLevels:[90,95,100],angle:120,dimmable:!0,url:"https://www.bridgelux.com/sites/default/files/DS1310.pdf",evidence:"PPF 90 / 95 / 100 \u043C\u043A\u043C\u043E\u043B\u044C/\u0441 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0451\u043D \u043A\u0430\u043A \u043E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E \u0431\u0435\u043B\u043E\u043C\u0443 \u0441\u0432\u0435\u0442\u0443, \u043D\u0435 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A. \u041F\u0443\u0447\u043E\u043A 120\xB0 \u2014 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0435\u043D\u0438\u0435 \u043F\u043E \u0442\u0438\u043F\u043E\u0432\u043E\u043C\u0443 \u0443\u0433\u043B\u0443 \u0438\u0437 DS1310. \u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 28 \xD7 28 \u043C\u043C \u0438\u0437 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0433\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u0430 \u0443\u0441\u043B\u043E\u0432\u043D\u043E \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0446\u0435\u043B\u0438\u043A\u043E\u043C; \u0442\u043E\u043B\u0449\u0438\u043D\u0430 \u0438 \u0440\u0430\u0437\u043C\u0435\u0440 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u043E\u0431\u043B\u0430\u0441\u0442\u0438 \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u044B.",powerNote:"35,6 \u0412\u0442 \u043D\u0430 \u043C\u0430\u0442\u0440\u0438\u0446\u0435 \u043F\u0440\u0438 1050 \u043C\u0410 \u0438 \u0442\u0438\u043F. 33,9 \u0412: DS1310, \u0442\u0430\u0431\u043B\u0438\u0446\u0430 4, 4000 K. \u042D\u0442\u043E \u0434\u0440\u0443\u0433\u0430\u044F \u0440\u0430\u0431\u043E\u0447\u0430\u044F \u0442\u043E\u0447\u043A\u0430, \u0447\u0435\u043C \u0442\u0430\u0431\u043B\u0438\u0446\u0430 \u043F\u0440\u0438 85 \xB0C."},x2828:{name:"X-2828 \xB7 30 \u0412\u0442",part:"ESV X-2828 W68 \xB7 ES-56773",type:"panel",technology:"cob",size:[28,28,2],watts:30,current:900,ppfLevels:[40,40,40],angle:120,dimmable:!0,url:"https://elementsv.ru/product/svetodiodnaya-cob-matrica-x-2828-w68-30-33v-30w-900ma-epistar-day-white/",evidence:"PPF 40 \u043C\u043A\u043C\u043E\u043B\u044C/\u0441 \u2014 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0451\u043D\u043D\u0430\u044F \u043E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E \u043B\u044E\u043C\u0435\u043D\u0430\u043C, \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u0435. \u041E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0438\u0435 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 \u043D\u0435 \u043E\u0437\u043D\u0430\u0447\u0430\u0435\u0442 \u0442\u043E\u0447\u043D\u043E\u0441\u0442\u0438. 120\xB0 \u0438 28 \xD7 28 \xD7 2 \u043C\u043C \u2014 \u0434\u0430\u043D\u043D\u044B\u0435 ESV; \u0438\u0437\u043B\u0443\u0447\u0430\u044E\u0449\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u043D\u043E \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430 \u0432\u0441\u0435\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C\u044E \u043C\u0430\u0442\u0440\u0438\u0446\u044B.",powerNote:"\u041F\u0440\u0438\u043D\u044F\u0442\u043E 30 \u0412\u0442 \u043D\u0430 \u043C\u0430\u0442\u0440\u0438\u0446\u0435 \u043F\u043E \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u043C\u0443 \u0440\u0430\u0441\u0447\u0451\u0442\u0443; 900 \u043C\u0410 \xD7 30\u201333 \u0412 \u0434\u0430\u0451\u0442 27\u201329,7 \u0412\u0442."}},Br=(s,e)=>({kind:"board",watts:s,powerNote:e}),gt=(s,e,t)=>({kind:"fixture",watts:s,powerNote:e,powerLevels:t}),zr={kind:"board",powerNote:"\u041C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u043F\u043B\u0430\u0442\u044B = \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0439 \u0442\u043E\u043A \xD7 \u0442\u0438\u043F\u0438\u0447\u043D\u043E\u0435 \u043D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u0438\u0437 \u0442\u0430\u0431\u043B\u0438\u0446\u044B LED-Tech. \u041F\u043E\u0442\u0435\u0440\u0438 \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u043F\u0438\u0442\u0430\u043D\u0438\u044F \u0443\u0447\u0438\u0442\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E."},qc={...Object.fromEntries(Object.entries(pt).map(([s,e])=>[s,{...gt(e.watts,"\u041E\u0434\u043D\u0430 \u0438\u0437 \u0442\u0440\u0451\u0445 \u043F\u043B\u0430\u0442; \u0442\u043E\u043A \u0438\u043D\u0442\u0435\u0440\u043F\u043E\u043B\u0438\u0440\u043E\u0432\u0430\u043D \u043F\u043E \u0433\u0440\u0430\u0444\u0438\u043A\u0430\u043C Cree \u0434\u043B\u044F \u0440\u0430\u0432\u043D\u043E\u0433\u043E \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u044F. \u041E\u0431\u0449\u0438\u0439 \u041A\u041F\u0414 90% \u2014 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u0438\u0435."),prototype:!0}])),...Object.fromEntries(Object.entries(mt).map(([s,e])=>[s,{...gt(e.watts,`${e.ledCount} \xD7 2,67 \u0412 \xD7 55 \u043C\u0410 / 90% \u041A\u041F\u0414 \u043F\u0438\u0442\u0430\u043D\u0438\u044F. \u041F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 \u0438\u0437 \u0441\u0435\u0442\u0438; \u0434\u0440\u0430\u0439\u0432\u0435\u0440 \u0435\u0449\u0451 \u043D\u0435 \u043F\u043E\u0434\u043E\u0431\u0440\u0430\u043D.`),prototype:!0}])),...Object.fromEntries(Object.entries(ft).map(([s,e])=>[s,{...gt(e.watts,`${e.ledCount} \xD7 2,67 \u0412 \xD7 55 \u043C\u0410 / 90% \u041A\u041F\u0414 \u0434\u0440\u0430\u0439\u0432\u0435\u0440\u0430. \u0420\u0430\u0441\u0447\u0451\u0442\u043D\u043E\u0435 \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 \u0438\u0437 \u0441\u0435\u0442\u0438; \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435 \u0443\u0436\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E, \u043D\u0435 \u0437\u0430\u043C\u0435\u0440.`),prototype:!0}])),square50:zr,compact21:zr,linear98:zr,mf193:Br(57.2,"44 \u0412 \xD7 1,3 \u0410 = 57,2 \u0412\u0442 \u043D\u0430 \u043F\u043B\u0430\u0442\u0435. \u0412 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u0442\u0430\u043A\u0436\u0435 60\u201362 \u0412\u0442; \u0440\u0430\u0441\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0435 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u043E."),mf194:Br(57.2,"44 \u0412 \xD7 1,3 \u0410 = 57,2 \u0412\u0442 \u043D\u0430 \u043F\u043B\u0430\u0442\u0435. \u0412 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u0442\u0430\u043A\u0436\u0435 60\u201362 \u0412\u0442; \u0440\u0430\u0441\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u043D\u0435 \u0443\u0441\u0442\u0440\u0430\u043D\u0435\u043D\u043E."),mf36:Br(11.52,"19,2 \u0412 \xD7 0,6 \u0410 = 11,52 \u0412\u0442 \u043D\u0430 \u043F\u043B\u0430\u0442\u0435; \u0432 \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u0439 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 11\u201312 \u0412\u0442."),eraGreen18:gt(18,"\u041D\u043E\u043C\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0435 18 \u0412\u0442 \u0433\u043E\u0442\u043E\u0432\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0430, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435."),eraE27_18:gt(18,"\u041D\u043E\u043C\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0435 18 \u0412\u0442 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u043B\u0430\u043C\u043F\u044B, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435."),eraE27_25:gt(25,"\u041D\u043E\u043C\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0435 25 \u0412\u0442 \u0433\u043E\u0442\u043E\u0432\u043E\u0439 \u043B\u0430\u043C\u043F\u044B, \u0432\u043A\u043B\u044E\u0447\u0430\u044F \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435."),mfE27_12:gt(12.5,"\u041F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 10\u201315 \u0412\u0442 \u043F\u0440\u0438 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0438 \xAB12 \u0412\u0442\xBB; \u0431\u0430\u0437\u0430 12,5 \u0412\u0442 \u2014 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0430 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043D\u0435 \u0437\u0430\u043C\u0435\u0440.",[10,12.5,15]),mfE27_25:gt(22.5,"\u041F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u0435 20\u201325 \u0412\u0442; \u0431\u0430\u0437\u0430 22,5 \u0412\u0442 \u2014 \u0441\u0435\u0440\u0435\u0434\u0438\u043D\u0430 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430, \u043D\u0435 \u0437\u0430\u043C\u0435\u0440.",[20,22.5,25]),...Object.fromEntries(Object.entries(Ht).map(([s,e])=>[s,{kind:"cob",watts:e.watts,powerNote:e.powerNote}]))};var ya={bell01:{name:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \u2116 1 \xB7 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u0432\u0441\u0442\u0430\u0432\u043A\u0430",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB",note:"\u041B\u0435\u043F\u0435\u0441\u0442\u043A\u043E\u0432\u044B\u0435 \u0432\u044B\u0440\u0435\u0437\u044B \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0443\u044E \u0432\u0441\u0442\u0430\u0432\u043A\u0443. \u0412\u044B\u0441\u043E\u0442\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 138 \u043C\u043C.",mounts:["bellCob"]},bell02:{name:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \u2116 2 \xB7 35\xB0",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB",note:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0433\u0440\u0430\u043D\u0438, \u043E\u043A\u0440\u0443\u0433\u043B\u043E\u0435 \u043F\u043B\u0435\u0447\u043E \u0438 \u043D\u0438\u0437\u043A\u0430\u044F \u043A\u0440\u044B\u0448\u043A\u0430. \u0412\u044B\u0441\u043E\u0442\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 119 \u043C\u043C.",mounts:["bellCob"]},bell03:{name:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \u2116 3 \xB7 25\xB0",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB",note:"\u0412\u044B\u0442\u044F\u043D\u0443\u0442\u044B\u0439 \u0447\u0435\u0442\u044B\u0440\u0451\u0445\u0433\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u043B\u0430\u0444\u043E\u043D, \u043A\u0443\u043F\u043E\u043B \u0438 \u0443\u0448\u043A\u043E. \u0412\u044B\u0441\u043E\u0442\u0430 \u0441 \u0443\u0448\u043A\u043E\u043C 165 \u043C\u043C.",mounts:["bellCob"]},bell01v6:{name:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \u2116 1 \xB7 \u0430\u0434\u0430\u043F\u0442\u0435\u0440 v6",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB",note:"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u0447\u0430\u0448\u0430, \u0431\u0430\u0439\u043E\u043D\u0435\u0442 \u0438 \u0430\u0434\u0430\u043F\u0442\u0435\u0440 v6. \u0421\u0432\u0435\u0442\u044F\u0449\u0435\u0435\u0441\u044F \u043E\u043A\u043D\u043E \u043B\u0430\u043C\u043F\u044B \u043D\u0430 70 \u043C\u043C \u0432\u044B\u0448\u0435 \u043D\u0438\u0436\u043D\u0435\u0433\u043E \u043A\u0440\u0430\u044F \u0447\u0430\u0448\u0438. \u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u043F\u043B\u0430\u0444\u043E\u043D: \u043F\u043E\u043B\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u044F 25\xB0 (12,5\xB0 \u043A \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u0438), \u0448\u0438\u0440\u0438\u043D\u0430 201 \u043C\u043C. \u041F\u0430\u0442\u0440\u043E\u043D \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432\u043D\u0443\u0442\u0440\u0438 \u0443\u043C\u0435\u043D\u044C\u0448\u0435\u043D\u043D\u043E\u0433\u043E \u0430\u0434\u0430\u043F\u0442\u0435\u0440\u0430. \u0412\u044B\u0441\u043E\u0442\u0430 \u0441\u0431\u043E\u0440\u043A\u0438 \u0431\u0435\u0437 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043A\u0430\u0431\u0435\u043B\u044F 315 \u043C\u043C. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439\u0442\u0435 E27 8 / 16 / 24 \u0412\u0442 \u043F\u0440\u0438 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E\u043C \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u044F.",mounts:["bellE27"],installMax:210},bell03v6:{customE27Controls:!0,name:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \u2116 3 \xB7 \u0430\u0434\u0430\u043F\u0442\u0435\u0440 v6 \xB7 E27",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB \xB7 \u0447\u0435\u0442\u044B\u0440\u0451\u0445\u0433\u0440\u0430\u043D\u043D\u044B\u0439",note:"\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u044B\u0439 \u0447\u0435\u0442\u044B\u0440\u0451\u0445\u0433\u0440\u0430\u043D\u043D\u044B\u0439 \u043F\u043B\u0430\u0444\u043E\u043D, \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0435 25\xB0 \u043F\u043E \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u043F\u043E\u043B\u043E\u0436\u043D\u044B\u043C \u0440\u0451\u0431\u0440\u0430\u043C, \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0432 \u043A\u0440\u0443\u0433\u043B\u043E\u0435 \u043F\u043B\u0435\u0447\u043E \u0430\u0434\u0430\u043F\u0442\u0435\u0440\u0430. \u0428\u0438\u0440\u0438\u043D\u0430 \u043E\u043A\u043E\u043B\u043E 202 \u043C\u043C, \u0432\u044B\u0441\u043E\u0442\u0430 \u0441\u0431\u043E\u0440\u043A\u0438 \u0431\u0435\u0437 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043A\u0430\u0431\u0435\u043B\u044F 315 \u043C\u043C. \u041F\u0430\u0442\u0440\u043E\u043D \u0432\u043D\u0443\u0442\u0440\u0438 \u0430\u0434\u0430\u043F\u0442\u0435\u0440\u0430; \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0435\u0441\u044F \u043E\u043A\u043D\u043E E27 \u043D\u0430 70 \u043C\u043C \u0432\u044B\u0448\u0435 \u043D\u0438\u0436\u043D\u0438\u0445 \u043A\u043E\u043D\u0447\u0438\u043A\u043E\u0432 \u043F\u043B\u0430\u0444\u043E\u043D\u0430. \u041D\u0438\u0436\u043D\u0438\u0439 \u043A\u0440\u0430\u0439 \u043E\u0442\u043A\u0440\u044B\u0442, \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0439 \u0447\u0430\u0448\u0438 \u043D\u0435\u0442. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u0439\u0442\u0435 8 / 16 / 24 \u0412\u0442 \u043F\u0440\u0438 \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u043E\u043C \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u044F.",mounts:["bellE27"],installMax:210},bellRoundE27:{name:"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \xB7 \u043E\u043A\u0440\u0443\u0433\u043B\u044B\u0439 \xB7 E27 \u0432 \u0448\u0435\u0439\u043A\u0435",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB \xB7 \u043E\u043A\u0440\u0443\u0433\u043B\u044B\u0439",note:"\u041F\u043B\u0430\u0432\u043D\u044B\u0439 \u043E\u043A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u043B\u0430\u0444\u043E\u043D \u0441 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C \u043D\u0438\u0436\u043D\u0438\u043C \u043A\u0440\u0430\u0435\u043C \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0439 \u0448\u0435\u0439\u043A\u043E\u0439 \u043F\u043E\u0434 E27. \u041E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0430\u0434\u0430\u043F\u0442\u0435\u0440\u0430 \u043D\u0435\u0442. \u041F\u0430\u0442\u0440\u043E\u043D \u0440\u0430\u0437\u043C\u0435\u0449\u0451\u043D \u0432 \u0448\u0435\u0439\u043A\u0435; \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0435\u0441\u044F \u043E\u043A\u043D\u043E \u043D\u0430 70 \u043C\u043C \u0432\u044B\u0448\u0435 \u043A\u0440\u0430\u044F. \u041F\u043E\u0441\u0430\u0434\u043A\u0430, \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u0432\u0435\u043D\u0442\u0438\u043B\u044F\u0446\u0438\u044F \u2014 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0435. \u0412\u0441\u0435 \u0442\u0440\u0438 E27, \u043F\u0443\u0447\u043A\u0438 30 / 40 / 60\xB0 \u0438 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u0441\u0442\u0435\u043D\u043E\u043A \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F.",mounts:["bellE27"],customE27Controls:!0,installMax:210},bluebellv6:{name:"\u0421\u0438\u043D\u0438\u0439 \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A \xB7 \u0430\u0434\u0430\u043F\u0442\u0435\u0440 v6",reference:"\u0421\u0435\u0440\u0438\u044F \xAB\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\xBB",note:"\u0412\u044B\u0442\u044F\u043D\u0443\u0442\u044B\u0439 \u0432\u0435\u043D\u0447\u0438\u043A \u0441 \u0447\u0435\u0442\u044B\u0440\u044C\u043C\u044F \u043E\u0442\u0433\u0438\u0431\u0430\u043C\u0438 \u0438 \u0443\u0442\u043E\u043F\u043B\u0435\u043D\u043D\u044B\u043C \u0440\u0430\u0441\u0441\u0435\u0438\u0432\u0430\u0442\u0435\u043B\u0435\u043C. \u0412\u044B\u0441\u043E\u0442\u0430 \u0431\u0435\u0437 \u043A\u0430\u0431\u0435\u043B\u044F 693 \u043C\u043C.",mounts:["bellV6"]}},eh=[{id:"floor",name:"\u041D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435",models:["olive","A2","stello","podFloor","podLinneaFloor"]},{id:"table",name:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u044B\u0435",models:["A1","G2"]},{id:"wall",name:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u044B\u0435",models:["V2","B2","luna","archetto","pinocchio"]},{id:"pendant",name:"\u041F\u043E\u0434\u0432\u0435\u0441\u043D\u044B\u0435",models:["V4","B3flex","B3","podPendant","podLinneaPendant",...Object.keys(ya)]},{id:"shelf",name:"\u041F\u043E\u0434 \u043F\u043E\u043B\u043A\u043E\u0439",models:["B1"]}],Wt={podLinneaFloor:{name:"\u0421\u0442\u0440\u0443\u0447\u043E\u043A \xB7 3 \u043B\u0438\u043D\u0437\u044B LINNEA \xB7 \u0441\u0442\u043E\u0439\u043A\u0430",reference:"3 \xD7 LINNEA-GC2-30 \xB7 \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F",family:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F",optic:"pod",pod:!0,linnea:!0,install:null,poseCount:1,plantX:0,mounts:["podLinneaRail"],note:"\u041A\u043E\u0440\u043F\u0443\u0441 1000 \u043C\u043C, \u0442\u0440\u0438 \u043B\u0438\u043D\u0437\u044B \u0434\u043B\u0438\u043D\u043E\u0439 850,8 \u043C\u043C, \u0449\u0435\u043B\u044C 50 \u043C\u043C. \u0420\u0435\u0448\u0451\u0442\u043A\u0430 7 \xD7 5 \u043C\u043C \u0433\u043B\u0443\u0431\u0438\u043D\u043E\u0439 20 \u043C\u043C \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0432\u0430\u0435\u0442 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u044B\u0439 \u0443\u0433\u043E\u043B \u0432 \u043C\u043E\u0434\u0435\u043B\u0438 \u043F\u043E\u0433\u043B\u043E\u0449\u0430\u044E\u0449\u0438\u0445 \u0441\u0442\u0435\u043D\u043E\u043A. CAD \u043B\u0438\u043D\u0437 \u2014 \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u043D\u044B\u0435 \u043A\u043E\u043D\u0432\u0435\u0440\u0442\u044B. \u041F\u043E\u0441\u0430\u0434\u043A\u0430, \u0442\u043E\u0447\u043D\u044B\u0435 LED-\u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438."},podLinneaPendant:{name:"\u0421\u0442\u0440\u0443\u0447\u043E\u043A \xB7 3 \u043B\u0438\u043D\u0437\u044B LINNEA \xB7 \u043F\u043E\u0434\u0432\u0435\u0441",reference:"3 \xD7 LINNEA-GC2-30 \xB7 \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F",family:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F",optic:"pod",pod:!0,linnea:!0,install:150,installMax:220,poseCount:1,plantX:0,mounts:["podLinneaRail"],note:"\u0422\u0430 \u0436\u0435 \u0441\u0431\u043E\u0440\u043A\u0430 \u0441 \u0442\u0440\u0435\u043C\u044F LINNEA-GC2-30 \u043D\u0430 \u043E\u0431\u0449\u0438\u0445 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0445 \u0441\u043A\u043E\u0431\u0430\u0445, \u0449\u0435\u043B\u044C\u044E \u0432\u043D\u0438\u0437. \u0421\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u0435 \u0431\u0435\u0437 \u0440\u0435\u0448\u0451\u0442\u043A\u0438 \u0438 \u0441 \u043E\u0442\u0441\u0435\u0447\u043A\u043E\u0439 30\xB0 \u043F\u0440\u0438 \u043E\u0434\u043D\u043E\u0439 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u043E\u0439 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438. \u042D\u0442\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u044B\u0439 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F, \u043D\u0435 \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0441\u0431\u043E\u0440\u043A\u0430."},podFloor:{name:"\u0421\u0442\u0440\u0443\u0447\u043E\u043A 100 \u0441\u043C \xB7 \u043D\u0430 \u0441\u0442\u043E\u0439\u043A\u0435",reference:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0442\u0440\u0443\u0447\u043E\u043A \xB7 \u043E\u0431\u0449\u0438\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0435 \u0441\u043A\u043E\u0431\u044B",family:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F",optic:"pod",pod:!0,install:null,poseCount:1,plantX:0,mounts:["podRail"],note:"\u041A\u043E\u0440\u043F\u0443\u0441 1000 \xD7 136 \xD7 92 \u043C\u043C, \u0449\u0435\u043B\u044C 940 \xD7 42 \u043C\u043C, LED-\u043B\u0438\u043D\u0435\u0439\u043A\u0430 900 \u043C\u043C. \u0421\u0432\u0435\u0442 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D \u043D\u0430 \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u0435 \u0441\u0431\u043E\u043A\u0443. \u0422\u0435 \u0436\u0435 \u0434\u0432\u0435 \u0441\u043A\u043E\u0431\u044B, \u0447\u0442\u043E \u0443 \u043F\u043E\u0434\u0432\u0435\u0441\u0430. \u0414\u0432\u0435 \u0447\u0451\u0440\u043D\u044B\u0435 \u043A\u0430\u0441\u0441\u0435\u0442\u044B: 30\xB0 (\u043F\u0440\u043E\u0445\u043E\u0434 6 \u043C\u043C, \u0433\u043B\u0443\u0431\u0438\u043D\u0430 17 \u043C\u043C) \u0438 50\xB0 (10,4 \u043C\u043C \u0438 14,5 \u043C\u043C). \u0411\u043E\u043B\u044C\u0448\u0430\u044F \u0449\u0435\u043B\u044C \u043A\u043E\u0440\u043F\u0443\u0441\u0430 42 \u043C\u043C \u043E\u0434\u0438\u043D\u0430\u043A\u043E\u0432\u0430. \u041E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u0435 \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u043E\u0433\u043E \u043F\u0443\u0447\u043A\u0430 \u0432 \u043C\u043E\u0434\u0435\u043B\u0438 \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0433\u043B\u043E\u0449\u0435\u043D\u0438\u0435\u043C \u0441\u0432\u0435\u0442\u0430. \u041E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0438 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u044B."},podPendant:{name:"\u0421\u0442\u0440\u0443\u0447\u043E\u043A 100 \u0441\u043C \xB7 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441",reference:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0438\u0439 \u0441\u0442\u0440\u0443\u0447\u043E\u043A \xB7 \u043E\u0431\u0449\u0438\u0435 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0435 \u0441\u043A\u043E\u0431\u044B",family:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F",optic:"pod",pod:!0,install:150,installMax:220,poseCount:1,plantX:0,mounts:["podRail"],note:"\u0422\u043E\u0442 \u0436\u0435 \u043C\u0435\u0442\u0440\u043E\u0432\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u043D\u0430 \u0434\u0432\u0443\u0445 \u0442\u0440\u043E\u0441\u0430\u0445, \u0449\u0435\u043B\u044C\u044E \u0432\u043D\u0438\u0437. LED-\u043B\u0438\u043D\u0435\u0439\u043A\u0430 900 \u043C\u043C, 12 / 24 / 36 \u0412\u0442 \u2014 \u043F\u0440\u043E\u0435\u043A\u0442. \u0421\u0440\u0430\u0432\u043D\u0438\u0442\u0435 \u0438\u0441\u0445\u043E\u0434\u043D\u0443\u044E \u0449\u0435\u043B\u044C \u0438 \u043F\u043E\u0433\u043B\u043E\u0449\u0430\u044E\u0449\u0443\u044E \u043A\u0430\u0441\u0441\u0435\u0442\u044B 30\xB0 / 50\xB0 \u043F\u043E\u043F\u0435\u0440\u0451\u043A \u0449\u0435\u043B\u0438. \u041F\u043E\u0433\u043B\u043E\u0449\u0451\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043D\u0435 \u0434\u043E\u0445\u043E\u0434\u0438\u0442 \u0434\u043E \u0440\u0430\u0441\u0442\u0435\u043D\u0438\u044F \u0438 \u043D\u0430\u0433\u0440\u0435\u0432\u0430\u0435\u0442 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044E. \u042D\u0442\u043E \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u0433\u0435\u043E\u043C\u0435\u0442\u0440\u0438\u044F, \u043D\u0435 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A."},...Object.fromEntries(Object.entries(ya).map(([s,e])=>[s,{...e,note:e.note+" \u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u043F\u043B\u0430\u0444\u043E\u043D\u0430 \u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u0430\u044F; \u043E\u0442\u0440\u0430\u0436\u0435\u043D\u0438\u0435 90% \u2014 \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u043E\u0435 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u0438\u0435. \u041F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u0435 \u0432\u0441\u0442\u0430\u0432\u043E\u043A \u0438 \u0440\u0430\u0441\u0441\u0435\u0438\u0432\u0430\u0442\u0435\u043B\u044F \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0442\u043A\u0430\u043B\u0438\u0431\u0440\u043E\u0432\u0430\u043D\u043E.",innerFinish:"mirror",family:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F",optic:"none",install:150,poseCount:1,plantX:0}])),olive:{name:"\u0411\u0430\u0448\u0435\u043D\u043A\u0430 \u0441 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u043C\u0438 \u0441\u0435\u043A\u0446\u0438\u044F\u043C\u0438",reference:"\u041E\u043B\u0438\u0432\u043A\u043E\u0432\u0430\u044F \xB7 \u0422\u0440\u0438 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0445 \u0431\u043B\u043E\u043A\u0430",family:"\u0410\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F",mounts:["oliveCassette"],optic:"olive",install:null,plantX:.55,note:"\u0422\u0432\u043E\u044F \u0431\u0430\u0448\u0435\u043D\u043A\u0430 \u0438\u0437 CAD: \u0442\u0440\u0438 \u0431\u043B\u043E\u043A\u0430 \u043F\u043E 400 \u043C\u043C, \u0434\u0432\u0430 \u0443\u0437\u043B\u0430 \u043F\u043E 18 \u043C\u043C, \u043E\u0431\u0449\u0430\u044F \u0432\u044B\u0441\u043E\u0442\u0430 1290 \u043C\u043C, \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 \xD8360 \u043C\u043C. \u041D\u0438\u0436\u043D\u0438\u0439 \u0431\u043B\u043E\u043A \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D \u043D\u0430 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438; \u0432\u0435\u0440\u0445\u043D\u0438\u0435 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u043E\u0442\u043D\u043E\u0441\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u0433\u043E. \u0414\u0438\u0430\u043F\u0430\u0437\u043E\u043D \u043F\u043E\u043B\u0437\u0443\u043D\u043A\u043E\u0432 \u2014 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0438, \u043C\u0435\u0445\u0430\u043D\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D\u0438\u044F \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u043E\u0432\u043E\u0434\u0430 \u0435\u0449\u0451 \u043D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u044B."},B3flex:{name:"\u041F\u043E\u0434\u0432\u0435\u0441 \u0441 \u0433\u0438\u0431\u043A\u0438\u043C \u043A\u0443\u043F\u043E\u043B\u043E\u043C",reference:"\u04113 \xB7 \u0416\u0451\u0441\u0442\u043A\u0438\u0439 \u043F\u0430\u0437 \u0438 \u0433\u0438\u0431\u043A\u0438\u0439 \u043A\u0443\u043F\u043E\u043B",family:"P00",mounts:["original"],optic:"flex",install:150,plantX:0,note:"\u041F\u0430\u0437 720 \xD7 60 \xD7 24 \u043C\u043C. \u0414\u0432\u0430 \u043C\u043E\u0434\u0443\u043B\u044F \u043D\u0430 X = \xB1180 \u043C\u043C. \u0414\u043B\u0438\u043D\u0430 \u0438\u0437\u0433\u0438\u0431\u0430\u0435\u043C\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u043B\u0438\u0441\u0442\u0430 \u2014 165 \u043C\u043C; \u043F\u0440\u0438 \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u0438\u0438 \u043E\u043D\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F."},A1:{name:"\u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u044B\u0439 \u0436\u0443\u0440\u0430\u0432\u043B\u044C",reference:"\u04101 \xB7 \u041D\u0430\u0441\u0442\u043E\u043B\u044C\u043D\u044B\u0439 \u0436\u0443\u0440\u0430\u0432\u043B\u044C",family:"P00",mounts:["original"],optic:"cone",install:null,plantX:null,note:"\u0414\u0432\u0430 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F: \u0441\u0442\u043E\u0439\u043A\u0430 480 / 650 \u043C\u043C, \u0432\u044B\u043B\u0435\u0442 270 / 370 \u043C\u043C. \u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435 240 \xD7 180 \u043C\u043C."},A2:{name:"\u0422\u043E\u0440\u0448\u0435\u0440 \u0441 \u0432\u044B\u043D\u043E\u0441\u043D\u044B\u043C \u043F\u043B\u0435\u0447\u043E\u043C",reference:"\u04102 \xB7 \u0422\u043E\u0440\u0448\u0435\u0440 \u0441 \u0432\u044B\u043D\u043E\u0441\u043D\u044B\u043C \u043F\u043B\u0435\u0447\u043E\u043C",family:"P00",mounts:["original","large"],optic:"cone",install:null,plantX:null,note:"\u0421\u0442\u043E\u0439\u043A\u0430 1400 \u043C\u043C; \u0432\u044B\u043B\u0435\u0442 400 / 620 \u043C\u043C. \u0423\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430 \u2014 \u043D\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442: \u043C\u0430\u0441\u0441\u0443 \u0438 \u0443\u0441\u0442\u043E\u0439\u0447\u0438\u0432\u043E\u0441\u0442\u044C \u0435\u0449\u0451 \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C."},B1:{name:"\u0420\u0435\u0439\u043A\u0430 \u0441 \u0434\u0432\u0443\u043C\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430\u043C\u0438",reference:"\u04111 \xB7 \u0420\u0435\u0439\u043A\u0430 \u043F\u043E\u0434 \u043F\u043E\u043B\u043A\u043E\u0439",family:"P00",mounts:["original"],optic:"cone",install:130,plantX:0,note:"\u0420\u0435\u0439\u043A\u0430 720 \xD7 36 \xD7 24 \u043C\u043C; \u0434\u0432\u0435 \u043A\u0430\u0440\u0435\u0442\u043A\u0438. \u0412\u043E \u0432\u0442\u043E\u0440\u043E\u043C \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0438 \u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u043D\u0430\u043A\u043B\u043E\u043D\u0435\u043D\u044B \u043D\u0430 \xB115\xB0."},B2:{name:"\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u0430\u044F \u0440\u0435\u0439\u043A\u0430 \u0441 \u0433\u043E\u043B\u043E\u0432\u043A\u0430\u043C\u0438",reference:"\u04112 \xB7 \u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u0441\u0442\u0432\u043E\u043B",family:"P00",wallMountMeshes:["Wall_standoff_170","Wall_standoff_1160"],mounts:["original"],optic:"cone",install:null,plantX:.204,note:"\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u044F\u044E\u0449\u0430\u044F 1250 \u043C\u043C. \u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u044B \u0441 \u043E\u0434\u043D\u043E\u0439 \u0438 \u0434\u0432\u0443\u043C\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430\u043C\u0438 \u043D\u0430 \u0440\u0430\u0437\u043D\u044B\u0445 \u0432\u044B\u0441\u043E\u0442\u0430\u0445."},B3:{name:"\u041F\u043E\u0434\u0432\u0435\u0441 \u0441 \u0436\u0451\u0441\u0442\u043A\u0438\u043C \u043E\u0442\u0440\u0430\u0436\u0430\u0442\u0435\u043B\u0435\u043C",reference:"\u04113 \xB7 \u0416\u0451\u0441\u0442\u043A\u0438\u0439 \u0441\u0432\u0435\u0442\u043E\u0432\u043E\u0439 \u0436\u0435\u043B\u043E\u0431",family:"P00",mounts:["original"],optic:"trough",install:130,plantX:0,note:"\u0416\u0451\u0441\u0442\u043A\u0430\u044F \u043E\u0431\u043E\u043B\u043E\u0447\u043A\u0430 720 \xD7 200 \u043C\u043C. \u0413\u043B\u0443\u0431\u0438\u043D\u044B 40 / 70 / 110 \u043C\u043C \u2014 \u0442\u0440\u0438 \u0440\u0430\u0437\u043D\u044B\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u0430, \u0430 \u043D\u0435 \u0433\u0438\u0431\u043A\u0430\u044F \u0440\u0435\u0433\u0443\u043B\u0438\u0440\u043E\u0432\u043A\u0430."},V2:{name:"\u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0439 \u043A\u0440\u043E\u043D\u0448\u0442\u0435\u0439\u043D",reference:"\u04122 \xB7 \u041C\u043E\u0434\u0443\u043B\u044C \u043D\u0430 \u0441\u0442\u0435\u043D\u0435",family:"P00",wallMountMeshes:["Wall_rosette"],mounts:["original","large"],optic:"cone",install:140,plantX:null,note:"\u041A\u0440\u043E\u043D\u0448\u0442\u0435\u0439\u043D \u0441 \u0432\u044B\u043B\u0435\u0442\u043E\u043C 300 \u043C\u043C, \u043F\u043E\u0432\u043E\u0440\u043E\u0442 0 / 35\xB0. \u0423\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u0441\u0442\u044B\u043A\u0430 \u0438 \u043D\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043D\u0430 \u0441\u0442\u0435\u043D\u0443."},V4:{name:"\u041E\u0434\u0438\u043D\u043E\u0447\u043D\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441",reference:"\u04124 \xB7 \u041C\u043E\u0434\u0443\u043B\u044C \u043D\u0430 \u043F\u043E\u0434\u0432\u0435\u0441\u0435",family:"P00",mounts:["original","large"],optic:"cone",install:140,plantX:0,note:"\u041F\u043E\u0434\u0432\u0435\u0441 \u0441 \u043E\u0431\u0449\u0435\u0439 \u0441\u044A\u0451\u043C\u043D\u043E\u0439 \u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0439. \u0423\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u0441 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u043E\u0439 \u0440\u0430\u043C\u043A\u043E\u0439 \u043F\u043E\u0434 \u0435\u0451 \u0448\u0438\u0440\u0438\u043D\u0443."},G2:{name:"\u0421\u0442\u043E\u0439\u043A\u0430 \u0441 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u043C \u043E\u0442\u0440\u0430\u0436\u0430\u0442\u0435\u043B\u0435\u043C",reference:"\u04132 \xB7 \u041F\u043E\u0432\u043E\u0440\u043E\u0442\u043D\u044B\u0439 \u043E\u0442\u0440\u0430\u0436\u0430\u0442\u0435\u043B\u044C",family:"P00",mounts:["original"],optic:"flap",install:null,plantX:.03,note:"\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u0432\u0431\u043E\u043A \u0438 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435. \u0412\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u0442\u0432\u043E\u0440\u043A\u0430 180 \xD7 170 \u043C\u043C; \u043A\u0443\u043F\u043E\u043B \u0437\u0434\u0435\u0441\u044C \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F."},luna:{name:"\u041D\u0430\u0441\u0442\u0435\u043D\u043D\u0430\u044F \u0434\u0443\u0433\u0430 \xB7 Luna",reference:"Luna \xB7 \u041D\u0430\u0441\u0442\u0435\u043D\u043D\u0430\u044F \u0434\u0443\u0433\u0430",family:"Soltech",wallMountMeshes:["Aluminium_wall_bracket_estimated"],mounts:["e27","pendantPanel"],optic:"cone",install:160,plantX:null,note:"\u0420\u0435\u0444\u0435\u0440\u0435\u043D\u0441\u043D\u0430\u044F \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0434\u0443\u0433\u0438 \u0441 \u0432\u044B\u043B\u0435\u0442\u043E\u043C 381 \u043C\u043C. \u041F\u043E\u0434\u0432\u0435\u0441\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430 \u2014 \u043D\u0430\u0448\u0430 \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0430, \u043D\u0435 \u0448\u0442\u0430\u0442\u043D\u0430\u044F \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F Soltech."},stello:{name:"\u0422\u043E\u0440\u0448\u0435\u0440 \u0441 \u043F\u043E\u0434\u0432\u0435\u0441\u043E\u043C \xB7 Stello",reference:"Stello \xB7 \u041D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441",family:"Soltech",mounts:["e27","pendantPanel"],optic:"cone",install:null,plantX:null,note:"\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B \u0432\u044B\u0441\u043E\u0442\u044B \u0441\u0442\u043E\u0439\u043A\u0438 1828,8 / 2286 \u043C\u043C. \u041D\u043E\u0432\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438 \u043C\u0430\u0441\u0441\u044B \u0438 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F \u043A\u0430\u0431\u0435\u043B\u044F."},archetto:{name:"\u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u0434\u0443\u0433\u0430 \xB7 Archetto",reference:"Archetto \xB7 \u041F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u0430\u044F \u0434\u0443\u0433\u0430",family:"Soltech",wallMountMeshes:["Transparent_wall_clip_estimated"],mounts:["e27","pendantPanel"],optic:"cone",install:160,plantX:null,note:"\u0420\u0435\u0444\u0435\u0440\u0435\u043D\u0441\u043D\u0430\u044F \u0440\u0435\u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F \u0441 \u0432\u044B\u043B\u0435\u0442\u043E\u043C 400 \u043C\u043C. \u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0430\u044F \u043C\u0430\u0441\u0441\u0430 \u043D\u0430\u0448\u0435\u0439 \u0433\u043E\u043B\u043E\u0432\u043A\u0438; \u043D\u0435\u0441\u0443\u0449\u0430\u044F \u0441\u043F\u043E\u0441\u043E\u0431\u043D\u043E\u0441\u0442\u044C \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430."},pinocchio:{name:"\u041F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u043D\u043E\u0435 \u043F\u043B\u0435\u0447\u043E \xB7 Pinocchio",reference:"Pinocchio \xB7 \u041F\u0435\u0440\u0435\u0441\u0442\u0430\u0432\u043D\u043E\u0435 \u043F\u043B\u0435\u0447\u043E",family:"Soltech",wallMountMeshes:["Beech_wall_channel_247x35x39"],mounts:["e27","pendantPanel"],optic:"cone",install:160,installMax:245,plantX:null,note:"\u0422\u0440\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0445 \u0432\u044B\u043B\u0435\u0442\u0430: 140 / 190 / 273 \u043C\u043C. \u0413\u043E\u043B\u043E\u0432\u043A\u0430 \u0432\u0438\u0441\u0438\u0442 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E, \u0440\u0430\u0434\u0438\u0430\u0442\u043E\u0440 \u043B\u0430\u043C\u043F\u044B \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u043C."}},$n={podLinneaRail:{name:"3 \u043F\u043B\u0430\u0442\u044B \xD7 24 LED \xB7 \u043F\u043E\u0434 LINNEA",type:"panel",opening:[24,280],margin:0,body:[24,280,2],sources:Object.keys(pt),note:"\u0422\u0440\u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u043B\u0430\u0442\u044B 280 \xD7 24 \u043C\u043C, \u043F\u043E 24 LED \u0438 \u043E\u0434\u043D\u043E\u0439 \u043B\u0438\u043D\u0437\u0435. \u0422\u043E\u043A \u0438 PPF \u043F\u0435\u0440\u0435\u0441\u0447\u0438\u0442\u0430\u043D\u044B \u0434\u043B\u044F \u0440\u0430\u0432\u043D\u043E\u0433\u043E \u043F\u043E\u0442\u0440\u0435\u0431\u043B\u0435\u043D\u0438\u044F \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u043E\u0432. \u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B LED \u0434\u043E\u043B\u0436\u043D\u044B \u0441\u043E\u0432\u043F\u0430\u0441\u0442\u044C \u0441 \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C\u0438 \u044F\u0447\u0435\u0439\u043A\u0430\u043C\u0438; \u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u0430."},podRail:{name:"LED-\u043B\u0438\u043D\u0435\u0439\u043A\u0430 900 \u043C\u043C \xB7 \u043F\u0440\u043E\u0435\u043A\u0442",type:"panel",opening:[12,902],margin:0,body:[12,902,4],sources:Object.keys(mt),note:"\u041B\u0438\u043D\u0435\u0439\u043D\u0430\u044F \u043F\u043B\u0430\u0442\u0430 10 \xD7 900 \u043C\u043C. \u041F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043F\u043B\u043E\u0442\u043D\u043E\u0441\u0442\u0438 LED \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0438 \u0448\u0438\u0440\u0438\u043D\u0443 \u0441\u0432\u0435\u0442\u044F\u0449\u0435\u0433\u043E\u0441\u044F \u0440\u044F\u0434\u0430. \u042D\u043B\u0435\u043A\u0442\u0440\u0438\u043A\u0430, \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043A\u0430\u0441\u0441\u0435\u0442\u0430, \u043A\u0440\u0435\u043F\u0451\u0436 \u0438 \u0442\u0435\u043F\u043B\u043E\u043E\u0442\u0432\u043E\u0434 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438."},bellE27:{name:"E27 \xB7 \u0442\u0440\u0438 \u043A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0435 \u043B\u0430\u043C\u043F\u044B \xB7 \u043F\u0440\u043E\u0435\u043A\u0442",type:"bulb",maxDiameter:110,margin:0,sources:Object.keys(ft),note:"\u0422\u0440\u0438 \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u043D\u044B\u0445 \u043C\u0430\u043A\u0435\u0442\u0430 E27: \xD865 / 80 / 100 \u043C\u043C, \u0434\u043B\u0438\u043D\u0430 144 \u043C\u043C. \u0421\u0432\u0435\u0442\u044F\u0449\u0435\u0435\u0441\u044F \u043E\u043A\u043D\u043E \u0443 \u0432\u0441\u0435\u0445 \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0432\u044B\u0441\u043E\u0442\u0435 \u2014 70 \u043C\u043C \u0434\u043E \u043D\u0438\u0436\u043D\u0435\u0433\u043E \u043A\u0440\u0430\u044F \u043F\u043B\u0430\u0444\u043E\u043D\u0430. \u041F\u043E\u0441\u0430\u0434\u043A\u0430 \u043F\u0430\u0442\u0440\u043E\u043D\u0430, \u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B."},bellCob:{name:"\u041A\u043E\u043C\u043F\u0430\u043A\u0442\u043D\u0430\u044F \u043F\u043B\u0430\u0442\u0430 \xB7 \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0430",type:"panel",opening:[34,34],body:[34,34,4],margin:2,note:"\u0414\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u043F\u0440\u0438\u043D\u044F\u0442 \u0433\u0430\u0431\u0430\u0440\u0438\u0442 34 \xD7 34 \u043C\u043C \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u043B\u0430\u0444\u043E\u043D\u0430. \u0421\u0432\u0435\u0442 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u043F\u043E \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0439 \u043F\u043B\u0430\u0442\u0435. \u0420\u0430\u0441\u0441\u0435\u044F\u043D\u0438\u0435, \u043A\u0440\u0435\u043F\u0451\u0436 \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438."},bellV6:{name:"\u0410\u0434\u0430\u043F\u0442\u0435\u0440 v6 \xB7 \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0430 \u043F\u043B\u0430\u0442\u044B",type:"panel",opening:[86,86],body:[86,86,4],margin:2,note:"\u0412 \u043A\u0440\u0443\u0433\u043B\u044B\u0439 \u043F\u0440\u043E\u0445\u043E\u0434 \xD8122 \u043C\u043C \u0432\u043F\u0438\u0441\u0430\u043D \u043A\u0432\u0430\u0434\u0440\u0430\u0442 86 \xD7 86 \u043C\u043C. \u0420\u0430\u0441\u0447\u0451\u0442 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u0443\u044E \u043F\u043B\u0430\u0442\u0443. \u0420\u0430\u0441\u0441\u0435\u044F\u043D\u0438\u0435 \u043F\u043B\u0430\u0444\u043E\u043D\u0430, \u043A\u0440\u0435\u043F\u0451\u0436 \u043F\u043B\u0430\u0442\u044B \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438."},oliveCassette:{name:"\u0412\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u044F\u044F \u043A\u0430\u0441\u0441\u0435\u0442\u0430 \xB7 \u043F\u0440\u043E\u0435\u043A\u0442",type:"panel",opening:[320,32],body:[330,32,20],margin:3,sources:["compact21"],note:"\u041F\u043E \u0434\u0432\u0435 COMPACT 21 \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u0434\u043E\u043B\u044C \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0431\u043B\u043E\u043A\u0430: 149 + 10 + 149 = 308 \u043C\u043C. \u041F\u043B\u0430\u0442\u044B 24 \u043C\u043C \u0448\u0438\u0440\u0438\u043D\u043E\u0439 \u0432\u0445\u043E\u0434\u044F\u0442 \u0432 \u043D\u043E\u0432\u0443\u044E \u043A\u0430\u0441\u0441\u0435\u0442\u0443 330 \xD7 32 \xD7 20 \u043C\u043C. \u0422\u0440\u0443\u0431\u043A\u0430 \xD817 \u043C\u043C \u0438\u0437 \u044D\u0441\u043A\u0438\u0437\u0430 \u0431\u044B\u043B\u0430 \u0437\u0430\u043C\u0435\u0441\u0442\u0438\u0442\u0435\u043B\u0435\u043C \u0441\u0432\u0435\u0442\u0430: \u043F\u043B\u0430\u0442\u044B \u0432\u043D\u0443\u0442\u0440\u044C \u043D\u0435\u0451 \u043D\u0435 \u0432\u0445\u043E\u0434\u044F\u0442, \u0437\u0434\u0435\u0441\u044C \u043E\u043D\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430 \u043A\u0430\u0441\u0441\u0435\u0442\u043E\u0439. \u0420\u0430\u0441\u0441\u0435\u0438\u0432\u0430\u0442\u0435\u043B\u044C \u043D\u0430 \u043F\u043B\u0430\u0442\u0430\u0445 \u043D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u0435\u043D; \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435, \u043A\u0440\u0435\u043F\u0451\u0436 \u0438 \u043F\u0440\u043E\u0432\u043E\u0434\u043A\u0430 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438."},original:{name:"\u0418\u0441\u0445\u043E\u0434\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430 P00",type:"panel",opening:[104,64],body:[112,72,26],margin:3,note:"\u041F\u043B\u0430\u0442\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442\u0441\u044F \u043F\u043E \u043E\u043A\u043D\u0443 104 \xD7 64 \u043C\u043C \u0441 \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u043C \u0437\u0430\u0437\u043E\u0440\u043E\u043C 3 \u043C\u043C \u0441 \u043A\u0430\u0436\u0434\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u0420\u0430\u0434\u0438\u0430\u0442\u043E\u0440 \u0438 \u043A\u0440\u0435\u043F\u0451\u0436 \u043D\u0435 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B."},large:{name:"\u0423\u0432\u0435\u043B\u0438\u0447\u0435\u043D\u043D\u0430\u044F \u0433\u043E\u043B\u043E\u0432\u043A\u0430 \xB7 \u043F\u0440\u043E\u0435\u043A\u0442",type:"panel",opening:[156,136],body:[164,144,42],margin:3,note:"\u041D\u043E\u0432\u043E\u0435 \u043E\u043A\u043D\u043E 156 \xD7 136 \u043C\u043C, \u043A\u043E\u0440\u043F\u0443\u0441 164 \xD7 144 \xD7 42 \u043C\u043C. \u042D\u0442\u043E \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438: \u0437\u0430\u043F\u0430\u0441 30 \u043C\u043C \u043F\u043E\u0434 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u044F\u0442 \u0443\u0441\u043B\u043E\u0432\u043D\u043E."},pendantPanel:{name:"\u041F\u043E\u0434\u0432\u0435\u0441 \u0441 \u043F\u0430\u043D\u0435\u043B\u044C\u044E \xB7 \u043F\u0440\u043E\u0435\u043A\u0442",type:"panel",opening:[156,136],body:[164,144,42],margin:3,note:"\u041F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441 164 \xD7 144 \xD7 42 \u043C\u043C \u0441 \u0432\u043D\u0435\u0448\u043D\u0438\u043C \u0434\u0440\u0430\u0439\u0432\u0435\u0440\u043E\u043C. \u041A\u0440\u043E\u043D\u0448\u0442\u0435\u0439\u043D Soltech \u0437\u0434\u0435\u0441\u044C \u0441\u043B\u0443\u0436\u0438\u0442 \u0440\u0435\u0444\u0435\u0440\u0435\u043D\u0441\u043E\u043C; \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0438 \u043C\u0430\u0441\u0441\u0430 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438."},e27:{name:"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441 E27 \xB7 \u043F\u0440\u043E\u0435\u043A\u0442",type:"bulb",maxDiameter:140,margin:0,note:"\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u0430\u0442\u0440\u043E\u043D E27, \u0431\u0435\u0437 \u0437\u0430\u043A\u0440\u044B\u0432\u0430\u044E\u0449\u0435\u0433\u043E \u0440\u0430\u0434\u0438\u0430\u0442\u043E\u0440 \u043A\u0443\u043F\u043E\u043B\u0430. \u0413\u0430\u0431\u0430\u0440\u0438\u0442 \u043D\u0430\u0448\u0435\u0439 \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0438 \u0440\u0430\u0441\u0448\u0438\u0440\u0435\u043D \u0434\u043E \xD8140 \u043C\u043C \u043F\u043E\u0434 MiniFermer. \u042D\u0442\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u043D\u044B\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442, \u043D\u0435 \u0440\u0430\u0437\u043C\u0435\u0440 \u0448\u0442\u0430\u0442\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u0432\u0435\u0441\u0430 Soltech; \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C\u0430\u044F \u043C\u0430\u0441\u0441\u0430 \u0438 \u043D\u0430\u0433\u0440\u0435\u0432 \u0435\u0449\u0451 \u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B."}},Qn={...mt,...pt,...ft,square50:{name:"Samsung Square 50 \xB7 4000 K",type:"panel",size:[50,50,4.08],evidence:"\u0413\u0430\u0431\u0430\u0440\u0438\u0442\u044B \u0438 PPF \u043F\u043B\u0430\u0442\u044B \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u044B; \u043F\u0443\u0447\u043E\u043A \u2014 \u043F\u043E \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u0435 LM301B.",url:"https://www.led-tech.de/de/49x-Samsung-LM301B-Square-50-4000k",dimmable:!0},compact21:{name:"Samsung COMPACT 21 \xB7 4000 K",type:"panel",size:[149,24,4.08],evidence:"\u0413\u0430\u0431\u0430\u0440\u0438\u0442\u044B \u0438 PPF \u043F\u043B\u0430\u0442\u044B \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u044B; \u043F\u0443\u0447\u043E\u043A \u2014 \u043F\u043E \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u0435 LM301B.",url:"https://www.led-tech.de/en/21x-Samsung-COMPACT-LM301-stripe-4000k",dimmable:!0},mf36:{name:"MiniFermer 3.6 \xB7 Sunlike + 660 \u043D\u043C",type:"panel",size:[120,120,null],evidence:"\u041F\u043B\u0430\u0442\u0430 120 \xD7 120 \u043C\u043C. PPF \u2014 \u0433\u0438\u043F\u043E\u0442\u0435\u0437\u0430 Seoul SunLike + Osram \u0438\u0437 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0433\u043E \u043A\u0430\u043B\u044C\u043A\u0443\u043B\u044F\u0442\u043E\u0440\u0430. \u0422\u043E\u043B\u0449\u0438\u043D\u0430 \u043F\u043B\u0430\u0442\u044B \u0438 \u0440\u0430\u0434\u0438\u0430\u0442\u043E\u0440\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0430.",url:"https://minifermer.ru/product_3950.html",dimmable:!0},eraE27_18:{name:"\u042D\u0420\u0410 E27 \xB7 18 \u0412\u0442 \xB7 4000 K",type:"bulb",size:[110,110,null],drawHeight:150,evidence:"PPF 36 \u043C\u043A\u043C\u043E\u043B\u044C/\u0441, \xD8110 \u043C\u043C \u0438\u0437 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438. \u0414\u043B\u0438\u043D\u0430 150 \u043C\u043C \u043F\u0440\u0438\u043D\u044F\u0442\u0430 \u0442\u043E\u043B\u044C\u043A\u043E \u0434\u043B\u044F \u0440\u0438\u0441\u0443\u043D\u043A\u0430; \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0433\u0430\u0431\u0430\u0440\u0438\u0442 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u0443\u0442\u043E\u0447\u043D\u0435\u043D\u0438\u044F. \u041F\u0443\u0447\u043E\u043A \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D.",url:"https://www.eraworld.ru/catalog/2662882",dimmable:!1},eraE27_25:{name:"\u042D\u0420\u0410 E27 \xB7 25 \u0412\u0442 \xB7 3800\u20134000 K",type:"bulb",size:[65,65,133],evidence:"PPF 45 \u043C\u043A\u043C\u043E\u043B\u044C/\u0441, \u0433\u0430\u0431\u0430\u0440\u0438\u0442 65 \xD7 65 \xD7 133 \u043C\u043C \u0438\u0437 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0430. \u041F\u0443\u0447\u043E\u043A \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u0435\u043D; \u043A\u043E\u043B\u0431\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u043C \u0438\u0437\u043B\u0443\u0447\u0430\u044E\u0449\u0438\u043C \u0434\u0438\u0441\u043A\u043E\u043C.",url:"https://www.eraworld.ru/catalog/3107707",dimmable:!1},...Object.fromEntries(Object.entries(Gt).map(([s,e])=>[s,{name:e.name,type:"bulb",size:e.size,url:e.url,dimmable:!1,evidence:`${e.dimensionsNote} \u041C\u0430\u0441\u0441\u0430 ${e.mass.toLocaleString("ru-RU")} \u043A\u0433. PPF \u0438 \u043F\u0443\u0447\u043E\u043A \u2014 \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044F; \u0440\u0430\u0441\u0447\u0451\u0442\u043D\u0430\u044F \u044D\u0444\u0444\u0435\u043A\u0442\u0438\u0432\u043D\u043E\u0441\u0442\u044C 1,5 / 1,9 / 2,3 \u043C\u043A\u043C\u043E\u043B\u044C/\u0414\u0436. ${xa}`}])),...Ht,linear98:{name:"Samsung \u041B\u0438\u043D\u0435\u0439\u043A\u0430 98 \xB7 LT-4015",type:"panel",size:[499.9,16,5.4],dimmable:!0,url:"https://www.led-tech.de/de/50cm-Alustreifen-mit-98x-Samsung-LM301B-LEDs-3500k-und-Steckerbuchsen",evidence:"\u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438 PPF \u0438\u0437 \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0439 \u0442\u0430\u0431\u043B\u0438\u0446\u044B LED-Tech. \u041B\u0438\u043D\u0435\u0439\u043A\u0430 \u0434\u043B\u0438\u043D\u043D\u0435\u0435 \u043E\u043A\u043E\u043D \u0432\u0441\u0435\u0445 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0433\u043E\u043B\u043E\u0432\u043E\u043A; \u0434\u043B\u044F 3D-\u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0438 \u043D\u0443\u0436\u043D\u0430 \u043D\u043E\u0432\u0430\u044F \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u044F."},mf193:{name:"MiniFermer 1.9.3 \xB7 3500 K",type:"panel",size:[390,180,null],dimmable:!0,url:"https://minifermer.ru/product_2511.html",evidence:"PPF \u2014 \u0442\u0440\u0438 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E 320 LED, \u043D\u0435 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A. \u041F\u043B\u0430\u0442\u0430 \u043D\u0435 \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438; \u0434\u0440\u0430\u0439\u0432\u0435\u0440 \u0438 \u0442\u0435\u043F\u043B\u043E\u043E\u0442\u0432\u043E\u0434 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438."},mf194:{name:"MiniFermer 1.9.4 \xB7 4000 K",type:"panel",size:[390,180,null],dimmable:!0,url:"https://minifermer.ru/product_2510.html",evidence:"PPF \u2014 \u0442\u0440\u0438 \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F \u043F\u0440\u043E\u0435\u043A\u0442\u0430 \u043F\u043E 320 LED, \u043D\u0435 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A. \u041F\u043B\u0430\u0442\u0430 \u043D\u0435 \u043F\u043E\u043C\u0435\u0449\u0430\u0435\u0442\u0441\u044F \u0432 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0435 \u0433\u043E\u043B\u043E\u0432\u043A\u0438; \u0434\u0440\u0430\u0439\u0432\u0435\u0440 \u0438 \u0442\u0435\u043F\u043B\u043E\u043E\u0442\u0432\u043E\u0434 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438."},eraGreen18:{name:"\u042D\u0420\u0410 GREEN LINE \xB7 18 \u0412\u0442",type:"fixture",size:[575,34.5,null],dimmable:!1,url:"https://www.eraworld.ru/catalog/3087109",evidence:"\u0413\u043E\u0442\u043E\u0432\u044B\u0439 \u043B\u0438\u043D\u0435\u0439\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \u0441 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u043C \u043F\u0438\u0442\u0430\u043D\u0438\u0435\u043C, PPF 36 \u043C\u043A\u043C\u043E\u043B\u044C/\u0441 \u043F\u043E \u0434\u0430\u043D\u043D\u044B\u043C \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0435\u043B\u044F. IES \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430 \u0432 \u043F\u0440\u043E\u0435\u043A\u0442\u0435. \u041A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043D\u0435\u0433\u043E \u0432 \u044D\u0442\u043E\u043C \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u043A\u043E\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0439 \u043D\u0435 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E."}};var mn={square50:{name:"Square 50 \xB7 LT-3238",size:"50 \xD7 50 \xD7 4,08 \u043C\u043C",cct:4e3,price:"12,90 \u20AC",url:"https://www.led-tech.de/de/49x-Samsung-LM301B-Square-50-4000k",rows:[[100,18.08,5.59],[350,18.62,19.15],[700,19.09,36.98],[1050,19.46,53.79],[1400,19.73,69.73]]},compact21:{name:"COMPACT 21 \xB7 LT-6469",size:"149 \xD7 24 \xD7 4,08 \u043C\u043C",cct:4e3,price:"6,49 \u20AC",url:"https://www.led-tech.de/en/21x-Samsung-COMPACT-LM301-stripe-4000k",rows:[[100,7.76,2.63],[350,8,9.01],[700,8.21,17.45],[1050,8.38,25.45],[1400,8.54,33.13]]},linear98:{name:"\u041B\u0438\u043D\u0435\u0439\u043A\u0430 98 \xB7 LT-4015",size:"499,9 \xD7 16 \xD7 5,4 \u043C\u043C",cct:3500,price:"19,90 \u20AC",url:"https://www.led-tech.de/de/50cm-Alustreifen-mit-98x-Samsung-LM301B-LEDs-3500k-und-Steckerbuchsen",rows:[[350,18.59,19.21],[700,18.99,37.63],[1050,19.32,55.36],[1400,19.6,72.59],[1750,19.87,89],[2100,20.1,105.2]]}},ei={lcm25:{name:"LCM-25",size:"105 \xD7 68 \xD7 23",currents:[350,500,600,700,900,1050],maxV:[54,50,42,36,28,24],minV:6,power:25.2,url:"https://www.meanwell.com/Upload/PDF/LCM-25/LCM-25-SPEC.PDF"},lcm40:{name:"LCM-40",size:"123,5 \xD7 81,5 \xD7 23",currents:[350,500,600,700,900,1050],maxV:[100,80,67,57,45,40],minV:2,power:42,url:"https://www.mean-well.ru/uploads/files/datasheets/LCM-40.pdf"},ldd:{name:"LDD-H + 24 \u0412",size:"31,8 \xD7 20,3 \xD7 12,2 / \u043A\u0430\u043D\u0430\u043B",currents:[350,500,600,700,1e3],minV:2,power:60,url:"https://www.meanwell.com/Upload/PDF/LDD-H/LDD-H-SPEC.PDF"}};function Ma(s,e){let t=$n[s],n=Qn[e];if(n?.type==="fixture")return{ok:!1,reason:"\u041D\u0443\u0436\u043D\u043E \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0435 \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u0435 \u0434\u043B\u044F \u043B\u0438\u043D\u0435\u0439\u043D\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0430"};if(!t||!n||t.type!==n.type)return{ok:!1,reason:"\u0414\u0440\u0443\u0433\u043E\u0439 \u0442\u0438\u043F \u043A\u0440\u0435\u043F\u043B\u0435\u043D\u0438\u044F"};if(n.mounts&&!n.mounts.includes(s))return{ok:!1,reason:n.technology?.startsWith("pod-")?"\u042D\u0442\u0430 \u043F\u043B\u0430\u0442\u0430 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u0441\u0442\u0440\u0443\u0447\u043A\u0430":"\u041A\u0430\u0441\u0442\u043E\u043C\u043D\u0430\u044F E27 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u043D\u0430 \u0434\u043B\u044F \u043A\u043E\u043B\u043E\u043A\u043E\u043B\u044C\u0447\u0438\u043A\u043E\u0432 \u0441 \u043F\u043E\u0441\u0430\u0434\u043A\u043E\u0439 E27"};if(t.sources&&!t.sources.includes(e))return{ok:!1,reason:s==="bellE27"?"\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0441\u0431\u043E\u0440\u043A\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0440\u0438 \u043A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0435 E27":["podRail","podLinneaRail"].includes(s)?"\u0414\u043B\u044F \u0441\u0442\u0440\u0443\u0447\u043A\u0430 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0440\u0438 \u043A\u0430\u0441\u0442\u043E\u043C\u043D\u044B\u0435 LED-\u043B\u0438\u043D\u0435\u0439\u043A\u0438":"\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u043A\u0430\u0441\u0441\u0435\u0442\u044B \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0434\u0432\u0435 \u0443\u0437\u043A\u0438\u0435 COMPACT 21"};if(t.type==="bulb")return{ok:n.size[0]<=t.maxDiameter,reason:n.size[0]<=t.maxDiameter?s==="bellE27"?"\u0413\u0430\u0431\u0430\u0440\u0438\u0442\u043D\u044B\u0439 \u043C\u0430\u043A\u0435\u0442 E27; \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0438 \u043F\u0430\u0442\u0440\u043E\u043D \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438":"\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043E\u0434\u0432\u0435\u0441 E27; \u0432\u044B\u0441\u043E\u0442\u0430 \u0438 \u043C\u0430\u0441\u0441\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E":`\u0414\u0438\u0430\u043C\u0435\u0442\u0440 ${n.size[0]} \u043C\u043C \u043F\u0440\u0435\u0432\u044B\u0448\u0430\u0435\u0442 \u0433\u0430\u0431\u0430\u0440\u0438\u0442 \u043F\u0440\u0438\u043C\u0435\u0440\u043A\u0438 ${t.maxDiameter} \u043C\u043C`,rotated:!1};let[i,r]=n.size,[a,o]=t.opening.map(h=>h-2*t.margin),l=i<=a&&r<=o,c=r<=a&&i<=o;return{ok:l||c,rotated:!l&&c,reason:l||c?"\u0412\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u043A\u043D\u043E \u0441 \u0437\u0430\u0434\u0430\u043D\u043D\u044B\u043C \u0437\u0430\u0437\u043E\u0440\u043E\u043C":`\u041D\u0435 \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u043A\u043D\u043E ${t.opening.join(" \xD7 ")} \u043C\u043C \u0441 \u0437\u0430\u0437\u043E\u0440\u043E\u043C ${t.margin} \u043C\u043C`}}var As=0,Cs=1,Rs=2,Is=3,Ps=4,Ls=5,Ds=6,Us=7;var Ns=300;var ps=1e3,Sn=1001,ms=1002,wn=1003;var Ha=1015;var Wa=1026;var Tn=2300,Ai=2301,Ti=2302,fs=2400,gs=2401,vs=2402;var Fe="srgb",_s="srgb-linear",xs="linear",Ei="srgb";var Ut=7680;var ys=35044;var nn=2e3,Ci=2001;function Xa(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ms(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var ba={},Ri=null;function ce(...s){let e="THREE."+s.shift();Ri?Ri("warn",e,...s):console.warn(e,...s)}function se(...s){let e="THREE."+s.shift();Ri?Ri("error",e,...s):console.error(e,...s)}function bs(...s){let e=s.join(" ");e in ba||(ba[e]=!0,ce(...s))}var Nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,nl=180/Math.PI;function an(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(be[255&s]+be[s>>8&255]+be[s>>16&255]+be[s>>24&255]+"-"+be[255&e]+be[e>>8&255]+"-"+be[e>>16&15|64]+be[e>>24&255]+"-"+be[63&t|128]+be[t>>8&255]+"-"+be[t>>16&255]+be[t>>24&255]+be[255&n]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Y(s,e,t){return Math.max(e,Math.min(t,s))}function il(s,e){return(s%e+e)%e}function Vr(s,e,t){return(1-t)*s+t*e}function fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ee(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var C=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],m=r[a+0],u=r[a+1],p=r[a+2],f=r[a+3];if(o<=0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o>=1)return e[t+0]=m,e[t+1]=u,e[t+2]=p,void(e[t+3]=f);if(d!==f||l!==m||c!==u||h!==p){let g=l*m+c*u+h*p+d*f;g<0&&(m=-m,u=-u,p=-p,f=-f,g=-g);let v=1-o;if(g<.9995){let _=Math.acos(g),x=Math.sin(_);v=Math.sin(v*_)/x,l=l*v+m*(o=Math.sin(o*_)/x),c=c*v+u*o,h=h*v+p*o,d=d*v+f*o}else{l=l*v+m*o,c=c*v+u*o,h=h*v+p*o,d=d*v+f*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],m=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*d+l*u-c*m,e[t+1]=l*p+h*m+c*d-o*u,e[t+2]=c*p+h*u+o*m-l*d,e[t+3]=h*p-o*d-l*m-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),m=l(n/2),u=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"YXZ":this._x=m*h*d+c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"ZXY":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d-m*u*p;break;case"ZYX":this._x=m*h*d-c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d+m*u*p;break;case"YZX":this._x=m*h*d+c*u*p,this._y=c*u*d+m*h*p,this._z=c*h*p-m*u*d,this._w=c*h*d-m*u*p;break;case"XZY":this._x=m*h*d-c*u*p,this._y=c*u*d-m*h*p,this._z=c*h*p+m*u*d,this._w=c*h*d+m*u*p;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],m=n+o+d;if(m>0){let u=.5/Math.sqrt(m+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-i)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Y(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sa.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sa.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this.z=Y(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this.z=Y(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kr.copy(this).projectOnVector(e),this.sub(kr)}reflect(e){return this.sub(kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Y(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kr=new y,Sa=new je,X=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],m=n[2],u=n[5],p=n[8],f=i[0],g=i[3],v=i[6],_=i[1],x=i[4],M=i[7],b=i[2],S=i[5],w=i[8];return r[0]=a*f+o*_+l*b,r[3]=a*g+o*x+l*S,r[6]=a*v+o*M+l*w,r[1]=c*f+h*_+d*b,r[4]=c*g+h*x+d*S,r[7]=c*v+h*M+d*w,r[2]=m*f+u*_+p*b,r[5]=m*g+u*x+p*S,r[8]=m*v+u*M+p*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,m=o*l-h*r,u=c*r-a*l,p=t*d+n*m+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let f=1/p;return e[0]=d*f,e[1]=(i*c-h*n)*f,e[2]=(o*n-i*a)*f,e[3]=m*f,e[4]=(h*t-i*l)*f,e[5]=(i*r-o*t)*f,e[6]=u*f,e[7]=(n*l-c*t)*f,e[8]=(a*t-n*r)*f,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gr.makeScale(e,t)),this}rotate(e){return this.premultiply(Gr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gr=new X,wa=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ta=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rl(){let s={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===Ei&&(i.r=lt(i.r),i.g=lt(i.g),i.b=lt(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ei&&(i.r=tn(i.r),i.g=tn(i.g),i.b=tn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?xs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return bs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return bs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_s]:{primaries:e,whitePoint:n,transfer:xs,toXYZ:wa,fromXYZ:Ta,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:e,whitePoint:n,transfer:Ei,toXYZ:wa,fromXYZ:Ta,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}var Ne=rl();function lt(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function tn(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Xt,Ii=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xt===void 0&&(Xt=Ms("canvas")),Xt.width=e.width,Xt.height=e.height;let i=Xt.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*lt(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*lt(t[n]/255)):t[n]=lt(t[n]);return{data:t,width:e.width,height:e.height}}return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sl=0,En=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sl++}),this.uuid=an(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Hr(i[a].image)):r.push(Hr(i[a]))}else r=Hr(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ii.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var al=0,Wr=new y,Xe=class s extends Nt{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:al++}),this.uuid=an(),this.name="",this.source=new En(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new C(0,0),this.repeat=new C(1,1),this.center=new C(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wr).x}get height(){return this.source.getSize(Wr).y}get depth(){return this.source.getSize(Wr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:ce(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ns)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case Sn:e.x=e.x<0?0:1;break;case ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case Sn:e.y=e.y<0?0:1;break;case ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xe.DEFAULT_IMAGE=null,Xe.DEFAULT_MAPPING=Ns,Xe.DEFAULT_ANISOTROPY=1;var wt=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],m=l[1],u=l[5],p=l[9],f=l[2],g=l[6],v=l[10];if(Math.abs(h-m)<.01&&Math.abs(d-f)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+m)<.1&&Math.abs(d+f)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(u+1)/2,b=(v+1)/2,S=(h+m)/4,w=(d+f)/4,E=(p+g)/4;return x>M&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=w/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=E/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=w/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(d-f)*(d-f)+(m-h)*(m-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-f)/_,this.z=(m-h)/_,this.w=Math.acos((c+u+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Y(this.x,e.x,t.x),this.y=Y(this.y,e.y,t.y),this.z=Y(this.z,e.z,t.z),this.w=Y(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Y(this.x,e,t),this.y=Y(this.y,e,t),this.z=Y(this.z,e,t),this.w=Y(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Y(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Pi=class extends Xe{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Li=class extends Xe{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qe=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ge.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ge.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ge.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ge):Ge.fromBufferAttribute(r,a),Ge.applyMatrix4(e.matrixWorld),this.expandByPoint(Ge);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ti.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ti.copy(n.boundingBox)),ti.applyMatrix4(e.matrixWorld),this.union(ti)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ge),Ge.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gn),ni.subVectors(this.max,gn),jt.subVectors(e.a,gn),qt.subVectors(e.b,gn),Yt.subVectors(e.c,gn),vt.subVectors(qt,jt),_t.subVectors(Yt,qt),It.subVectors(jt,Yt);let t=[0,-vt.z,vt.y,0,-_t.z,_t.y,0,-It.z,It.y,vt.z,0,-vt.x,_t.z,0,-_t.x,It.z,0,-It.x,-vt.y,vt.x,0,-_t.y,_t.x,0,-It.y,It.x,0];return!!Xr(t,jt,qt,Yt,ni)&&(t=[1,0,0,0,1,0,0,0,1],!!Xr(t,jt,qt,Yt,ni)&&(ii.crossVectors(vt,_t),t=[ii.x,ii.y,ii.z],Xr(t,jt,qt,Yt,ni)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ge).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ge).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tt=[new y,new y,new y,new y,new y,new y,new y,new y],Ge=new y,ti=new qe,jt=new y,qt=new y,Yt=new y,vt=new y,_t=new y,It=new y,gn=new y,ni=new y,ii=new y,Pt=new y;function Xr(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Pt.fromArray(s,r);let o=i.x*Math.abs(Pt.x)+i.y*Math.abs(Pt.y)+i.z*Math.abs(Pt.z),l=e.dot(Pt),c=t.dot(Pt),h=n.dot(Pt);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ol=new qe,vn=new y,jr=new y,Ye=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ol.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vn.subVectors(e,this.center);let t=vn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(vn,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vn.copy(e.center).add(jr)),this.expandByPoint(vn.copy(e.center).sub(jr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nt=new y,qr=new y,ri=new y,xt=new y,Yr=new y,si=new y,Zr=new y,Ft=class{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nt.copy(this.origin).addScaledVector(this.direction,t),nt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){qr.copy(e).add(t).multiplyScalar(.5),ri.copy(t).sub(e).normalize(),xt.copy(this.origin).sub(qr);let r=.5*e.distanceTo(t),a=-this.direction.dot(ri),o=xt.dot(this.direction),l=-xt.dot(ri),c=xt.lengthSq(),h=Math.abs(1-a*a),d,m,u,p;if(h>0)if(d=a*l-o,m=a*o-l,p=r*h,d>=0)if(m>=-p)if(m<=p){let f=1/h;d*=f,m*=f,u=d*(d+a*m+2*o)+m*(a*d+m+2*l)+c}else m=r,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m=-r,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;else m<=-p?(d=Math.max(0,-(-a*r+o)),m=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+m*(m+2*l)+c):m<=p?(d=0,m=Math.min(Math.max(-r,-l),r),u=m*(m+2*l)+c):(d=Math.max(0,-(a*r+o)),m=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+m*(m+2*l)+c);else m=a>0?-r:r,d=Math.max(0,-(a*m+o)),u=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(qr).addScaledVector(ri,m),u}intersectSphere(e,t){nt.subVectors(e.center,this.origin);let n=nt.dot(this.direction),i=nt.dot(nt)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,i=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,i=(e.min.x-m.x)*c),h>=0?(r=(e.min.y-m.y)*h,a=(e.max.y-m.y)*h):(r=(e.max.y-m.y)*h,a=(e.min.y-m.y)*h),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-m.z)*d,l=(e.max.z-m.z)*d):(o=(e.max.z-m.z)*d,l=(e.min.z-m.z)*d),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,nt)!==null}intersectTriangle(e,t,n,i,r){Yr.subVectors(t,e),si.subVectors(n,e),Zr.crossVectors(Yr,si);let a,o=this.direction.dot(Zr);if(o>0){if(i)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}xt.subVectors(this.origin,e);let l=a*this.direction.dot(si.crossVectors(xt,si));if(l<0)return null;let c=a*this.direction.dot(Yr.cross(xt));if(c<0||l+c>o)return null;let h=-a*xt.dot(Zr);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Z=class s{constructor(e,t,n,i,r,a,o,l,c,h,d,m,u,p,f,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,d,m,u,p,f,g)}set(e,t,n,i,r,a,o,l,c,h,d,m,u,p,f,g){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=i,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=m,v[3]=u,v[7]=p,v[11]=f,v[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zt.setFromMatrixColumn(e,0).length(),r=1/Zt.setFromMatrixColumn(e,1).length(),a=1/Zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=a*h,u=a*d,p=o*h,f=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=m-f*c,t[9]=-o*l,t[2]=f-m*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let m=l*h,u=l*d,p=c*h,f=c*d;t[0]=m+f*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=f+m*o,t[10]=a*l}else if(e.order==="ZXY"){let m=l*h,u=l*d,p=c*h,f=c*d;t[0]=m-f*o,t[4]=-a*d,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=f-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let m=a*h,u=a*d,p=o*h,f=o*d;t[0]=l*h,t[4]=p*c-u,t[8]=m*c+f,t[1]=l*d,t[5]=f*c+m,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let m=a*l,u=a*c,p=o*l,f=o*c;t[0]=l*h,t[4]=f-m*d,t[8]=p*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*d+p,t[10]=m-f*d}else if(e.order==="XZY"){let m=a*l,u=a*c,p=o*l,f=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=m*d+f,t[5]=a*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=o*h,t[10]=f*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ll,e,cl)}lookAt(e,t,n){let i=this.elements;return Ce.subVectors(e,t),Ce.lengthSq()===0&&(Ce.z=1),Ce.normalize(),yt.crossVectors(n,Ce),yt.lengthSq()===0&&(Math.abs(n.z)===1?Ce.x+=1e-4:Ce.z+=1e-4,Ce.normalize(),yt.crossVectors(n,Ce)),yt.normalize(),ai.crossVectors(Ce,yt),i[0]=yt.x,i[4]=ai.x,i[8]=Ce.x,i[1]=yt.y,i[5]=ai.y,i[9]=Ce.y,i[2]=yt.z,i[6]=ai.z,i[10]=Ce.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],m=n[9],u=n[13],p=n[2],f=n[6],g=n[10],v=n[14],_=n[3],x=n[7],M=n[11],b=n[15],S=i[0],w=i[4],E=i[8],A=i[12],R=i[1],I=i[5],k=i[9],T=i[13],N=i[2],B=i[6],H=i[10],q=i[14],ee=i[3],$=i[7],z=i[11],te=i[15];return r[0]=a*S+o*R+l*N+c*ee,r[4]=a*w+o*I+l*B+c*$,r[8]=a*E+o*k+l*H+c*z,r[12]=a*A+o*T+l*q+c*te,r[1]=h*S+d*R+m*N+u*ee,r[5]=h*w+d*I+m*B+u*$,r[9]=h*E+d*k+m*H+u*z,r[13]=h*A+d*T+m*q+u*te,r[2]=p*S+f*R+g*N+v*ee,r[6]=p*w+f*I+g*B+v*$,r[10]=p*E+f*k+g*H+v*z,r[14]=p*A+f*T+g*q+v*te,r[3]=_*S+x*R+M*N+b*ee,r[7]=_*w+x*I+M*B+b*$,r[11]=_*E+x*k+M*H+b*z,r[15]=_*A+x*T+M*q+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],m=e[10],u=e[14];return e[3]*(+r*l*d-i*c*d-r*o*m+n*c*m+i*o*u-n*l*u)+e[7]*(+t*l*u-t*c*m+r*a*m-i*a*u+i*c*h-r*l*h)+e[11]*(+t*c*d-t*o*u-r*a*d+n*a*u+r*o*h-n*c*h)+e[15]*(-i*o*h-t*l*d+t*o*m+i*a*d-n*a*m+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],m=e[10],u=e[11],p=e[12],f=e[13],g=e[14],v=e[15],_=d*g*c-f*m*c+f*l*u-o*g*u-d*l*v+o*m*v,x=p*m*c-h*g*c-p*l*u+a*g*u+h*l*v-a*m*v,M=h*f*c-p*d*c+p*o*u-a*f*u-h*o*v+a*d*v,b=p*d*l-h*f*l-p*o*m+a*f*m+h*o*g-a*d*g,S=t*_+n*x+i*M+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=_*w,e[1]=(f*m*r-d*g*r-f*i*u+n*g*u+d*i*v-n*m*v)*w,e[2]=(o*g*r-f*l*r+f*i*c-n*g*c-o*i*v+n*l*v)*w,e[3]=(d*l*r-o*m*r-d*i*c+n*m*c+o*i*u-n*l*u)*w,e[4]=x*w,e[5]=(h*g*r-p*m*r+p*i*u-t*g*u-h*i*v+t*m*v)*w,e[6]=(p*l*r-a*g*r-p*i*c+t*g*c+a*i*v-t*l*v)*w,e[7]=(a*m*r-h*l*r+h*i*c-t*m*c-a*i*u+t*l*u)*w,e[8]=M*w,e[9]=(p*d*r-h*f*r-p*n*u+t*f*u+h*n*v-t*d*v)*w,e[10]=(a*f*r-p*o*r+p*n*c-t*f*c-a*n*v+t*o*v)*w,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*u-t*o*u)*w,e[12]=b*w,e[13]=(h*f*i-p*d*i+p*n*m-t*f*m-h*n*g+t*d*g)*w,e[14]=(p*o*i-a*f*i-p*n*l+t*f*l+a*n*g-t*o*g)*w,e[15]=(a*d*i-h*o*i+h*n*l-t*d*l-a*n*m+t*o*m)*w,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,m=r*c,u=r*h,p=r*d,f=a*h,g=a*d,v=o*d,_=l*c,x=l*h,M=l*d,b=n.x,S=n.y,w=n.z;return i[0]=(1-(f+v))*b,i[1]=(u+M)*b,i[2]=(p-x)*b,i[3]=0,i[4]=(u-M)*S,i[5]=(1-(m+v))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(p+x)*w,i[9]=(g-_)*w,i[10]=(1-(m+f))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Zt.set(i[0],i[1],i[2]).length(),a=Zt.set(i[4],i[5],i[6]).length(),o=Zt.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],He.copy(this);let l=1/r,c=1/a,h=1/o;return He.elements[0]*=l,He.elements[1]*=l,He.elements[2]*=l,He.elements[4]*=c,He.elements[5]*=c,He.elements[6]*=c,He.elements[8]*=h,He.elements[9]*=h,He.elements[10]*=h,t.setFromRotationMatrix(He),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),m=(t+e)/(t-e),u=(n+i)/(n-i),p,f;if(l)p=r/(a-r),f=a*r/(a-r);else if(o===nn)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==Ci)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),f=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),m=-(t+e)/(t-e),u=-(n+i)/(n-i),p,f;if(l)p=1/(a-r),f=a/(a-r);else if(o===nn)p=-2/(a-r),f=-(a+r)/(a-r);else{if(o!==Ci)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(a-r),f=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zt=new y,He=new Z,ll=new y(0,0,0),cl=new y(1,1,1),yt=new y,ai=new y,Ce=new y,Ea=new Z,Aa=new je,Tt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],m=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(Y(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Y(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Y(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Y(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Y(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Y(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ea.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ea,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Aa.setFromEuler(this),this.setFromQuaternion(Aa,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tt.DEFAULT_ORDER="XYZ";var Di=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hl=0,Ca=new y,Jt=new je,it=new Z,oi=new y,_n=new y,ul=new y,dl=new je,Ra=new y(1,0,0),Ia=new y(0,1,0),Pa=new y(0,0,1),La={type:"added"},pl={type:"removed"},Kt={type:"childadded",child:null},Jr={type:"childremoved",child:null},ct=class s extends Nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hl++}),this.uuid=an(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new y,t=new Tt,n=new je,i=new y(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Z},normalMatrix:{value:new X}}),this.matrix=new Z,this.matrixWorld=new Z,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Di,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.multiply(Jt),this}rotateOnWorldAxis(e,t){return Jt.setFromAxisAngle(e,t),this.quaternion.premultiply(Jt),this}rotateX(e){return this.rotateOnAxis(Ra,e)}rotateY(e){return this.rotateOnAxis(Ia,e)}rotateZ(e){return this.rotateOnAxis(Pa,e)}translateOnAxis(e,t){return Ca.copy(e).applyQuaternion(this.quaternion),this.position.add(Ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ra,e)}translateY(e){return this.translateOnAxis(Ia,e)}translateZ(e){return this.translateOnAxis(Pa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(it.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oi.copy(e):oi.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?it.lookAt(_n,oi,this.up):it.lookAt(oi,_n,this.up),this.quaternion.setFromRotationMatrix(it),i&&(it.extractRotation(i.matrixWorld),Jt.setFromRotationMatrix(it),this.quaternion.premultiply(Jt.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(se("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(La),Kt.child=e,this.dispatchEvent(Kt),Kt.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pl),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),it.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),it.multiply(e.parent.matrixWorld)),e.applyMatrix4(it),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(La),Kt.child=e,this.dispatchEvent(Kt),Kt.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,ul),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,dl,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),m=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ct.DEFAULT_UP=new y(0,1,0),ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var We=new y,rt=new y,Kr=new y,st=new y,$t=new y,Qt=new y,Da=new y,$r=new y,Qr=new y,es=new y,ts=new wt,ns=new wt,is=new wt,ot=class s{constructor(e=new y,t=new y,n=new y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),We.subVectors(e,t),i.cross(We);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){We.subVectors(i,t),rt.subVectors(n,t),Kr.subVectors(e,t);let a=We.dot(We),o=We.dot(rt),l=We.dot(Kr),c=rt.dot(rt),h=rt.dot(Kr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let m=1/d,u=(c*l-o*h)*m,p=(a*h-o*l)*m;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,st)!==null&&st.x>=0&&st.y>=0&&st.x+st.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,st)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,st.x),l.addScaledVector(a,st.y),l.addScaledVector(o,st.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return ts.setScalar(0),ns.setScalar(0),is.setScalar(0),ts.fromBufferAttribute(e,t),ns.fromBufferAttribute(e,n),is.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(ts,r.x),a.addScaledVector(ns,r.y),a.addScaledVector(is,r.z),a}static isFrontFacing(e,t,n,i){return We.subVectors(n,t),rt.subVectors(e,t),We.cross(rt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return We.subVectors(this.c,this.b),rt.subVectors(this.a,this.b),.5*We.cross(rt).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;$t.subVectors(i,n),Qt.subVectors(r,n),$r.subVectors(e,n);let l=$t.dot($r),c=Qt.dot($r);if(l<=0&&c<=0)return t.copy(n);Qr.subVectors(e,i);let h=$t.dot(Qr),d=Qt.dot(Qr);if(h>=0&&d<=h)return t.copy(i);let m=l*d-h*c;if(m<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector($t,a);es.subVectors(e,r);let u=$t.dot(es),p=Qt.dot(es);if(p>=0&&u<=p)return t.copy(r);let f=u*c-l*p;if(f<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Qt,o);let g=h*p-u*d;if(g<=0&&d-h>=0&&u-p>=0)return Da.subVectors(r,i),o=(d-h)/(d-h+(u-p)),t.copy(i).addScaledVector(Da,o);let v=1/(g+f+m);return a=f*v,o=m*v,t.copy(n).addScaledVector($t,a).addScaledVector(Qt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ja={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mt={h:0,s:0,l:0},li={h:0,s:0,l:0};function rs(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ne.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ne.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ne.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ne.workingColorSpace){if(e=il(e,1),t=Y(t,0,1),n=Y(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rs(a,r,e+1/3),this.g=rs(a,r,e),this.b=rs(a,r,e-1/3)}return Ne.colorSpaceToWorking(this,i),this}setStyle(e,t=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ce("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fe){let n=ja[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lt(e.r),this.g=lt(e.g),this.b=lt(e.b),this}copyLinearToSRGB(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fe){return Ne.workingToColorSpace(Se.copy(this),e),65536*Math.round(Y(255*Se.r,0,255))+256*Math.round(Y(255*Se.g,0,255))+Math.round(Y(255*Se.b,0,255))}getHexString(e=Fe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ne.workingColorSpace){Ne.workingToColorSpace(Se.copy(this),t);let n=Se.r,i=Se.g,r=Se.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ne.workingColorSpace){return Ne.workingToColorSpace(Se.copy(this),t),e.r=Se.r,e.g=Se.g,e.b=Se.b,e}getStyle(e=Fe){Ne.workingToColorSpace(Se.copy(this),e);let t=Se.r,n=Se.g,i=Se.b;return e!==Fe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Mt),this.setHSL(Mt.h+e,Mt.s+t,Mt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mt),e.getHSL(li);let n=Vr(Mt.h,li.h,t),i=Vr(Mt.s,li.s,t),r=Vr(Mt.l,li.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new ae;ae.NAMES=ja;var ml=0,Ui=class extends Nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ml++}),this.uuid=an(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ut,this.stencilZFail=Ut,this.stencilZPass=Ut,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ce(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:ce(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ut&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ut&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ut&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ch=fl();function fl(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}var ge=new y,ci=new C,gl=0,ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gl++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ys,this.updateRanges=[],this.gpuType=Ha,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ci.fromBufferAttribute(this,t),ci.applyMatrix3(e),this.setXY(t,ci.x,ci.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ge.fromBufferAttribute(this,t),ge.applyMatrix3(e),this.setXYZ(t,ge.x,ge.y,ge.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ge.fromBufferAttribute(this,t),ge.applyMatrix4(e),this.setXYZ(t,ge.x,ge.y,ge.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ge.fromBufferAttribute(this,t),ge.applyNormalMatrix(e),this.setXYZ(t,ge.x,ge.y,ge.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ge.fromBufferAttribute(this,t),ge.transformDirection(e),this.setXYZ(t,ge.x,ge.y,ge.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ee(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ee(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ee(t,this.array),n=Ee(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ee(t,this.array),n=Ee(n,this.array),i=Ee(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ee(t,this.array),n=Ee(n,this.array),i=Ee(i,this.array),r=Ee(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ys&&(e.usage=this.usage),e}};var Fi=class extends ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oi=class extends ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var G=class extends ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},vl=0,Ue=new Z,ss=new ct,en=new y,Re=new qe,xn=new qe,Me=new y,ve=class s extends Nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vl++}),this.uuid=an(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xa(e)?Oi:Fi)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new X().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ue.makeRotationFromQuaternion(e),this.applyMatrix4(Ue),this}rotateX(e){return Ue.makeRotationX(e),this.applyMatrix4(Ue),this}rotateY(e){return Ue.makeRotationY(e),this.applyMatrix4(Ue),this}rotateZ(e){return Ue.makeRotationZ(e),this.applyMatrix4(Ue),this}translate(e,t,n){return Ue.makeTranslation(e,t,n),this.applyMatrix4(Ue),this}scale(e,t,n){return Ue.makeScale(e,t,n),this.applyMatrix4(Ue),this}lookAt(e){return ss.lookAt(e),ss.updateMatrix(),this.applyMatrix4(ss.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(en).negate(),this.translate(en.x,en.y,en.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new G(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Re.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Re.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Re.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Re.min),this.boundingBox.expandByPoint(Re.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ye);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new y,1/0);if(e){let n=this.boundingSphere.center;if(Re.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xn.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Re.min,xn.min),Re.expandByPoint(Me),Me.addVectors(Re.max,xn.max),Re.expandByPoint(Me)):(Re.expandByPoint(xn.min),Re.expandByPoint(xn.max))}Re.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Me.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Me));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Me.fromBufferAttribute(o,c),l&&(en.fromBufferAttribute(e,c),Me.add(en)),i=Math.max(i,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new y,l[E]=new y;let c=new y,h=new y,d=new y,m=new C,u=new C,p=new C,f=new y,g=new y;function v(E,A,R){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),m.fromBufferAttribute(r,E),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),h.sub(c),d.sub(c),u.sub(m),p.sub(m);let I=1/(u.x*p.y-p.x*u.y);isFinite(I)&&(f.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(I),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(I),o[E].add(f),o[A].add(f),o[R].add(f),l[E].add(g),l[A].add(g),l[R].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,A=_.length;E<A;++E){let R=_[E],I=R.start;for(let k=I,T=I+R.count;k<T;k+=3)v(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new y,M=new y,b=new y,S=new y;function w(E){b.fromBufferAttribute(i,E),S.copy(b);let A=o[E];x.copy(A),x.sub(b.multiplyScalar(b.dot(A))).normalize(),M.crossVectors(S,A);let R=M.dot(l[E])<0?-1:1;a.setXYZW(E,x.x,x.y,x.z,R)}for(let E=0,A=_.length;E<A;++E){let R=_[E],I=R.start;for(let k=I,T=I+R.count;k<T;k+=3)w(e.getX(k+0)),w(e.getX(k+1)),w(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ht(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let m=0,u=n.count;m<u;m++)n.setXYZ(m,0,0,0);let i=new y,r=new y,a=new y,o=new y,l=new y,c=new y,h=new y,d=new y;if(e)for(let m=0,u=e.count;m<u;m+=3){let p=e.getX(m+0),f=e.getX(m+1),g=e.getX(m+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,f),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,f),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,u=t.count;m<u;m+=3)i.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Me.fromBufferAttribute(e,t),Me.normalize(),e.setXYZ(t,Me.x,Me.y,Me.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,m=new c.constructor(l.length*h),u=0,p=0;for(let f=0,g=l.length;f<g;f++){u=o.isInterleavedBufferAttribute?l[f]*o.data.stride+o.offset:l[f]*h;for(let v=0;v<h;v++)m[p++]=c[u++]}return new ht(m,h,d)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let m=e(c[h],n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,m=c.length;d<m;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let m=0,u=d.length;m<u;m++)h.push(d[m].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ua=new Z,Lt=new Ft,hi=new Ye,Na=new y,ui=new y,di=new y,pi=new y,as=new y,mi=new y,Fa=new y,fi=new y,An=class extends ct{constructor(e=new ve,t=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){mi.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(as.fromBufferAttribute(d,e),a?mi.addScaledVector(as,h):mi.addScaledVector(as.sub(t),h))}t.add(mi)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(r),Lt.copy(e.ray).recast(e.near),hi.containsPoint(Lt.origin)===!1&&(Lt.intersectSphere(hi,Na)===null||Lt.origin.distanceToSquared(Na)>(e.far-e.near)**2))return;Ua.copy(r).invert(),Lt.copy(e.ray).applyMatrix4(Ua),n.boundingBox!==null&&Lt.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Lt)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,m=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,f=m.length;p<f;p++){let g=m[p],v=a[g.materialIndex];for(let _=Math.max(g.start,u.start),x=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));_<x;_+=3)i=gi(this,v,e,n,c,h,d,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let p=Math.max(0,u.start),f=Math.min(o.count,u.start+u.count);p<f;p+=3)i=gi(this,a,e,n,c,h,d,o.getX(p),o.getX(p+1),o.getX(p+2)),i&&(i.faceIndex=Math.floor(p/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let p=0,f=m.length;p<f;p++){let g=m[p],v=a[g.materialIndex];for(let _=Math.max(g.start,u.start),x=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));_<x;_+=3)i=gi(this,v,e,n,c,h,d,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let p=Math.max(0,u.start),f=Math.min(l.count,u.start+u.count);p<f;p+=3)i=gi(this,a,e,n,c,h,d,p,p+1,p+2),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}};function gi(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,ui),s.getVertexPosition(l,di),s.getVertexPosition(c,pi);let h=(function(d,m,u,p,f,g,v,_){let x;if(x=m.side===1?p.intersectTriangle(v,g,f,!0,_):p.intersectTriangle(f,g,v,m.side===0,_),x===null)return null;fi.copy(_),fi.applyMatrix4(d.matrixWorld);let M=u.ray.origin.distanceTo(fi);return M<u.near||M>u.far?null:{distance:M,point:fi.clone(),object:d}})(s,e,t,n,ui,di,pi,Fa);if(h){let d=new y;ot.getBarycoord(Fa,ui,di,pi,d),i&&(h.uv=ot.getInterpolatedAttribute(i,o,l,c,d,new C)),r&&(h.uv1=ot.getInterpolatedAttribute(r,o,l,c,d,new C)),a&&(h.normal=ot.getInterpolatedAttribute(a,o,l,c,d,new y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new y,materialIndex:0};ot.getNormal(ui,di,pi,m.normal),h.face=m,h.barycoord=d}return h}var Bi=class s extends ve{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],m=0,u=0;function p(f,g,v,_,x,M,b,S,w,E,A){let R=M/w,I=b/E,k=M/2,T=b/2,N=S/2,B=w+1,H=E+1,q=0,ee=0,$=new y;for(let z=0;z<H;z++){let te=z*I-T;for(let ue=0;ue<B;ue++){let Ke=ue*R-k;$[f]=Ke*_,$[g]=te*x,$[v]=N,c.push($.x,$.y,$.z),$[f]=0,$[g]=0,$[v]=S>0?1:-1,h.push($.x,$.y,$.z),d.push(ue/w),d.push(1-z/E),q+=1}}for(let z=0;z<E;z++)for(let te=0;te<w;te++){let ue=m+te+B*z,Ke=m+te+B*(z+1),Zn=m+(te+1)+B*(z+1),un=m+(te+1)+B*z;l.push(ue,Ke,un),l.push(Ke,Zn,un),ee+=6}o.addGroup(u,ee,A),u+=ee,m+=q}p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new G(c,3)),this.setAttribute("normal",new G(h,3)),this.setAttribute("uv",new G(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qa(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function we(s){let e={};for(let t=0;t<s.length;t++){let n=qa(s[t]);for(let i in n)e[i]=n[i]}return e}var Cn=class extends ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Z,this.projectionMatrix=new Z,this.projectionMatrixInverse=new Z,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hh=new y,uh=new C,dh=new C;var zi=class extends Xe{constructor(e=[],t=301,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ph=new y;var mh=new y,fh=new y,gh=new y,vh=new C,_h=new C,xh=new Z,yh=new y,Mh=new y,bh=new y,Sh=new C,wh=new C,Th=new C;var Eh=new y,Ah=new y;var Ch=new y,Rh=new wt,Ih=new wt,Ph=new y,Lh=new Z,Dh=new y,Uh=new Ye,Nh=new Z,Fh=new Ft;var Oh=new Z,Bh=new Z;var zh=new Z,Vh=new Z;var kh=new qe,Gh=new Z,Hh=new An,Wh=new Ye;var os=new y,_l=new y,xl=new X,at=class{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=os.subVectors(n,t).cross(_l.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(os),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xl.getNormalMatrix(e),i=this.coplanarPoint(os).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dt=new Ye,yl=new C(.5,.5),vi=new y,Rn=class{constructor(e=new at,t=new at,n=new at,i=new at,r=new at,a=new at){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],m=r[6],u=r[7],p=r[8],f=r[9],g=r[10],v=r[11],_=r[12],x=r[13],M=r[14],b=r[15];if(i[0].setComponents(c-a,u-h,v-p,b-_).normalize(),i[1].setComponents(c+a,u+h,v+p,b+_).normalize(),i[2].setComponents(c+o,u+d,v+f,b+x).normalize(),i[3].setComponents(c-o,u-d,v-f,b-x).normalize(),n)i[4].setComponents(l,m,g,M).normalize(),i[5].setComponents(c-l,u-m,v-g,b-M).normalize();else if(i[4].setComponents(c-l,u-m,v-g,b-M).normalize(),t===nn)i[5].setComponents(c+l,u+m,v+g,b+M).normalize();else{if(t!==Ci)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,m,g,M).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dt.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dt.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dt)}intersectsSprite(e){Dt.center.set(0,0,0);let t=yl.distanceTo(e.center);return Dt.radius=.7071067811865476+t,Dt.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dt)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vi.x=i.normal.x>0?e.max.x:e.min.x,vi.y=i.normal.y>0?e.max.y:e.min.y,vi.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ze=new Z,Je=new Rn,Vi=class s{constructor(){this.coordinateSystem=nn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ze.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Je.setFromProjectionMatrix(Ze,i.coordinateSystem,i.reversedDepth),Je.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ze.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Je.setFromProjectionMatrix(Ze,i.coordinateSystem,i.reversedDepth),Je.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ze.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Je.setFromProjectionMatrix(Ze,i.coordinateSystem,i.reversedDepth),Je.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ze.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Je.setFromProjectionMatrix(Ze,i.coordinateSystem,i.reversedDepth),Je.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ze.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Je.setFromProjectionMatrix(Ze,i.coordinateSystem,i.reversedDepth),Je.containsPoint(e))return!0}return!1}clone(){return new s}};var Ss=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Xh=new Z,jh=new ae(1,1,1),qh=new Rn,Yh=new Vi,Zh=new qe,Jh=new Ye,Kh=new y,$h=new y,Qh=new y,eu=new Ss,tu=new An;var nu=new y,iu=new y,ru=new Z,su=new Ft,au=new Ye,ou=new y,lu=new y;var cu=new y,hu=new y;var uu=new Z,du=new Ft,pu=new Ye,mu=new y;var ki=class extends Xe{constructor(e,t,n=1014,i,r,a,o=1003,l=1003,c,h=1026,d=1){if(h!==Wa&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:d},i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new En(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}};var Gi=class s extends ve{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,d=Math.PI/2*e,m=t,u=2*d+m,p=2*n+r,f=i+1,g=new y,v=new y;for(let _=0;_<=p;_++){let x=0,M=0,b=0,S=0;if(_<=n){let A=_/n,R=A*Math.PI/2;M=-h-e*Math.cos(R),b=e*Math.sin(R),S=-e*Math.cos(R),x=A*d}else if(_<=n+r){let A=(_-n)/r;M=A*t-h,b=e,S=0,x=d+A*m}else{let A=(_-n-r)/n,R=A*Math.PI/2;M=h+e*Math.sin(R),b=e*Math.cos(R),S=e*Math.sin(R),x=d+m+A*d}let w=Math.max(0,Math.min(1,x/u)),E=0;_===0?E=.5/i:_===p&&(E=-.5/i);for(let A=0;A<=i;A++){let R=A/i,I=R*Math.PI*2,k=Math.sin(I),T=Math.cos(I);v.x=-b*T,v.y=M,v.z=b*k,o.push(v.x,v.y,v.z),g.set(-b*T,S,b*k),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+E,w)}if(_>0){let A=(_-1)*f;for(let R=0;R<i;R++){let I=A+R,k=A+R+1,T=_*f+R,N=_*f+R+1;a.push(I,k,T),a.push(k,N,T)}}}this.setIndex(a),this.setAttribute("position",new G(o,3)),this.setAttribute("normal",new G(l,3)),this.setAttribute("uv",new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hi=class s extends ve{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new y,h=new C;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let u=n+d/t*i;c.x=e*Math.cos(u),c.y=e*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[m]/e+1)/2,h.y=(a[m+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new G(a,3)),this.setAttribute("normal",new G(o,3)),this.setAttribute("uv",new G(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},In=class s extends ve{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],m=[],u=[],p=0,f=[],g=n/2,v=0;function _(x){let M=p,b=new C,S=new y,w=0,E=x===!0?e:t,A=x===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,g*A,0),m.push(0,A,0),u.push(.5,.5),p++;let R=p;for(let I=0;I<=i;I++){let k=I/i*l+o,T=Math.cos(k),N=Math.sin(k);S.x=E*N,S.y=g*A,S.z=E*T,d.push(S.x,S.y,S.z),m.push(0,A,0),b.x=.5*T+.5,b.y=.5*N*A+.5,u.push(b.x,b.y),p++}for(let I=0;I<i;I++){let k=M+I,T=R+I;x===!0?h.push(T,T+1,k):h.push(T+1,T,k),w+=3}c.addGroup(v,w,x===!0?1:2),v+=w}(function(){let x=new y,M=new y,b=0,S=(t-e)/n;for(let w=0;w<=r;w++){let E=[],A=w/r,R=A*(t-e)+e;for(let I=0;I<=i;I++){let k=I/i,T=k*l+o,N=Math.sin(T),B=Math.cos(T);M.x=R*N,M.y=-A*n+g,M.z=R*B,d.push(M.x,M.y,M.z),x.set(N,S,B).normalize(),m.push(x.x,x.y,x.z),u.push(k,1-A),E.push(p++)}f.push(E)}for(let w=0;w<i;w++)for(let E=0;E<r;E++){let A=f[E][w],R=f[E+1][w],I=f[E+1][w+1],k=f[E][w+1];(e>0||E!==0)&&(h.push(A,R,k),b+=3),(t>0||E!==r-1)&&(h.push(R,I,k),b+=3)}c.addGroup(v,b,0),v+=b})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new G(d,3)),this.setAttribute("normal",new G(m,3)),this.setAttribute("uv",new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wi=class s extends In{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Et=class s extends ve{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function o(u,p,f,g){let v=g+1,_=[];for(let x=0;x<=v;x++){_[x]=[];let M=u.clone().lerp(f,x/v),b=p.clone().lerp(f,x/v),S=v-x;for(let w=0;w<=S;w++)_[x][w]=w===0&&x===v?M:M.clone().lerp(b,w/S)}for(let x=0;x<v;x++)for(let M=0;M<2*(v-x)-1;M++){let b=Math.floor(M/2);M%2==0?(l(_[x][b+1]),l(_[x+1][b]),l(_[x][b])):(l(_[x][b+1]),l(_[x+1][b+1]),l(_[x+1][b]))}}function l(u){r.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,g){g<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}function m(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}(function(u){let p=new y,f=new y,g=new y;for(let v=0;v<t.length;v+=3)c(t[v+0],p),c(t[v+1],f),c(t[v+2],g),o(p,f,g,u)})(i),(function(u){let p=new y;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(u),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z})(n),(function(){let u=new y;for(let p=0;p<r.length;p+=3){u.x=r[p+0],u.y=r[p+1],u.z=r[p+2];let f=d(u)/2/Math.PI+.5,g=m(u)/Math.PI+.5;a.push(f,1-g)}(function(){let p=new y,f=new y,g=new y,v=new y,_=new C,x=new C,M=new C;for(let b=0,S=0;b<r.length;b+=9,S+=6){p.set(r[b+0],r[b+1],r[b+2]),f.set(r[b+3],r[b+4],r[b+5]),g.set(r[b+6],r[b+7],r[b+8]),_.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),v.copy(p).add(f).add(g).divideScalar(3);let w=d(v);h(_,S+0,p,w),h(x,S+2,f,w),h(M,S+4,g,w)}})(),(function(){for(let p=0;p<a.length;p+=6){let f=a[p+0],g=a[p+2],v=a[p+4],_=Math.max(f,g,v),x=Math.min(f,g,v);_>.9&&x<.1&&(f<.2&&(a[p+0]+=1),g<.2&&(a[p+2]+=1),v<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new G(r,3)),this.setAttribute("normal",new G(r.slice(),3)),this.setAttribute("uv",new G(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Xi=class s extends Et{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},_i=new y,xi=new y,ls=new y,yi=new ot,ji=class extends ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(tl*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),m={},u=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:f,b:g,c:v}=yi;if(f.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),yi.getNormal(ls),d[0]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,d[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,d[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let _=0;_<3;_++){let x=(_+1)%3,M=d[_],b=d[x],S=yi[h[_]],w=yi[h[x]],E=`${M}_${b}`,A=`${b}_${M}`;A in m&&m[A]?(ls.dot(m[A].normal)<=r&&(u.push(S.x,S.y,S.z),u.push(w.x,w.y,w.z)),m[A]=null):E in m||(m[E]={index0:c[_],index1:c[x],normal:ls.clone()})}}for(let p in m)if(m[p]){let{index0:f,index1:g}=m[p];_i.fromBufferAttribute(o,f),xi.fromBufferAttribute(o,g),u.push(_i.x,_i.y,_i.z),u.push(xi.x,xi.y,xi.z)}this.setAttribute("position",new G(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Pe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(r-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new C:new y);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new y,i=[],r=[],a=[],o=new y,l=new Z;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new y)}r[0]=new y,a[0]=new y;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Y(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(Y(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},rn=class extends Pe{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new C){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,u=c-this.aY;l=m*h-u*d+this.aX,c=m*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qi=class extends rn{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fs(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let m=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+d)+(l-o)/d;m*=h,u*=h,i(a,o,m,u)},calc:function(r){let a=r*r;return s+e*r+t*a+n*(a*r)}}}var Mi=new y,cs=new Fs,hs=new Fs,us=new Fs,Yi=class extends Pe{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new y){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=i[(c-1)%r]:(Mi.subVectors(i[0],i[1]).add(i[0]),o=Mi);let d=i[c%r],m=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(Mi.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Mi),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(m),u),g=Math.pow(m.distanceToSquared(l),u);f<1e-4&&(f=1),p<1e-4&&(p=f),g<1e-4&&(g=f),cs.initNonuniformCatmullRom(o.x,d.x,m.x,l.x,p,f,g),hs.initNonuniformCatmullRom(o.y,d.y,m.y,l.y,p,f,g),us.initNonuniformCatmullRom(o.z,d.z,m.z,l.z,p,f,g)}else this.curveType==="catmullrom"&&(cs.initCatmullRom(o.x,d.x,m.x,l.x,this.tension),hs.initCatmullRom(o.y,d.y,m.y,l.y,this.tension),us.initCatmullRom(o.z,d.z,m.z,l.z,this.tension));return n.set(cs.calc(h),hs.calc(h),us.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new y().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oa(s,e,t,n,i){let r=.5*(n-e),a=.5*(i-t),o=s*s;return(2*t-2*n+r+a)*(s*o)+(-3*t+3*n-2*r-a)*o+r*s+t}function Mn(s,e,t,n){return(function(i,r){let a=1-i;return a*a*r})(s,e)+(function(i,r){return 2*(1-i)*i*r})(s,t)+(function(i,r){return i*i*r})(s,n)}function bn(s,e,t,n,i){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,n)+(function(r,a){return r*r*r*a})(s,i)}var Pn=class extends Pe{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bn(e,i.x,r.x,a.x,o.x),bn(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zi=class extends Pe{constructor(e=new y,t=new y,n=new y,i=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new y){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bn(e,i.x,r.x,a.x,o.x),bn(e,i.y,r.y,a.y,o.y),bn(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ln=class extends Pe{constructor(e=new C,t=new C){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ji=class extends Pe{constructor(e=new y,t=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dn=class extends Pe{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Mn(e,i.x,r.x,a.x),Mn(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Un=class extends Pe{constructor(e=new y,t=new y,n=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new y){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(Mn(e,i.x,r.x,a.x),Mn(e,i.y,r.y,a.y),Mn(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nn=class extends Pe{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new C){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(Oa(o,l.x,c.x,h.x,d.x),Oa(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this}},Ki=Object.freeze({__proto__:null,ArcCurve:qi,CatmullRomCurve3:Yi,CubicBezierCurve:Pn,CubicBezierCurve3:Zi,EllipseCurve:rn,LineCurve:Ln,LineCurve3:Ji,QuadraticBezierCurve:Dn,QuadraticBezierCurve3:Un,SplineCurve:Nn}),$i=class extends Pe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ki[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ki[i.type]().fromJSON(i))}return this}},Fn=class extends $i{constructor(e){super(),this.type="Path",this.currentPoint=new C,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ln(this.currentPoint.clone(),new C(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Dn(this.currentPoint.clone(),new C(e,t),new C(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new Pn(this.currentPoint.clone(),new C(e,t),new C(n,i),new C(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Nn(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new rn(e,t,n,i,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ot=class extends Fn{constructor(e){super(e),this.uuid=an(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Fn().fromJSON(i))}return this}};function Ml(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ba(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=(function(h,d,m,u){let p=[];for(let f=0,g=d.length;f<g;f++){let v=Ba(h,d[f]*u,f<g-1?d[f+1]*u:h.length,u,!1);v===v.next&&(v.steiner=!0),p.push(Rl(v))}p.sort(El);for(let f=0;f<p.length;f++)m=Al(p[f],m);return m})(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,d=l;for(let m=t;m<i;m+=t){let u=s[m],p=s[m+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return On(r,a,t,o,l,c,0),a}function Ba(s,e,t,n,i){let r;if(i===(function(a,o,l,c){let h=0;for(let d=o,m=l-c;d<l;d+=c)h+=(a[m]-a[d])*(a[d+1]+a[m+1]),m=d;return h})(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=za(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=za(a/n|0,s[a],s[a+1],r);return r&&sn(r,r.next)&&(zn(r),r=r.next),r}function Bt(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!sn(n,n.next)&&oe(n.prev,n,n.next)!==0)n=n.next;else{if(zn(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function On(s,e,t,n,i,r,a){if(!s)return;!a&&r&&(function(l,c,h,d){let m=l;do m.z===0&&(m.z=ws(m.x,m.y,c,h,d)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==l);m.prevZ.nextZ=null,m.prevZ=null,(function(u){let p,f=1;do{let g,v=u;u=null;let _=null;for(p=0;v;){p++;let x=v,M=0;for(let S=0;S<f&&(M++,x=x.nextZ,x);S++);let b=f;for(;M>0||b>0&&x;)M!==0&&(b===0||!x||v.z<=x.z)?(g=v,v=v.nextZ,M--):(g=x,x=x.nextZ,b--),_?_.nextZ=g:u=g,g.prevZ=_,_=g;v=x}_.nextZ=null,f*=2}while(p>1)})(m)})(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Sl(s,n,i,r):bl(s))e.push(l.i,s.i,c.i),zn(s),s=c.next,o=c.next;else if((s=c)===o){a?a===1?On(s=wl(Bt(s),e),e,t,n,i,r,2):a===2&&Tl(s,e,t,n,i,r):On(Bt(s),e,t,n,i,r,1);break}}}function bl(s){let e=s.prev,t=s,n=s.next;if(oe(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),d=Math.min(o,l,c),m=Math.max(i,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=m&&p.y>=d&&p.y<=u&&yn(i,o,r,l,a,c,p.x,p.y)&&oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Sl(s,e,t,n){let i=s.prev,r=s,a=s.next;if(oe(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,d=r.y,m=a.y,u=Math.min(o,l,c),p=Math.min(h,d,m),f=Math.max(o,l,c),g=Math.max(h,d,m),v=ws(u,p,e,t,n),_=ws(f,g,e,t,n),x=s.prevZ,M=s.nextZ;for(;x&&x.z>=v&&M&&M.z<=_;){if(x.x>=u&&x.x<=f&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&yn(o,h,l,d,c,m,x.x,x.y)&&oe(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=u&&M.x<=f&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&yn(o,h,l,d,c,m,M.x,M.y)&&oe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=v;){if(x.x>=u&&x.x<=f&&x.y>=p&&x.y<=g&&x!==i&&x!==a&&yn(o,h,l,d,c,m,x.x,x.y)&&oe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=_;){if(M.x>=u&&M.x<=f&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&yn(o,h,l,d,c,m,M.x,M.y)&&oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function wl(s,e){let t=s;do{let n=t.prev,i=t.next.next;!sn(n,i)&&Za(n,t,t.next,i)&&Bn(n,i)&&Bn(i,n)&&(e.push(n.i,t.i,i.i),zn(t),zn(t.next),t=s=i),t=t.next}while(t!==s);return Bt(t)}function Tl(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Il(a,o)){let l=Ja(a,o);return a=Bt(a,a.next),l=Bt(l,l.next),On(a,e,t,n,i,r,0),void On(l,e,t,n,i,r,0)}o=o.next}a=a.next}while(a!==s)}function El(s,e){let t=s.x-e.x;return t===0&&(t=s.y-e.y,t===0)&&(t=(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Al(s,e){let t=(function(i,r){let a=r,o=i.x,l=i.y,c,h=-1/0;if(sn(i,a))return a;do{if(sn(i,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let f=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(f<=o&&f>h&&(h=f,c=a.x<a.next.x?a:a.next,f===o))return c}a=a.next}while(a!==r);if(!c)return null;let d=c,m=c.x,u=c.y,p=1/0;a=c;do{if(o>=a.x&&a.x>=m&&o!==a.x&&Ya(l<u?o:h,l,m,u,l<u?h:o,l,a.x,a.y)){let f=Math.abs(l-a.y)/(o-a.x);Bn(a,i)&&(f<p||f===p&&(a.x>c.x||a.x===c.x&&Cl(c,a)))&&(c=a,p=f)}a=a.next}while(a!==d);return c})(s,e);if(!t)return e;let n=Ja(t,s);return Bt(n,n.next),Bt(t,t.next)}function Cl(s,e){return oe(s.prev,s,e.prev)<0&&oe(e.next,s,s.next)<0}function ws(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Rl(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ya(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function yn(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Ya(s,e,t,n,i,r,a,o)}function Il(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Za(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(s,e)&&(Bn(s,e)&&Bn(e,s)&&(function(t,n){let i=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&a<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(s,e)&&(oe(s.prev,s,e.prev)||oe(s,e.prev,e))||sn(s,e)&&oe(s.prev,s,s.next)>0&&oe(e.prev,e,e.next)>0)}function oe(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function sn(s,e){return s.x===e.x&&s.y===e.y}function Za(s,e,t,n){let i=Si(oe(s,e,t)),r=Si(oe(s,e,n)),a=Si(oe(t,n,s)),o=Si(oe(t,n,e));return i!==r&&a!==o||!(i!==0||!bi(s,t,e))||!(r!==0||!bi(s,n,e))||!(a!==0||!bi(t,s,n))||!(o!==0||!bi(t,e,n))}function bi(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Si(s){return s>0?1:s<0?-1:0}function Bn(s,e){return oe(s.prev,s,s.next)<0?oe(s,e,s.next)>=0&&oe(s,s.prev,e)>=0:oe(s,e,s.prev)<0||oe(s,s.next,e)<0}function Ja(s,e){let t=Ts(s.i,s.x,s.y),n=Ts(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function za(s,e,t,n){let i=Ts(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zn(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ts(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Es=class{static triangulate(e,t,n=2){return Ml(e,t,n)}},Oe=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Va(e),ka(n,e);let a=e.length;t.forEach(Va);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,ka(n,t[l]);let o=Es.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Va(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ka(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Qi=class s extends ve{constructor(e=new Ot([new C(.5,.5),new C(-.5,.5),new C(-.5,-.5),new C(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,f=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Pl,x,M,b,S,w,E=!1;v&&(x=v.getSpacedPoints(h),E=!0,m=!1,M=v.computeFrenetFrames(h,!1),b=new y,S=new y,w=new y),m||(g=0,u=0,p=0,f=0);let A=o.extractPoints(c),R=A.shape,I=A.holes;if(!Oe.isClockWise(R)){R=R.reverse();for(let P=0,U=I.length;P<U;P++){let D=I[P];Oe.isClockWise(D)&&(I[P]=D.reverse())}}function k(P){let U=10000000000000001e-36,D=P[0];for(let O=1;O<=P.length;O++){let F=O%P.length,Q=P[F],J=Q.x-D.x,re=Q.y-D.y,le=J*J+re*re,ye=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(D.x),Math.abs(D.y));le<=U*ye*ye?(P.splice(F,1),O--):D=Q}}k(R),I.forEach(k);let T=I.length,N=R;for(let P=0;P<T;P++){let U=I[P];R=R.concat(U)}function B(P,U,D){return U||se("ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(U,D)}let H=R.length;function q(P,U,D){let O,F,Q,J=P.x-U.x,re=P.y-U.y,le=D.x-P.x,ye=D.y-P.y,ut=J*J+re*re,Cr=J*ye-re*le;if(Math.abs(Cr)>Number.EPSILON){let Be=Math.sqrt(ut),na=Math.sqrt(le*le+ye*ye),ia=U.x-re/Be,ra=U.y+J/Be,sa=((D.x-ye/na-ia)*ye-(D.y+le/na-ra)*le)/(J*ye-re*le);O=ia+J*sa-P.x,F=ra+re*sa-P.y;let aa=O*O+F*F;if(aa<=2)return new C(O,F);Q=Math.sqrt(aa/2)}else{let Be=!1;J>Number.EPSILON?le>Number.EPSILON&&(Be=!0):J<-Number.EPSILON?le<-Number.EPSILON&&(Be=!0):Math.sign(re)===Math.sign(ye)&&(Be=!0),Be?(O=-re,F=J,Q=Math.sqrt(ut)):(O=J,F=re,Q=Math.sqrt(ut/2))}return new C(O/Q,F/Q)}let ee=[];for(let P=0,U=N.length,D=U-1,O=P+1;P<U;P++,D++,O++)D===U&&(D=0),O===U&&(O=0),ee[P]=q(N[P],N[D],N[O]);let $=[],z,te,ue=ee.concat();for(let P=0,U=T;P<U;P++){let D=I[P];z=[];for(let O=0,F=D.length,Q=F-1,J=O+1;O<F;O++,Q++,J++)Q===F&&(Q=0),J===F&&(J=0),z[O]=q(D[O],D[Q],D[J]);$.push(z),ue=ue.concat(z)}if(g===0)te=Oe.triangulateShape(N,I);else{let P=[],U=[];for(let D=0;D<g;D++){let O=D/g,F=u*Math.cos(O*Math.PI/2),Q=p*Math.sin(O*Math.PI/2)+f;for(let J=0,re=N.length;J<re;J++){let le=B(N[J],ee[J],Q);$e(le.x,le.y,-F),O===0&&P.push(le)}for(let J=0,re=T;J<re;J++){let le=I[J];z=$[J];let ye=[];for(let ut=0,Cr=le.length;ut<Cr;ut++){let Be=B(le[ut],z[ut],Q);$e(Be.x,Be.y,-F),O===0&&ye.push(Be)}O===0&&U.push(ye)}}te=Oe.triangulateShape(P,U)}let Ke=te.length,Zn=p+f;for(let P=0;P<H;P++){let U=m?B(R[P],ue[P],Zn):R[P];E?(S.copy(M.normals[0]).multiplyScalar(U.x),b.copy(M.binormals[0]).multiplyScalar(U.y),w.copy(x[0]).add(S).add(b),$e(w.x,w.y,w.z)):$e(U.x,U.y,0)}for(let P=1;P<=h;P++)for(let U=0;U<H;U++){let D=m?B(R[U],ue[U],Zn):R[U];E?(S.copy(M.normals[P]).multiplyScalar(D.x),b.copy(M.binormals[P]).multiplyScalar(D.y),w.copy(x[P]).add(S).add(b),$e(w.x,w.y,w.z)):$e(D.x,D.y,d/h*P)}for(let P=g-1;P>=0;P--){let U=P/g,D=u*Math.cos(U*Math.PI/2),O=p*Math.sin(U*Math.PI/2)+f;for(let F=0,Q=N.length;F<Q;F++){let J=B(N[F],ee[F],O);$e(J.x,J.y,d+D)}for(let F=0,Q=I.length;F<Q;F++){let J=I[F];z=$[F];for(let re=0,le=J.length;re<le;re++){let ye=B(J[re],z[re],O);E?$e(ye.x,ye.y+x[h-1].y,x[h-1].x+D):$e(ye.x,ye.y,d+D)}}}function un(P,U){let D=P.length;for(;--D>=0;){let O=D,F=D-1;F<0&&(F=P.length-1);for(let Q=0,J=h+2*g;Q<J;Q++){let re=H*Q,le=H*(Q+1);Xo(U+O+re,U+F+re,U+F+le,U+O+le)}}}function $e(P,U,D){l.push(P),l.push(U),l.push(D)}function Jn(P,U,D){Qe(P),Qe(U),Qe(D);let O=i.length/3,F=_.generateTopUV(n,i,O-3,O-2,O-1);et(F[0]),et(F[1]),et(F[2])}function Xo(P,U,D,O){Qe(P),Qe(U),Qe(O),Qe(U),Qe(D),Qe(O);let F=i.length/3,Q=_.generateSideWallUV(n,i,F-6,F-3,F-2,F-1);et(Q[0]),et(Q[1]),et(Q[3]),et(Q[1]),et(Q[2]),et(Q[3])}function Qe(P){i.push(l[3*P+0]),i.push(l[3*P+1]),i.push(l[3*P+2])}function et(P){r.push(P.x),r.push(P.y)}(function(){let P=i.length/3;if(m){let U=0,D=H*U;for(let O=0;O<Ke;O++){let F=te[O];Jn(F[2]+D,F[1]+D,F[0]+D)}U=h+2*g,D=H*U;for(let O=0;O<Ke;O++){let F=te[O];Jn(F[0]+D,F[1]+D,F[2]+D)}}else{for(let U=0;U<Ke;U++){let D=te[U];Jn(D[2],D[1],D[0])}for(let U=0;U<Ke;U++){let D=te[U];Jn(D[0]+H*h,D[1]+H*h,D[2]+H*h)}}n.addGroup(P,i.length/3-P,0)})(),(function(){let P=i.length/3,U=0;un(N,U),U+=N.length;for(let D=0,O=I.length;D<O;D++){let F=I[D];un(F,U),U+=F.length}n.addGroup(P,i.length/3-P,1)})()}this.setAttribute("position",new G(i,3)),this.setAttribute("uv",new G(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ki[i.type]().fromJSON(i)),new s(n,e.options)}},Pl={generateTopUV:function(s,e,t,n,i){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new C(r,a),new C(o,l),new C(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],d=e[3*n+2],m=e[3*i],u=e[3*i+1],p=e[3*i+2],f=e[3*r],g=e[3*r+1],v=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new C(a,1-l),new C(c,1-d),new C(m,1-p),new C(f,1-v)]:[new C(o,1-l),new C(h,1-d),new C(u,1-p),new C(g,1-v)]}},er=class s extends Et{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},tr=class s extends ve{constructor(e=[new C(0,-.5),new C(.5,0),new C(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Y(i,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new y,m=new C,u=new y,p=new y,f=new y,g=0,v=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,u.x=1*v,u.y=-g,u.z=0*v,f.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:l.push(f.x,f.y,f.z);break;default:g=e[_+1].x-e[_].x,v=e[_+1].y-e[_].y,u.x=1*v,u.y=-g,u.z=0*v,p.copy(u),u.x+=f.x,u.y+=f.y,u.z+=f.z,u.normalize(),l.push(u.x,u.y,u.z),f.copy(p)}for(let _=0;_<=t;_++){let x=n+_*h*i,M=Math.sin(x),b=Math.cos(x);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*M,d.y=e[S].y,d.z=e[S].x*b,a.push(d.x,d.y,d.z),m.x=_/t,m.y=S/(e.length-1),o.push(m.x,m.y);let w=l[3*S+0]*M,E=l[3*S+1],A=l[3*S+0]*b;c.push(w,E,A)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let M=x+_*e.length,b=M,S=M+e.length,w=M+e.length+1,E=M+1;r.push(b,S,E),r.push(w,E,S)}this.setIndex(r),this.setAttribute("position",new G(a,3)),this.setAttribute("uv",new G(o,2)),this.setAttribute("normal",new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},nr=class s extends Et{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ir=class s extends ve{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=e/o,m=t/l,u=[],p=[],f=[],g=[];for(let v=0;v<h;v++){let _=v*m-a;for(let x=0;x<c;x++){let M=x*d-r;p.push(M,-_,0),f.push(0,0,1),g.push(x/o),g.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<o;_++){let x=_+c*v,M=_+c*(v+1),b=_+1+c*(v+1),S=_+1+c*v;u.push(x,M,S),u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new G(p,3)),this.setAttribute("normal",new G(f,3)),this.setAttribute("uv",new G(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},rr=class s extends ve{constructor(e=.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],d=e,m=(t-e)/(i=Math.max(1,i)),u=new y,p=new C;for(let f=0;f<=i;f++){for(let g=0;g<=n;g++){let v=r+g/n*a;u.x=d*Math.cos(v),u.y=d*Math.sin(v),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/t+1)/2,p.y=(u.y/t+1)/2,h.push(p.x,p.y)}d+=m}for(let f=0;f<i;f++){let g=f*(n+1);for(let v=0;v<n;v++){let _=v+g,x=_,M=_+n+1,b=_+n+2,S=_+1;o.push(x,M,S),o.push(M,b,S)}}this.setIndex(o),this.setAttribute("position",new G(l,3)),this.setAttribute("normal",new G(c,3)),this.setAttribute("uv",new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sr=class s extends ve{constructor(e=new Ot([new C(0,.5),new C(-.5,-.5),new C(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=i.length/3,m=h.extractPoints(t),u=m.shape,p=m.holes;Oe.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,v=p.length;g<v;g++){let _=p[g];Oe.isClockWise(_)===!0&&(p[g]=_.reverse())}let f=Oe.triangulateShape(u,p);for(let g=0,v=p.length;g<v;g++){let _=p[g];u=u.concat(_)}for(let g=0,v=u.length;g<v;g++){let _=u[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,v=f.length;g<v;g++){let _=f[g],x=_[0]+d,M=_[1]+d,b=_[2]+d;n.push(x,M,b),l+=3}}this.setIndex(n),this.setAttribute("position",new G(i,3)),this.setAttribute("normal",new G(r,3)),this.setAttribute("uv",new G(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}},ar=class s extends ve{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new y,m=new y,u=[],p=[],f=[],g=[];for(let v=0;v<=n;v++){let _=[],x=v/n,M=0;v===0&&a===0?M=.5/t:v===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){let S=b/t;d.x=-e*Math.cos(i+S*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(i+S*r)*Math.sin(a+x*o),p.push(d.x,d.y,d.z),m.copy(d).normalize(),f.push(m.x,m.y,m.z),g.push(S+M,1-x),_.push(c++)}h.push(_)}for(let v=0;v<n;v++)for(let _=0;_<t;_++){let x=h[v][_+1],M=h[v][_],b=h[v+1][_],S=h[v+1][_+1];(v!==0||a>0)&&u.push(x,M,S),(v!==n-1||l<Math.PI)&&u.push(M,b,S)}this.setIndex(u),this.setAttribute("position",new G(p,3)),this.setAttribute("normal",new G(f,3)),this.setAttribute("uv",new G(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},or=class s extends Et{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},lr=class s extends ve{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new y,d=new y,m=new y;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){let f=p/i*r,g=u/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(f),d.y=(e+t*Math.cos(g))*Math.sin(f),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(f),h.y=e*Math.sin(f),m.subVectors(d,h).normalize(),l.push(m.x,m.y,m.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){let f=(i+1)*u+p-1,g=(i+1)*(u-1)+p-1,v=(i+1)*(u-1)+p,_=(i+1)*u+p;a.push(f,g,_),a.push(g,v,_)}this.setIndex(a),this.setAttribute("position",new G(o,3)),this.setAttribute("normal",new G(l,3)),this.setAttribute("uv",new G(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},cr=class s extends ve{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new y,m=new y,u=new y,p=new y,f=new y,g=new y,v=new y;for(let x=0;x<=n;++x){let M=x/n*r*Math.PI*2;_(M,r,a,e,u),_(M+.01,r,a,e,p),g.subVectors(p,u),v.addVectors(p,u),f.crossVectors(g,v),v.crossVectors(f,g),f.normalize(),v.normalize();for(let b=0;b<=i;++b){let S=b/i*Math.PI*2,w=-t*Math.cos(S),E=t*Math.sin(S);d.x=u.x+(w*v.x+E*f.x),d.y=u.y+(w*v.y+E*f.y),d.z=u.z+(w*v.z+E*f.z),l.push(d.x,d.y,d.z),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),h.push(x/n),h.push(b/i)}}for(let x=1;x<=n;x++)for(let M=1;M<=i;M++){let b=(i+1)*(x-1)+(M-1),S=(i+1)*x+(M-1),w=(i+1)*x+M,E=(i+1)*(x-1)+M;o.push(b,S,E),o.push(S,w,E)}function _(x,M,b,S,w){let E=Math.cos(x),A=Math.sin(x),R=b/M*x,I=Math.cos(R);w.x=S*(2+I)*.5*E,w.y=S*(2+I)*A*.5,w.z=S*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new G(l,3)),this.setAttribute("normal",new G(c,3)),this.setAttribute("uv",new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hr=class s extends ve{constructor(e=new Un(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new y,l=new y,c=new C,h=new y,d=[],m=[],u=[],p=[];function f(g){h=e.getPointAt(g/t,h);let v=a.normals[g],_=a.binormals[g];for(let x=0;x<=i;x++){let M=x/i*Math.PI*2,b=Math.sin(M),S=-Math.cos(M);l.x=S*v.x+b*_.x,l.y=S*v.y+b*_.y,l.z=S*v.z+b*_.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<t;g++)f(g);f(r===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let v=0;v<=i;v++)c.x=g/t,c.y=v/i,u.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let v=1;v<=i;v++){let _=(i+1)*(g-1)+(v-1),x=(i+1)*g+(v-1),M=(i+1)*g+v,b=(i+1)*(g-1)+v;p.push(_,x,b),p.push(x,M,b)}})()})(),this.setIndex(p),this.setAttribute("position",new G(d,3)),this.setAttribute("normal",new G(m,3)),this.setAttribute("uv",new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Ki[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ur=class extends ve{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new y,r=new y;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],m=d.start;for(let u=m,p=m+d.count;u<p;u+=3)for(let f=0;f<3;f++){let g=o.getX(u+f),v=o.getX(u+(f+1)%3);i.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Ga(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Ga(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new G(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Ga(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var fu=Object.freeze({__proto__:null,BoxGeometry:Bi,CapsuleGeometry:Gi,CircleGeometry:Hi,ConeGeometry:Wi,CylinderGeometry:In,DodecahedronGeometry:Xi,EdgesGeometry:ji,ExtrudeGeometry:Qi,IcosahedronGeometry:er,LatheGeometry:tr,OctahedronGeometry:nr,PlaneGeometry:ir,PolyhedronGeometry:Et,RingGeometry:rr,ShapeGeometry:sr,SphereGeometry:ar,TetrahedronGeometry:or,TorusGeometry:lr,TorusKnotGeometry:cr,TubeGeometry:hr,WireframeGeometry:ur});function wi(s,e){return s&&s.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s):s}function Ll(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var zt=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dr=class extends zt{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fs,endingEnd:fs}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case gs:r=e,o=2*t-n;break;case vs:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case gs:a=e,l=2*n-t;break;case vs:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),f=p*p,g=f*p,v=-m*g+2*m*f-m*p,_=(1+m)*g+(-1.5-2*m)*f+(-.5+m)*p+1,x=(-1-u)*g+(1.5+u)*f+.5*p,M=u*g-u*f;for(let b=0;b!==o;++b)r[b]=v*a[h+b]+_*a[c+b]+x*a[l+b]+M*a[d+b];return r}},pr=class extends zt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),d=1-h;for(let m=0;m!==o;++m)r[m]=a[c+m]*d+a[l+m]*h;return r}},mr=class extends zt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ie=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wi(t,this.TimeBufferType),this.values=wi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wi(e.times,Array),values:wi(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dr(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Tn:t=this.InterpolantFactoryMethodDiscrete;break;case Ai:t=this.InterpolantFactoryMethodLinear;break;case Ti:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tn;case this.InterpolantFactoryMethodLinear:return Ai;case this.InterpolantFactoryMethodSmooth:return Ti}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Ll(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ti,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,d=h-n,m=h+n;for(let u=0;u!==n;++u){let p=t[h+u];if(p!==t[d+u]||p!==t[m+u]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Ie.prototype.ValueTypeName="",Ie.prototype.TimeBufferType=Float32Array,Ie.prototype.ValueBufferType=Float32Array,Ie.prototype.DefaultInterpolation=Ai;var bt=class extends Ie{constructor(e,t,n){super(e,t,n)}};bt.prototype.ValueTypeName="bool",bt.prototype.ValueBufferType=Array,bt.prototype.DefaultInterpolation=Tn,bt.prototype.InterpolantFactoryMethodLinear=void 0,bt.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Ie{constructor(e,t,n,i){super(e,t,n,i)}};fr.prototype.ValueTypeName="color";var gr=class extends Ie{constructor(e,t,n,i){super(e,t,n,i)}};gr.prototype.ValueTypeName="number";var vr=class extends zt{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vn=class extends Ie{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new vr(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion",Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var St=class extends Ie{constructor(e,t,n){super(e,t,n)}};St.prototype.ValueTypeName="string",St.prototype.ValueBufferType=Array,St.prototype.DefaultInterpolation=Tn,St.prototype.InterpolantFactoryMethodLinear=void 0,St.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends Ie{constructor(e,t,n,i){super(e,t,n,i)}};_r.prototype.ValueTypeName="vector";var xr=class{constructor(e,t,n){let i=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,m=c.length;d<m;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ka=new xr,yr=class{constructor(e){this.manager=e!==void 0?e:Ka,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gu=new Z,vu=new y,_u=new y;var xu=new Z,yu=new y,Mu=new y;var Mr=class extends Cn{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var bu=new Z,Su=new Z,wu=new Z;var Tu=new y,Eu=new je,Au=new y,Cu=new y,Ru=new y;var Iu=new y,Pu=new je,Lu=new y,Du=new y;var Os="\\[\\]\\.:\\/",Dl=new RegExp("["+Os+"]","g"),ds="[^"+Os+"]",Ul="[^"+Os.replace("\\.","")+"]",Nl=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ds)+/(WCOD+)?/.source.replace("WCOD",Ul)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ds)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ds)+"$"),Fl=["material","materials","bones","map"],ie=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dl,"")}static parseTrackName(e){let t=Nl.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fl.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void ce("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void se("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void se("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void se("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0)return void se("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+i+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=class{constructor(s,e,t){let n=t||ie.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,n)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray],ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uu=new Float32Array(1);var Nu=new Z;var Fu=new C;var Ou=new y,Bu=new y,zu=new y,Vu=new y,ku=new y,Gu=new y,Hu=new y;var Wu=new y;var Xu=new y,ju=new Z,qu=new Z;var Yu=new y,Zu=new ae,Ju=new ae;var Ku=new y,$u=new y,Qu=new y;var ed=new y,td=new Cn;var nd=new qe;var id=new y;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}})),typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},L={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new C(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new C(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},$a={basic:{uniforms:we([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:we([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new ae(0)}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:we([L.common,L.specularmap,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.fog,L.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:we([L.common,L.envmap,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.roughnessmap,L.metalnessmap,L.fog,L.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:we([L.common,L.aomap,L.lightmap,L.emissivemap,L.bumpmap,L.normalmap,L.displacementmap,L.gradientmap,L.fog,L.lights,{emissive:{value:new ae(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:we([L.common,L.bumpmap,L.normalmap,L.displacementmap,L.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:we([L.points,L.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:we([L.common,L.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:we([L.common,L.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:we([L.common,L.bumpmap,L.normalmap,L.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:we([L.sprite,L.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distanceRGBA:{uniforms:we([L.common,L.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distanceRGBA_vert,fragmentShader:K.distanceRGBA_frag},shadow:{uniforms:we([L.lights,L.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};$a.physical={uniforms:we([$a.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new C(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new C},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new C},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var H1=new Tt,W1=new Z;var X1=new Mr,j1=new ae;var q1=new y;var Y1=new Xe,Z1=new ki(1,1),J1=new Pi,K1=new Li,$1=new zi;var Q1=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);var ng=new X;var ig=new y;var rg={[As]:Cs,[Rs]:Ds,[Ps]:Us,[Is]:Ls,[Cs]:As,[Ds]:Rs,[Us]:Ps,[Ls]:Is};var sg=new Tt,ag=new Z;var og=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);var Qa={pinna:"M0 0L-.38 .15L-.42 .45L-.22 .8L0 1L.22 .8L.42 .45L.38 .15Z",perforated:"M0 .08C-.18 -.03 -.45 .06 -.45 .3C-.44 .64 -.2 .88 0 1C.2 .88 .44 .64 .45 .3C.45 .06 .18 -.03 0 .08Z",coin:"M0 0C-.276 0 -.5 .224 -.5 .5C-.5 .776 -.276 1 0 1C.276 1 .5 .776 .5 .5C.5 .224 .276 0 0 0Z",triangle:"M0 0L-.5 .6Q-.25 .82 0 1Q.25 .82 .5 .6Z",strap:"M0 0C-.30 .08 -.5 .25 -.42 .6Q-.3 .88 0 1Q.3 .88 .42 .6C.5 .25 .30 .08 0 0Z",oval:"M0 0C-.48 .12 -.52 .76 0 1C.52 .76 .48 .12 0 0Z",pointed:"M0 0C-.48 .12 -.45 .65 0 1C.42 .62 .42 .14 0 0Z",round:"M0 0C-.52 .02 -.67 .83 -.24 .96Q0 1.08 .24 .96C.67 .83 .52 .02 0 0Z",spoon:"M0 0C-.32 .08 -.55 .45 -.48 .78C-.46 1.06 .46 1.06 .48 .78C.55 .45 .32 .08 0 0Z",lance:"M0 0C-.25 .12 -.53 .55 0 1C.53 .55 .25 .12 0 0Z",banana:"M0 0C-.42 .04 -.48 .25 -.46 .65Q-.46 .95 0 1Q.46 .95 .46 .65C.48 .25 .42 .04 0 0Z",fiddle:"M0 0C-.20 .05 -.23 .18 -.15 .32C-.12 .42 -.47 .48 -.50 .72Q-.48 1.04 0 1Q.48 1.04 .50 .72C.47 .48 .12 .42 .15 .32C.23 .18 .20 .05 0 0Z",heart:"M0 .14C-.18 -.03 -.48 .01 -.5 .26C-.5 .58 -.2 .83 0 1C.2 .83 .5 .58 .5 .26C.48 .01 .18 -.03 0 .14Z","heart-long":"M0 .18C-.14 -.05 -.5 -.02 -.5 .23C-.5 .52 -.13 .83 0 1C.13 .83 .5 .52 .5 .23C.5 -.02 .14 -.05 0 .18Z",arrow:"M0 .24L-.49 0Q-.44 .28 -.30 .42L0 1L.30 .42Q.44 .28 .49 0Z",shield:"M0 .2L-.5 .01L-.46 .24L-.34 .31L-.37 .45L-.24 .52L-.24 .65L-.12 .75L0 1L.12 .75L.24 .65L.24 .52L.37 .45L.34 .31L.46 .24L.5 .01Z",sword:"M-.25 0C-.48 .3 -.26 .73 0 1C.28 .73 .46 .3 .25 0Z",split:"M0 .08C-.16 -.03 -.43 .02 -.48 .16L-.13 .20L-.49 .25Q-.52 .33 -.44 .39L-.12 .36L-.40 .48Q-.38 .55 -.31 .62L-.08 .55L-.23 .73Q-.1 .9 0 1Q.1 .9 .23 .73L.08 .55L.31 .62Q.38 .55 .4 .48L.12 .36L.44 .39Q.52 .33 .49 .25L.13 .20L.48 .16C.43 .02 .16 -.03 0 .08Z"},eo={perforated:[.29,.49,.68].flatMap((s,e)=>[-1,1].map(t=>{let n=t*(.21-e*.035),i=.065-e*.007,r=.075;return Array.from({length:16},(a,o)=>{let l=2*Math.PI*o/16;return[n+i*Math.cos(l),s+r*Math.sin(l)]})}))};var Bs={monstera:{name:"\u041C\u043E\u043D\u0441\u0442\u0435\u0440\u0430 \u0434\u0435\u043B\u0438\u043A\u0430\u0442\u0435\u0441\u043D\u0430\u044F",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"medium",url:"https://plants.ces.ncsu.edu/plants/monstera-deliciosa/"},elastica:{name:"\u0424\u0438\u043A\u0443\u0441 \u044D\u043B\u0430\u0441\u0442\u0438\u043A\u0430",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"medium",url:"https://plants.ces.ncsu.edu/plants/ficus-elastica/"},lyrata:{name:"\u0424\u0438\u043A\u0443\u0441 \u043B\u0438\u0440\u0430\u0442\u0430",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"medium",url:"https://plants.ces.ncsu.edu/plants/ficus-lyrata/"},strelitzia:{name:"\u0421\u0442\u0440\u0435\u043B\u0438\u0446\u0438\u044F \u041D\u0438\u043A\u043E\u043B\u0430\u044F",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"high",url:"https://www.rhs.org.uk/plants/82161/strelitzia-nicolai/details"},dracaena:{name:"\u0414\u0440\u0430\u0446\u0435\u043D\u0430 \u0434\u0443\u0448\u0438\u0441\u0442\u0430\u044F",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"low",url:"https://plants.ces.ncsu.edu/plants/dracaena-fragrans/"},peace:{name:"\u0421\u043F\u0430\u0442\u0438\u0444\u0438\u043B\u043B\u0443\u043C",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"low",url:"https://plants.ces.ncsu.edu/plants/spathiphyllum/"},aglaonema:{name:"\u0410\u0433\u043B\u0430\u043E\u043D\u0435\u043C\u0430",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"low",url:"https://plants.ces.ncsu.edu/plants/aglaonema/"},zz:{name:"\u0417\u0430\u043C\u0438\u043E\u043A\u0443\u043B\u044C\u043A\u0430\u0441",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"low",url:"https://plants.ces.ncsu.edu/plants/zamioculcas-zamiifolia/"},spider:{name:"\u0425\u043B\u043E\u0440\u043E\u0444\u0438\u0442\u0443\u043C",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/chlorophytum-comosum/"},jade:{name:"\u0422\u043E\u043B\u0441\u0442\u044F\u043D\u043A\u0430 \u043E\u0432\u0430\u043B\u044C\u043D\u0430\u044F",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"high",url:"https://plants.ces.ncsu.edu/plants/crassula-ovata/"},pothos:{name:"\u042D\u043F\u0438\u043F\u0440\u0435\u043C\u043D\u0443\u043C \u0437\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u044B\u0439",size:"\u043B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/epipremnum-aureum/"},philodendron:{name:"\u0424\u0438\u043B\u043E\u0434\u0435\u043D\u0434\u0440\u043E\u043D \u0441\u0435\u0440\u0434\u0446\u0435\u043B\u0438\u0441\u0442\u043D\u044B\u0439",size:"\u043B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/philodendron-hederaceum/"},syngonium:{name:"\u0421\u0438\u043D\u0433\u043E\u043D\u0438\u0443\u043C \u043D\u043E\u0436\u043A\u043E\u043B\u0438\u0441\u0442\u043D\u044B\u0439",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/syngonium-podophyllum/"},snake:{name:"\u0421\u0430\u043D\u0441\u0435\u0432\u0438\u0435\u0440\u0438\u044F \xB7 \u0449\u0443\u0447\u0438\u0439 \u0445\u0432\u043E\u0441\u0442",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/dracaena-trifasciata/"},palm:{name:"\u0425\u0430\u043C\u0435\u0434\u043E\u0440\u0435\u044F \u0438\u0437\u044F\u0449\u043D\u0430\u044F",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"low",url:"https://plants.ces.ncsu.edu/plants/chamaedorea-elegans/"},calathea:{name:"\u041A\u0430\u043B\u0430\u0442\u0435\u044F \u043E\u0440\u0431\u0438\u0444\u043E\u043B\u0438\u044F",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/goeppertia-orbifolia/"},alocasia:{name:"\u0410\u043B\u043E\u043A\u0430\u0437\u0438\u044F Polly",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://www.rhs.org.uk/plants/372528/alocasia-polly/details"},anthurium:{name:"\u0410\u043D\u0442\u0443\u0440\u0438\u0443\u043C \u0410\u043D\u0434\u0440\u0435",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/anthurium-andraeanum/"},benjamina:{name:"\u0424\u0438\u043A\u0443\u0441 \u0411\u0435\u043D\u0434\u0436\u0430\u043C\u0438\u043D\u0430",size:"\u043A\u0440\u0443\u043F\u043D\u043E\u043C\u0435\u0440",group:"medium",url:"https://plants.ces.ncsu.edu/plants/ficus-benjamina/"},peperomia:{name:"\u041F\u0435\u043F\u0435\u0440\u043E\u043C\u0438\u044F \u0442\u0443\u043F\u043E\u043B\u0438\u0441\u0442\u043D\u0430\u044F",size:"\u0441\u0440\u0435\u0434\u043D\u0435\u0435",group:"medium",url:"https://plants.ces.ncsu.edu/plants/peperomia-obtusifolia/"}};Object.assign(Bs,Object.fromEntries(Object.entries(dt).map(([s,e])=>[s,(({name:t,size:n,group:i,url:r})=>({name:t,size:n,group:i,url:r}))(e)])));var _e=(s,e,t,n,i,r,a={})=>({habit:s,pitch:e,bend:t,length:n,width:i,cup:.035,twist:5,note:r,...a}),br={monstera:_e("climber",[-20,20],-25,.33,.3,"\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u043E\u0432\u044B\u0435 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438 \u043D\u0430 \u0434\u043B\u0438\u043D\u043D\u044B\u0445 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445; \u043B\u0438\u0441\u0442\u044C\u044F \u0440\u0430\u0441\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u043E\u0442 \u0432\u044C\u044E\u0449\u0435\u0433\u043E\u0441\u044F \u0441\u0442\u0435\u0431\u043B\u044F.",{petiole:.14}),elastica:_e("tree",[10,35],-18,.24,.15,"\u041F\u043B\u043E\u0442\u043D\u044B\u0435 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u0441\u0442\u0432\u043E\u043B\u0430, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0447\u0435\u0440\u0435\u0448\u043A\u0438 \u0438 \u0443\u043C\u0435\u0440\u0435\u043D\u043D\u043E \u043E\u043F\u0443\u0449\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043D\u0447\u0438\u043A\u0438.",{petiole:.035}),lyrata:_e("tree",[30,55],-20,.28,.21,"\u041A\u0440\u0443\u043F\u043D\u044B\u0435 \u043B\u0438\u0440\u043E\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0440\u044F\u043C\u043E\u0433\u043E \u0441\u0442\u0435\u0431\u043B\u044F, \u0431\u043E\u043B\u0435\u0435 \u043F\u043E\u0434\u043D\u044F\u0442\u0430\u044F \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0430.",{petiole:.035,cup:.07}),strelitzia:_e("fan",[35,65],-30,.4,.17,"\u0414\u043B\u0438\u043D\u043D\u044B\u0435 \u0447\u0435\u0440\u0435\u0448\u043A\u0438 \u0438 \u0431\u0430\u043D\u0430\u043D\u043E\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0432 \u0432\u0435\u0435\u0440\u043D\u043E\u0439 \u043A\u043E\u043C\u043F\u043E\u043D\u043E\u0432\u043A\u0435.",{cup:.06}),dracaena:_e("canes",[35,70],-85,.38,.055,"\u0421\u043F\u0438\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0443\u0447\u043A\u0438 \u043B\u0435\u043D\u0442\u043E\u0432\u0438\u0434\u043D\u044B\u0445 \u043B\u0438\u0441\u0442\u044C\u0435\u0432 \u043D\u0430 \u0432\u0435\u0440\u0445\u0443\u0448\u043A\u0430\u0445 \u0441\u0442\u0432\u043E\u043B\u0438\u043A\u043E\u0432; \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0434\u0443\u0433\u043E\u043E\u0431\u0440\u0430\u0437\u043D\u043E \u043E\u043F\u0443\u0441\u043A\u0430\u044E\u0442\u0441\u044F.",{cup:.08,twist:3}),peace:_e("basal",[20,45],-35,.4,.22,"\u041F\u0440\u0438\u043A\u043E\u0440\u043D\u0435\u0432\u043E\u0439 \u043A\u0443\u0441\u0442 \u043D\u0430 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445, \u043B\u0430\u043D\u0446\u0435\u0442\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0441 \u043E\u043F\u0443\u0441\u043A\u0430\u044E\u0449\u0438\u043C\u0438\u0441\u044F \u043A\u043E\u043D\u0447\u0438\u043A\u0430\u043C\u0438."),aglaonema:_e("shortCanes",[20,45],-25,.35,.22,"\u041D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0445 \u043E\u0431\u043B\u0438\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0445 \u0441\u0442\u0435\u0431\u043B\u0435\u0439; \u043B\u0438\u0441\u0442\u044C\u044F \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u044B \u043F\u043E \u0443\u0437\u043B\u0430\u043C, \u0430 \u043D\u0435 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0432\u0441\u0435 \u0438\u0437 \u0433\u0440\u0443\u043D\u0442\u0430."),zz:_e("compound",[25,50],-8,.16,.09,"\u041F\u0440\u044F\u043C\u043E\u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u0441\u043B\u043E\u0436\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F; \u043F\u0430\u0440\u043D\u044B\u0435 \u043E\u0432\u0430\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u043E\u0447\u043A\u0438 \u043F\u0440\u0438\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u044B \u043A \u043E\u0431\u0449\u0435\u0439 \u043E\u0441\u0438.",{cup:.025}),spider:_e("rosette",[65,85],-110,.95,.035,"\u041C\u044F\u0433\u043A\u0438\u0435 \u043B\u0435\u043D\u0442\u044B \u0438\u0437 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0440\u043E\u0437\u0435\u0442\u043A\u0438: \u043C\u043E\u043B\u043E\u0434\u044B\u0435 \u0432\u043D\u0443\u0442\u0440\u0438 \u043F\u043E\u0434\u043D\u044F\u0442\u044B, \u043D\u0430\u0440\u0443\u0436\u043D\u044B\u0435 \u0432\u044B\u0433\u043D\u0443\u0442\u044B \u0438 \u0441\u0432\u0438\u0441\u0430\u044E\u0442.",{cup:.1,twist:2}),jade:_e("opposite",[15,40],-8,.12,.085,"\u0412\u0435\u0442\u0432\u044F\u0449\u0438\u0439\u0441\u044F \u0441\u0443\u043A\u043A\u0443\u043B\u0435\u043D\u0442; \u0441\u0443\u043F\u0440\u043E\u0442\u0438\u0432\u043D\u044B\u0435 \u043F\u0430\u0440\u044B \u043B\u0438\u0441\u0442\u044C\u0435\u0432, \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0435 \u043F\u0430\u0440\u044B \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u044B.",{cup:.025}),pothos:_e("climber",[-15,20],-20,.25,.21,"\u0421\u0435\u0440\u0434\u0446\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445 \u0432\u0434\u043E\u043B\u044C \u043B\u0438\u0430\u043D\u044B; \u0437\u0434\u0435\u0441\u044C \u0432\u044B\u0431\u0440\u0430\u043D \u044D\u043A\u0437\u0435\u043C\u043F\u043B\u044F\u0440 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435.",{petiole:.09}),philodendron:_e("climber",[-20,15],-25,.27,.19,"\u041B\u0438\u0430\u043D\u0430 \u043D\u0430 \u043E\u043F\u043E\u0440\u0435 \u0441 \u0441\u0435\u0440\u0434\u0446\u0435\u0432\u0438\u0434\u043D\u044B\u043C\u0438 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0430\u043C\u0438, \u0441\u043B\u0435\u0433\u043A\u0430 \u043F\u043E\u043D\u0438\u043A\u0430\u044E\u0449\u0438\u043C\u0438 \u043E\u0442 \u0447\u0435\u0440\u0435\u0448\u043A\u0430.",{petiole:.1}),syngonium:_e("basal",[10,35],-20,.34,.27,"\u041A\u0443\u0441\u0442\u043E\u0432\u0430\u044F \u044E\u0432\u0435\u043D\u0438\u043B\u044C\u043D\u0430\u044F \u0444\u043E\u0440\u043C\u0430: \u0441\u0442\u0440\u0435\u043B\u043E\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u0434\u043B\u0438\u043D\u043D\u044B\u0445 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445."),snake:_e("swords",[78,89],-7,.92,.12,"\u0416\u0451\u0441\u0442\u043A\u0438\u0435 \u043F\u0440\u044F\u043C\u043E\u0441\u0442\u043E\u044F\u0447\u0438\u0435 \u043C\u0435\u0447\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u0438\u0437 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0442\u043E\u0447\u0435\u043A \u0440\u043E\u0441\u0442\u0430; \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0430.",{cup:.09,twist:3}),palm:_e("palm",[5,25],-20,.21,.04,"\u0418\u0437\u043E\u0433\u043D\u0443\u0442\u044B\u0435 \u043F\u0435\u0440\u0438\u0441\u0442\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F: \u0443\u0437\u043A\u0438\u0435 \u043B\u0438\u0441\u0442\u043E\u0447\u043A\u0438 \u043F\u043E\u043F\u0430\u0440\u043D\u043E \u0432\u0434\u043E\u043B\u044C \u043E\u0431\u0449\u0435\u0439 \u0434\u0443\u0433\u043E\u043E\u0431\u0440\u0430\u0437\u043D\u043E\u0439 \u043E\u0441\u0438.",{cup:.06,twist:3}),calathea:_e("basal",[5,25],-12,.42,.37,"\u041E\u043A\u0440\u0443\u0433\u043B\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0445 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445. \u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0434\u043D\u0435\u0432\u043D\u043E\u0435 \u0440\u0430\u0441\u043A\u0440\u044B\u0442\u043E\u0435 \u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435; \u043D\u043E\u0447\u043D\u043E\u0435 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435 \u043D\u0435 \u043C\u043E\u0434\u0435\u043B\u0438\u0440\u0443\u0435\u0442\u0441\u044F.",{cup:.05}),alocasia:_e("basal",[-60,-35],-8,.45,.37,"\u0429\u0438\u0442\u043E\u0432\u0438\u0434\u043D\u044B\u0435 \u043F\u043B\u0430\u0441\u0442\u0438\u043D\u043A\u0438 \u043D\u0430 \u0432\u044B\u0441\u043E\u043A\u0438\u0445 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445, \u0432\u0435\u0440\u0448\u0438\u043D\u044B \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u044B \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u043E \u0432\u043D\u0438\u0437.",{cup:.08}),anthurium:_e("basal",[-25,10],-15,.38,.31,"\u0421\u0435\u0440\u0434\u0446\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u0447\u0435\u0440\u0435\u0448\u043A\u0430\u0445, \u043E\u0442 \u043F\u043E\u0447\u0442\u0438 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0445 \u0434\u043E \u043D\u0430\u043A\u043B\u043E\u043D\u043D\u043E \u043F\u043E\u043D\u0438\u043A\u0430\u044E\u0449\u0438\u0445."),benjamina:_e("weeping",[-10,25],-30,.13,.065,"\u041C\u0435\u043B\u043A\u0438\u0435 \u0437\u0430\u043E\u0441\u0442\u0440\u0451\u043D\u043D\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F \u043D\u0430 \u0440\u0430\u0437\u0432\u0435\u0442\u0432\u043B\u0451\u043D\u043D\u043E\u0439 \u043A\u0440\u043E\u043D\u0435 \u0441 \u043F\u043E\u043D\u0438\u043A\u0430\u044E\u0449\u0438\u043C\u0438 \u0432\u0435\u0442\u0432\u044F\u043C\u0438."),peperomia:_e("branched",[10,35],-10,.23,.19,"\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u0432\u0435\u0442\u0432\u044F\u0449\u0438\u0435\u0441\u044F \u0441\u0442\u0435\u0431\u043B\u0438 \u0438 \u0447\u0430\u0448\u0435\u0432\u0438\u0434\u043D\u044B\u0435 \u043C\u044F\u0441\u0438\u0441\u0442\u044B\u0435 \u043B\u0438\u0441\u0442\u044C\u044F.",{cup:.13})};Object.assign(br,Object.fromEntries(Object.entries(dt).map(([s,e])=>[s,(t=>t.architecture)(e)])));for(let[s,e]of Object.entries(br))e.lengthLimit??(e.lengthLimit={monstera:80,elastica:30,lyrata:45,strelitzia:100,dracaena:65,peace:45,aglaonema:30,zz:12,spider:90,jade:7,pothos:30,philodendron:25,syngonium:30,snake:120,palm:30,calathea:35,alocasia:40,anthurium:40,benjamina:12,peperomia:12}[s]),e.url=s==="monstera"?"https://ask.ifas.ufl.edu/publication/hs311":s==="spider"?"https://pza.sanbi.org/chlorophytum-comosum":s==="strelitzia"?"https://plants.ces.ncsu.edu/plants/strelitzia-nicolai/":Bs[s].url;var At={monstera:{habit:"climber",leaf:"split",count:[4,18]},elastica:{habit:"tree",leaf:"oval",count:[5,25]},lyrata:{habit:"tree",leaf:"fiddle",count:[4,20]},strelitzia:{habit:"fan",leaf:"banana",count:[4,15]},dracaena:{habit:"canes",leaf:"ribbon",count:[16,48]},peace:{habit:"basal",leaf:"lance",count:[6,27],flower:"white"},aglaonema:{habit:"basal",leaf:"oval",count:[6,25],pattern:"silver"},zz:{habit:"compound",leaf:"oval",count:[3,9]},spider:{habit:"rosette",leaf:"grass",count:[12,42]},jade:{habit:"succulent",leaf:"round",count:[12,60]},pothos:{habit:"climber",leaf:"heart",count:[5,27],pattern:"gold"},philodendron:{habit:"climber",leaf:"heart-long",count:[5,25]},syngonium:{habit:"basal",leaf:"arrow",count:[5,25],pattern:"pale"},snake:{habit:"swords",leaf:"sword",count:[5,21],pattern:"bands"},palm:{habit:"palm",leaf:"lance",count:[4,11]},calathea:{habit:"basal",leaf:"round",count:[5,22],pattern:"stripes"},alocasia:{habit:"basal",leaf:"shield",count:[3,12],pattern:"veins"},anthurium:{habit:"basal",leaf:"heart",count:[5,22],flower:"red"},benjamina:{habit:"weeping",leaf:"pointed",count:[22,110]},peperomia:{habit:"succulent",leaf:"spoon",count:[10,42]}};Object.assign(At,Object.fromEntries(Object.entries(dt).map(([s,e])=>[s,e.art])));var kn=(s,e,t)=>s+(e-s)*t,Ol=s=>s-Math.floor(s),xe=s=>Ol((s+1)*.61803398875);function to(s,e){let t=kt[s],n=At[s],i=Math.max(0,Math.min(1,(e-t.min)/(t.max-t.min))),r=Math.floor(kn(...n.count,i)+1e-8),a=[],o=[],l=[],c=(p,f,g,v,_=1,x=0)=>o.push({d:`M${p} ${f} Q${kn(p,g,.5)+x} ${kn(f,v,.62)} ${g} ${v}`,width:_}),h=(p,f,g,v,_,x={})=>a.push({x:p,y:f,tx:g,ty:v,w:_,kind:n.leaf,pattern:n.pattern,...x}),d=(p,f,g,v,_,x,M={})=>a.push({kind:n.leaf,pattern:"stripe",x:p,y:f,tx:g,ty:v,w:x,path:`M${p} ${f} C${p+(g-p)*.14-x} ${_} ${g*.82-x} ${_} ${g} ${v} C${g*.82+x} ${_*.99} ${p+(g-p)*.14+x} ${_*.95} ${p} ${f}Z`,vein:`M${p} ${f} C${p+(g-p)*.14} ${_} ${g*.82} ${_} ${g} ${v}`,bounds:[Math.min(p,g)-x*2,Math.max(p,g)+x*2,0,_],...M});if(n.habit==="palmate")for(let p=0;p<r;p++){let f=(xe(p)-.5)*.7,g=.3+.5*xe(p+3);c(0,0,f,g);for(let v=0;v<n.leaflets;v++){let _=2*Math.PI*v/n.leaflets;h(f,g,f+.25*Math.cos(_),g+.25*Math.sin(_),.15)}}else if(n.habit==="rosette")for(let p=0;p<r;p++){let f=p%2?-1:1,g=(Math.floor(p/2)+1)/(Math.ceil(r/2)+1);d(f*.025,.025,f*(.12+.88*g),.18+.65*(1-g)+.06*xe(p),.86+.18*xe(p+4),.022+.018*(1-g))}else if(n.habit==="canes"){let p=[[-.24,.62],[.1,.8],[.36,.49]];p.forEach(([f,g])=>c(f*.4,0,f,g,3));for(let f=0;f<r;f++){let[g,v]=p[f%3],_=f%2?-1:1,x=xe(f),M=.27+.4*x;d(g,v,g+_*M,v-.17+.22*xe(f+5),v+.22,.016)}}else if(n.habit==="swords")for(let p=0;p<r;p++){let f=xe(p),g=(f-.5)*.7,v=.55+.45*xe(p+7);h(g,.02,g+(f-.5)*.35,v,.15+.05*xe(p+3))}else if(n.habit==="compound"||n.habit==="palm"||n.habit==="fern"){let p=n.habit==="fern",f=n.habit==="palm"||p;for(let g=0;g<r;g++){let v=g%2?-1:1,_=(Math.floor(g/2)+.3)/Math.ceil(r/2),x=v*(f?.3+.85*_:.12+.55*_),M=f?1-.48*_:1-.22*_,b=v*.04,S=f?.25:0,w=x*(f?.35:.45),E=f?1.12:M*.55;c(b*.4,0,b,S,1.4),o.push({d:`M${b} ${S}Q${w} ${E} ${x} ${M}`,width:f?.85:1.4});let A=(p?14:f?7:3)+Math.floor(i*(p?10:f?4:3));for(let R=0;R<A;R++){let I=.23+.7*(R+.5)/A,k=(1-I)**2*b+2*(1-I)*I*w+I*I*x,T=(1-I)**2*S+2*(1-I)*I*E+I*I*M,N=2*((1-I)*(w-b)+I*(x-w)),B=2*((1-I)*(E-S)+I*(M-E)),H=Math.hypot(N,B);N/=H,B/=H;let q=(f?.27:.2)*Math.sin(Math.PI*I);for(let ee of[-1,1])h(k,T,k+ee*B*q+N*.06,T-ee*N*q+B*.07,f?.045:.14,{kind:f?"lance":"oval",delicate:f})}h(x,M-.07,x*1.05,M+.05,f?.045:.13,{kind:f?"lance":"oval"})}}else if(n.habit==="climber"||n.habit==="tree"){let p=n.habit==="climber",f=s==="monstera",g=!p;p&&!f&&o.push({d:"M0 0V.94",width:3,support:!0}),c(0,0,.02,.96,g?2:1.2,p?.08:0);for(let v=0;v<r;v++){let _=(v+.5)/r,x=.22+_*.68,M=v%2?-1:1,b=.7+.3*xe(v+3),S=M*(g?.07:f?.28:.2)*b;c(.03*Math.sin(_*10),Math.max(.08,x-(g?.03:.2)),S,x,f?1.1:.7),g?h(S,x,M*(s==="lyrata"?.48:.62)*b,x+(s==="lyrata"?.2:.1)*(1.1-.3*_),s==="lyrata"?.39:.29):h(S,x,S+M*(f?.36:.28)*b,x-(f?.21:.16)*(1+.25*xe(v)),f?.48:.38)}}else if(n.habit==="weeping"){c(0,0,.04,.93,3);let p=[];for(let f=0;f<9;f++){let g=f%2?-1:1,v=.35+f*.055,_=g*.85*Math.sqrt(Math.max(.12,1-((v-.62)/.37)**2)),x=v+.15;c(0,v*.88,_,x,1.1,-g*.12),p.push([_,x,v,g])}for(let f=0;f<r;f++){let[g,v,_,x]=p[f%p.length],M=.18+.82*xe(f+3),b=g*M,S=kn(_,v,M);h(b,S,b+x*(.09+.06*xe(f)),S-.1+.18*xe(f+5),.13)}}else if(n.habit==="succulent"){let p=s==="jade",f=p?[[-.6,.65],[-.32,.91],[.12,.98],[.6,.72],[.45,.91]]:[[-.5,.75],[0,.98],[.5,.83]];c(0,0,0,p?.6:.7,p?3:1.5),f.forEach(([g,v])=>c(0,p?.22:.06,g,v,p?1.8:1.1));for(let g=0;g<r;g++){let[v,_]=f[Math.floor(g/2)%f.length],x=.4+.55*xe(Math.floor(g/(2*f.length))+Math.floor(g/2)*3),M=v*x,b=kn(p?.22:.06,_,x),S=g%2?-1:1;h(M,b,M+S*(p?.18:.23),b+.07+(p?.035:.055)*xe(g),p?.16:.25)}}else{let p=n.habit==="fan";for(let f=0;f<r;f++){let g=f%2?-1:1,v=xe(f+2),_=g*(.12+.58*v),x=.32+.3*(1-v)+.06*xe(f+6),M=s==="alocasia"||s==="anthurium",b=M?x+.25:x,S=_+g*(p?.25:.27)*(.5+xe(f+7)),w=M?b-.3:b+(p?.34:.27)+.08*(1-v);c(g*.025,0,_,b,p?1.5:.9,g*.06),h(_,b,S,w,p?.24:s==="alocasia"?.55:s==="calathea"?.42:s==="peace"?.26:.32)}if(n.flower){let f=1+Math.floor(i*2);for(let g=0;g<f;g++){let v=(g-(f-1)/2)*.45,_=.78+.06*xe(g);c(v*.2,0,v,_,1),l.push({x:v,y:_,tx:v+.04,ty:_+.18,w:n.flower==="white"?.11:.23,kind:n.flower==="white"?"lance":"heart",color:n.flower})}}}let m=.1,u=["climber","tree","weeping","succulent"].includes(n.habit)?.97:.1;for(let p of[...a,...l])if(p.bounds)m=Math.max(m,Math.abs(p.bounds[0]),Math.abs(p.bounds[1])),u=Math.max(u,p.bounds[3]);else{let f=Math.hypot(p.tx-p.x,p.ty-p.y),g=(p.ty-p.y)/f,v=-(p.tx-p.x)/f;m=Math.max(m,Math.abs(p.x)+Math.abs(g*p.w*.55),Math.abs(p.tx)+Math.abs(g*p.w*.55)),u=Math.max(u,p.y+Math.abs(v*p.w*.55),p.ty+Math.abs(v*p.w*.55))}return{id:s,heightCm:e,growth:i,habit:n.habit,leaves:a,stems:o,flowers:l,radius:m,top:u}}var on=(s,e,t)=>s+(e-s)*t,zs=s=>s*Math.PI/180,Le=Math.PI*(3-Math.sqrt(5)),Te=s=>{let e=s+1|0;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296},Sr=(s,e)=>s.map((t,n)=>t+e[n]),he=(s,e,t)=>[e*Math.cos(s),e*Math.sin(s),t],Vs=(s,e,t,n)=>s.map((i,r)=>(1-n)**2*i+2*n*(1-n)*e[r]+n*n*t[r]),Bl={split:.08,perforated:.08,coin:.5,heart:.14,"heart-long":.18,arrow:.24,shield:.2};function no(s,e){let t=br[s],n=to(s,e),i=n.leaves.length,r=[],a=[],o=[],l=[],c=(m,u,p=u,f=1)=>a.push({points:Array.from({length:17},(g,v)=>Vs(m,u,p,v/16)),width:f}),h=(m,u,p,f={})=>{let g=.85+.3*Te(p+3),v=At[s].leaf,_={base:m,azimuth:u,kind:v,pattern:At[s].pattern,length:t.length*g,width:t.width*g,pitch:on(...t.pitch,Te(p+5)),bend:t.bend,twist:(Te(p+7)-.5)*2*t.twist,cup:t.cup,...f};_.attach=Bl[_.kind]??0;let x=Math.min(1,t.lengthLimit/(e*_.length*1.15));_.length*=x,_.width*=x,r.push(_)},d=t.habit;if(d==="tree"||d==="climber"){let m=u=>[.015*Math.sin(u*7),.012*Math.sin(u*11),u];c([0,0,0],m(.45),m(.96),2);for(let u=0;u<i;u++){let p=t.opposite?Math.floor(u/2):u,f=(p+.5)/(t.opposite?Math.ceil(i/2):i),g=p*Le-.8+(t.opposite?u%2*Math.PI:0),v=m(.2+.66*f),_=Sr(v,he(g,t.petiole,.03+(d==="climber"?.055:0)));c(v,Sr(v,he(g,t.petiole*.55,.04)),_),h(_,g,u)}}else if(d==="palmate"||d==="trifoliate"){let m=t.leaflets??3,u=i/m,p=d==="trifoliate";p||c([0,0,0],[0,0,.5],[0,0,.95],2);for(let f=0;f<u;f++){let g=f*Le,v=(f+.5)/u,_=p?[0,0,0]:[0,0,.25+.6*v],x=p?he(g,.08+.2*Te(f),.6+.18*Te(f+3)):Sr(_,he(g,t.petiole,.08));c(_,x);for(let M=0;M<m;M++)h(x,g+M*2*Math.PI/m,r.length,{group:f})}}else if(d==="ponytail"){c([0,0,0],[0,0,.4],[0,0,.72],4),l.push({kind:"ellipsoid",center:[0,0,.13],radii:[.14,.14,.15]},{kind:"trunk",a:[0,0,.12],b:[0,0,.72],bottom:.065,top:.025});for(let m=0;m<i;m++){let u=Te(m+2),p=u<.18;h(he(m*Le,.018,.72),m*Le,m,{pitch:on(t.pitch[1],t.pitch[0],u),bend:p?-45:t.bend,length:t.length*(p?.55:.85+.15*u)})}}else if(d==="leafRosette"||d==="distichous"){let m=d==="distichous";for(let u=0;u<i;u++){let p=u/Math.max(1,i-1),f=m?u%2*Math.PI+.08*Te(u):u*Le,g=he(f,m?.015:.03*(1-p),.12+(m?.32:.15)*p);c([0,0,0],g),h(g,f,u,{pitch:on(t.pitch[0],t.pitch[1],p),length:t.length*(1-.5*p),width:t.width*(1-.45*p),bend:t.bend*(1-.7*p)})}}else if(d==="basal"||d==="fan")for(let m=0;m<i;m++){let u=Te(m+2),p=d==="fan"?(m%2?Math.PI:0)+(.5-Te(m))*.3:m*Le-.8,f=s==="alocasia"||s==="anthurium",g=he(p,.08+.16*u,(f?.68:.4)+.22*(1-u));c(he(p,.025,0),he(p,.05+.08*u,g[2]*.65),g,1.2),h(g,p,m,{pitch:on(t.pitch[1],t.pitch[0],u)})}else if(d==="shortCanes"){for(let m=0;m<3;m++){let u=m*Le,p=he(u,.06,0),f=he(u,.1,.52+.1*m);c(p,f,f,1.5)}for(let m=0;m<i;m++){let u=m%3,p=Te(Math.floor(m/3)+u),f=m*Le,g=he(u*Le,.1,.16+p*(.38+.1*u)),v=Sr(g,he(f,.05,.04));c(g,v),h(v,f,m)}}else if(d==="rosette"||d==="canes"||d==="swords"){let m=[[0,0,.72],[-.14,.04,.53],[.12,.08,.38]];if(d==="canes")for(let u of m)c([u[0]*.4,u[1]*.4,0],u,u,2.5);for(let u=0;u<i;u++){let p=Te(u+2),f=u*Le,g=d==="canes"?m[u%3]:he(f,d==="swords"?.06+.09*p:.025*p,.015),v=p<.25,_=t.leafKind??(d==="swords"?"sword":"strap");h(g,f,u,{kind:_,length:t.length*(d==="swords"?.6+.4*p:v?d==="rosette"?.9:.6:.85+.2*p),pitch:on(t.pitch[1],t.pitch[0],p),bend:d==="swords"?t.bend:v?t.bend*.25:t.bend*(.8+.2*p)})}}else if(d==="compound"||d==="palm"||d==="fern"){let m=d==="fern",u=d==="palm"||m,p=Math.floor(on(...At[s].count,n.growth)+1e-8),f=(m?14:u?7:3)+Math.floor(n.growth*(m?10:u?4:3));for(let g=0;g<p;g++){let v=Te(g),_=g*Le,x=he(_,.025,u&&!m?.28:0),M=he(_,m?.25:u?.16:.07,m?1.5:u?1.05:.56),b=he(_,m?.7+.2*v:u?.32+.16*v:.12+.15*v,m?.35+.25*v:.86-.18*v);u&&!m&&c([0,0,0],x,x,1.5),c(x,M,b,1.2);for(let S=0;S<f;S++){let w=.23+.7*(S+.5)/f,E=Vs(x,M,b,w);for(let A of[-1,1]){let R=_+A*(u?1.2:1.1);h(E,R,r.length,{length:t.length*Math.sin(Math.PI*w),width:t.width*(.7+.3*Math.sin(Math.PI*w)),group:g,pair:S,kind:m?"pinna":u?"lance":"oval"})}}h(b,_,r.length,{length:.13,width:u?.035:.08,kind:m?"pinna":u?"lance":"oval",group:g,pair:-1})}}else{let m=d==="weeping",u=d==="opposite",p=m?9:u?5:3;c([0,0,0],[0,0,.45],[0,0,m?.94:.62],2);let f=Array.from({length:p},(g,v)=>{let _=v*Le,x=[0,0,m?.3+v*.05:.18],M=he(_,m?.32:.22,.68+.2*Te(v)),b=he(_,m?.18:.09,m?M[2]+.12:.55);return c(x,b,M,1.5),{root:x,control:b,end:M,a:_}});for(let g=0;g<i;g++){let v=u?Math.floor(g/2):g,_=f[v%p],x=.22+.73*Te(Math.floor(v/p)+v%p*3),M=Vs(_.root,_.control,_.end,x),b=u?_.a+Math.floor(v/p)*Math.PI/2+g%2*Math.PI:_.a+(g%2?1:-1)*1.05;h(M,b,g)}}if(At[s].flower)for(let m=0;m<n.flowers.length;m++){let u=m*Le,p=he(u,.12,.78+.05*Te(m));c([0,0,0],he(u,.07,.5),p),o.push({base:p,azimuth:u,kind:s==="peace"?"lance":"heart",attach:0,length:.16,width:s==="peace"?.08:.18,pitch:65,bend:0,twist:0,cup:.06,color:At[s].flower})}return{leaves:r,stems:a,flowers:o,bodies:l,profile:t}}function Gn(s,e,t,n=0){let i=zs(s.pitch+n),r=zs(s.bend),a=s.attach??0,o=_=>Math.abs(r)<1e-9?[s.length*_*Math.cos(i),s.length*_*Math.sin(i)]:[s.length*(Math.sin(i+r*_)-Math.sin(i))/r,s.length*(Math.cos(i)-Math.cos(i+r*_))/r],[l,c]=o(t),[h,d]=o(a),m=i+r*t,u=zs(s.twist)*t,p=[Math.cos(s.azimuth),Math.sin(s.azimuth),0],f=[Math.sin(s.azimuth),-Math.cos(s.azimuth),0],g=[-p[0]*Math.sin(m),-p[1]*Math.sin(m),Math.cos(m)],v=s.cup*s.width*(2*e)**2*Math.sin(Math.PI*t);return s.base.map((_,x)=>_+p[x]*(l-h)+(x===2?c-d:0)+e*s.width*(f[x]*Math.cos(u)+g[x]*Math.sin(u))+v*(g[x]*Math.cos(u)-f[x]*Math.sin(u)))}var Hs=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],Hn=(s,e,t)=>Math.hypot(...Hs(j(e,s),j(t,s)))/2;function zl(s,e=[]){let t=s.match(/[MLCQZ]|[-+]?(?:\d*\.\d+|\d+\.?\d*)(?:e[-+]?\d+)?/gi),n=new Ot,i=0,r=c=>Array.from({length:c},()=>Number(t[i++]));for(;i<t.length;){let c=t[i++];if(c==="M")n.moveTo(...r(2));else if(c==="L")n.lineTo(...r(2));else if(c==="Q")n.quadraticCurveTo(...r(4));else if(c==="C")n.bezierCurveTo(...r(6));else if(c==="Z")n.closePath();else throw Error("Unsupported leaf outline command: "+c)}let a=n.getPoints(16);a[0].equals(a.at(-1))&&a.pop();let o=e.map(c=>c.map(h=>new C(...h))),l=Oe.triangulateShape(a,o);return{points:[...a,...o.flat()],faces:l}}function Vl(s,e,t){let n=[];for(let i=0;i<s.length;i++){let r=s[i],a=s[(i+1)%s.length],o=t?r.t>=e:r.t<=e,l=t?a.t>=e:a.t<=e;if(o&&n.push(r),o!==l){let c=(e-r.t)/(a.t-r.t);n.push({t:e,p:V(r.p,W(j(a.p,r.p),c))})}}return n}var ks=new Map;function Gs(s){if(ks.has(s))return ks.get(s);let e=zl(Qa[s],eo[s]),t=s==="strap"?16:s==="pinna"?4:8,n=Math.min(...e.points.map(o=>o.y)),i=Math.max(...e.points.map(o=>o.y)),r=(o,l,c,h)=>Vl(o.map(d=>({p:d,t:d[l]})),c,h).map(d=>d.p),a=[];for(let o of e.faces){let l=o.map(c=>[e.points[c].x,e.points[c].y,0]);for(let c=0;c<t;c++){let h=r(r(l,1,n+(i-n)*c/t,!0),1,n+(i-n)*(c+1)/t,!1);for(let d of[!1,!0]){let m=r(h,0,0,d);for(let u=1;u<m.length-1;u++){let p=[m[0],m[u],m[u+1]],f=Hs(j(p[1],p[0]),j(p[2],p[0]));Math.abs(f[2])<1e-12||(f[2]<0&&([p[1],p[2]]=[p[2],p[1]]),a.push({points:p,zone:Math.floor(c*4/t)}))}}}}return ks.set(s,a),a}function io(s,e,t,n=0){let i=no(e,t),r=0;for(let g of[...i.leaves,...i.flowers])for(let v of Gs(g.kind))for(let _ of v.points)r=Math.max(r,Gn(g,_[0],_[1])[2]);for(let g of i.stems)for(let v of g.points)r=Math.max(r,v[2]);let a=s.height/r,o=s.soil??[s.center[0],s.center[1],0],l=g=>Lr(g,s.turn).map((v,_)=>o[_]+a*v),c=[],h=[],d=[],m=[],u={min:[1/0,1/0,1/0],max:[-1/0,-1/0,-1/0]},p=g=>g.forEach((v,_)=>{u.min[_]=Math.min(u.min[_],v),u.max[_]=Math.max(u.max[_],v)});for(let[g,v]of i.leaves.entries()){let _=Array.from({length:4},(b,S)=>({id:h.length+S,leaf:g,area:0,triangles:[],uvs:[]})),x={id:g,area:0,patches:[],pattern:v.pattern,base:l(v.base),pitch:v.pitch+n,bend:v.bend,group:v.group,pair:v.pair,vein:Array.from({length:17},(b,S)=>l(Gn(v,0,v.attach+(1-v.attach)*S/16,n)))},M=0;for(let b of Gs(v.kind)){let S=b.points.map(R=>l(Gn(v,R[0],R[1],n))),w=Hn(...S);if(w<1e-12)continue;let E=Hs(j(S[1],S[0]),j(S[2],S[0]));M+=w*Math.acos(Math.min(1,Math.abs(E[2])/Math.hypot(...E)))*180/Math.PI,S.forEach(p);let A=_[b.zone];A.triangles.push(S),A.uvs.push(b.points.map(R=>[R[0],R[1]])),A.area+=w,d.push({points:S,leaf:g,patch:A.id})}for(let b of _)h.push(b),x.patches.push(b.id),x.area+=b.area;x.inclination=M/x.area,c.push(x)}let f=i.stems.map(g=>({...g,points:g.points.map(l)}));f.forEach(g=>g.points.forEach(p));for(let g of i.flowers){let v=Gs(g.kind).map(_=>_.points.map(x=>l(Gn(g,x[0],x[1]))));v.forEach(_=>_.forEach(p)),m.push({triangles:v,color:g.color})}return{leaves:c,patches:h,triangles:d,decorations:m,stems:f,bodies:i.bodies.map(g=>g.kind==="ellipsoid"?{...g,center:l(g.center),radii:g.radii.map(v=>v*a)}:{...g,a:l(g.a),b:l(g.b),bottom:g.bottom*a,top:g.top*a}),bounds:u,height:u.max[2]-o[2],area:c.reduce((g,v)=>g+v.area,0)}}var ro=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],so=(s,e)=>s.min.every((t,n)=>t<=e.max[n]+1e-8&&s.max[n]>=e.min[n]-1e-8),kl=s=>({min:[0,1,2].map(e=>Math.min(...s.map(t=>t[e]))),max:[0,1,2].map(e=>Math.max(...s.map(t=>t[e])))});function Gl(s,e){let t=[s.a,V(s.a,s.e1),V(s.a,s.e2)],n=e.points,i=t.map((o,l)=>j(t[(l+1)%3],o)),r=n.map((o,l)=>j(n[(l+1)%4],o));return[s.n,e.n,...i.flatMap(o=>r.map(l=>ro(o,l))),...[...i,...r].map(o=>ro(s.n,o))].every(o=>{let l=Math.hypot(...o);if(l<1e-12)return!0;let c=o.map(m=>m/l),h=t.map(m=>ne(m,c)),d=n.map(m=>ne(m,c));return Math.min(...h)<=Math.max(...d)+1e-8&&Math.max(...h)>=Math.min(...d)-1e-8})}function ao(s,e){let t=e.map(r=>{let a=[r.a,r.b,r.c,r.d];return{points:a,n:r.n,...kl(a)}}).filter(r=>so(s.bounds,r));if(!t.length)return!1;let n=Ae(s.triangles),i=(r,a)=>r&&so(r,a)&&(r.items?r.items.some(o=>Gl(o,a)):i(r.left,a)||i(r.right,a));return t.some(r=>i(n,r))}var lo=.418;function Hl(s){return[s.towerTurn,s.towerTurn+s.jointMiddle,s.towerTurn+s.jointMiddle+s.jointTop]}function ln(s,e){let t=e*Math.PI/180,n=Math.cos(t),i=Math.sin(t);return[s[0]*n-s[1]*i,s[0]*i+s[1]*n,s[2]]}var cn=(s,e,t=0)=>V(ln(s,e+90),[0,0,t*lo]),Ws=new WeakMap;function Wl(s){if(Ws.has(s))return Ws.get(s);let e=[];for(let i of s.opticalMeshes)for(let r=0;r<i.t.length;r+=3){let a=i.t.slice(r,r+3).map(l=>i.v.slice(l*3,l*3+3).map(c=>c/1e4)),o=pn(a).n;i.kind==="screen"&&o[0]*a[0][0]+o[1]*a[0][1]>0&&(o=o.map(l=>-l)),e.push({points:a,kind:i.kind,n:o})}let t=Ae(e.map((i,r)=>({points:i.points,patch:r}))),n={triangles:e,bvh:t};return Ws.set(s,n),n}function oo(s,e="housing"){let[t,n,i,r]=s;return{a:t,b:n,c:i,d:r,kind:e}}function co(s,e){let t=Hl(s),n=Wl(e),i=t.flatMap((o,l)=>[-.0795,.0795].map(c=>({p:cn([0,-.012,.254+c],o,l),n:ln([0,-1,0],o+90),u:[0,0,1],v:ln([1,0,0],o+90),block:l}))),r=[],a=[];for(let[o,l]of t.entries()){let c=d=>cn(d,l,o),h=[[-.016,-.011,.089],[.016,-.011,.089],[.016,.009,.089],[-.016,.009,.089],[-.016,-.011,.419],[.016,-.011,.419],[.016,.009,.419],[-.016,.009,.419]].map(c);for(let d of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])r.push(oo(d.map(m=>h[m])));for(let d=0;d<24;d++){let m=(f,g)=>c([.09*Math.cos(f),.09*Math.sin(f),g]),u=d*Math.PI/12,p=(d+1)*Math.PI/12;a.push(oo([m(u,.054),m(p,.054),m(p,.454),m(u,.454)]))}}return{angles:t,sources:i,holders:r,collisionSurfaces:a,fixture:{hit(o,l,c=1/0){let h=null;for(let[d,m]of t.entries()){let u=ln(j(o,[0,0,d*lo]),-m-90),p=ln(l,-m-90),f=ke(n.bvh,u,p,c);if(f){let g=n.triangles[f.patch];c=f.distance;let v=g.kind==="screen"&&p.reduce((_,x,M)=>_+x*g.n[M],0)>0;h={distance:c,kind:v?"housing":g.kind,n:ln(g.n,m+90),transmission:g.kind==="clear"?s.clearTransmission/100:s.slotTransmission/100}}}return h}}}}var De={min:[-1.1,-1.7,0],max:[3.1,1.15,2.8]};function Xl(s=1.6,e=De.max[1],t=De.min[1],n=De.min[0]){let i=[],r=(h,d,m,u,p,f,g,v=!0)=>i.push({id:h,receiver:d,type:"plane",axis:m,axes:[0,1,2].filter(_=>_!==m),coordinate:u,ranges:p,normal:f,color:g,visible:v}),a=[n,t,De.min[2]],o=[De.max[0],e,De.max[2]];r("floor","floor",2,0,[[a[0],o[0]],[a[1],o[1]]],[0,0,1],9208178),r("back-wall","walls",1,o[1],[[a[0],o[0]],[0,o[2]]],[0,-1,0],12170660),r("left-wall","walls",0,a[0],[[a[1],o[1]],[0,o[2]]],[1,0,0],10067600),r("open-front","escape",1,a[1],[[a[0],o[0]],[0,o[2]]],[0,1,0],0,!1),r("open-right","escape",0,o[0],[[a[1],o[1]],[0,o[2]]],[-1,0,0],0,!1),r("open-top","escape",2,o[2],[[a[0],o[0]],[a[1],o[1]]],[0,0,-1],0,!1);let l=(h,d,m,u,p)=>i.push({id:h,receiver:d,type:"ellipsoid",center:m,radius:u,color:p,visible:!0}),c=Math.min(.28,e-.47);for(let h of[-.3,.3])for(let d of[-.25,.25])l(`leg-${h}-${d}`,"chair",[s+h,c+d,.22],[.035,.035,.22],5326654);l("seat","chair",[s,c-.02,.44],[.4,.37,.11],12692873),l("back","chair",[s,c+.3,.74],[.43,.12,.45],12429187);for(let h of[-.4,.4])l(`arm-${h}`,"chair",[s+h,c,.62],[.095,.36,.13],13219733);l("cat-body","cat",[s+.02,c-.1,.68],[.22,.155,.15],11892292),l("cat-chest","cat",[s-.14,c-.18,.72],[.105,.115,.14],14395757),l("cat-head","cat",[s-.18,c-.24,.84],[.115,.102,.11],12946259);for(let h of[-.16,-.05])l(`paw-${h}`,"cat",[s+h,c-.31,.57],[.07,.085,.035],14728843);for(let h=0;h<12;h++){let d=-1.4+h*.18;l(`tail-${h}`,"cat",[s+.08+.23*Math.cos(d),c-.1+.16*Math.sin(d),.585],[.045,.038,.04],h%3===0?8411446:11892292)}return i}function Xs(s,e,t,n=1/0){let i,r;if(s.type==="plane"){let a=s.axis;if(Math.abs(t[a])<1e-12||(i=(s.coordinate-e[a])/t[a],i<=1e-7||i>=n))return null;let o=s.axes;for(let l=0;l<2;l++){let c=e[o[l]]+t[o[l]]*i;if(c<s.ranges[l][0]-1e-7||c>s.ranges[l][1]+1e-7)return null}r=s.normal}else{let a=e.map((p,f)=>(p-s.center[f])/s.radius[f]),o=t.map((p,f)=>p/s.radius[f]),l=o.reduce((p,f)=>p+f*f,0),c=a.reduce((p,f,g)=>p+f*o[g],0),h=a.reduce((p,f)=>p+f*f,0)-1,d=c*c-l*h;if(d<0)return null;let m=(-c-Math.sqrt(d))/l;if(i=m>1e-7?m:(-c+Math.sqrt(d))/l,i<=1e-7||i>=n)return null;r=e.map((p,f)=>(p+t[f]*i-s.center[f])/s.radius[f]**2);let u=Math.hypot(...r);r=r.map(p=>p/u)}return{distance:i,normal:r,object:s.id,receiver:s.receiver,kind:"room"}}function ho(s=1.6,e=De.max[1],t=De.min[1],n=De.min[0]){let i=Xl(s,e,t,n),r={min:[n,t,De.min[2]],max:[De.max[0],e,De.max[2]]},a=i.slice(0,6),o=i.slice(6),l=[0,1,2].map(h=>Math.min(...o.map(d=>d.center[h]-d.radius[h]))),c=[0,1,2].map(h=>Math.max(...o.map(d=>d.center[h]+d.radius[h])));return{objects:i,chairX:s,chairY:Math.min(.28,e-.47),bounds:r,hit(h,d,m=1/0){let u=null;for(let g of a){let v=Xs(g,h,d,u?.distance??m);v&&(u=v)}let p=0,f=u?.distance??m;for(let g=0;g<3;g++)if(Math.abs(d[g])<1e-12){if(h[g]<l[g]||h[g]>c[g])return u}else{let v=(l[g]-h[g])/d[g],_=(c[g]-h[g])/d[g];if(p=Math.max(p,Math.min(v,_)),f=Math.min(f,Math.max(v,_)),f<p)return u}for(let g of o){let v=Xs(g,h,d,u?.distance??m);v&&(u=v)}return u}}}function uo(s,e){let{min:t,max:n}=s.bounds??De;for(let{points:i}of e.triangles){if(i.some(r=>r.some((a,o)=>a<=t[o]||a>=n[o])))return"boundary";for(let r of s.objects){if(r.type!=="ellipsoid"||[0,1,2].some(f=>Math.max(...i.map(g=>g[f]))<r.center[f]-r.radius[f]||Math.min(...i.map(g=>g[f]))>r.center[f]+r.radius[f]))continue;if(i.some(f=>f.reduce((g,v,_)=>g+((v-r.center[_])/r.radius[_])**2,0)<=1))return r.receiver;for(let f=0;f<3;f++){let g=i[f],v=i[(f+1)%3],_=v.map((M,b)=>M-g[b]),x=Math.hypot(..._);if(x&&Xs(r,g,_.map(M=>M/x),x))return r.receiver}let[a,o,l]=i.map(f=>f.map((g,v)=>(g-r.center[v])/r.radius[v])),c=o.map((f,g)=>f-a[g]),h=l.map((f,g)=>f-a[g]),d=(f,g)=>f.reduce((v,_,x)=>v+_*g[x],0),m=[c[1]*h[2]-c[2]*h[1],c[2]*h[0]-c[0]*h[2],c[0]*h[1]-c[1]*h[0]],u=d(m,m),p=d(m,a);if(u>1e-16&&p*p<=u){let f=m.map((E,A)=>E*p/u-a[A]),g=d(c,c),v=d(h,h),_=d(c,h),x=d(c,f),M=d(h,f),b=g*v-_*_,S=(x*v-M*_)/b,w=(M*g-x*_)/b;if(S>=0&&w>=0&&S+w<=1)return r.receiver}}}return null}var Ct={x:[-.4,1],y:1.15,z:[.7,2.3],reference:[.3,.65,1.5]},js=.05;function jl(s){return{...Ct,y:s,reference:[.3,s-.5,1.5]}}function po(s,e,t=[],n=-1/0){let i=e.bounds?.max[1]??Math.max(...e.triangles.flatMap(d=>d.points.map(m=>m[1]))),r=s.windowDistance==null?Math.max(js,Ct.y-i):Math.max(js,s.windowDistance/100),a=Math.max(-1/0,...t.flatMap(d=>[d.a,d.b,d.c,d.d].map(m=>m[1]))),o=s.windowWallY??i+r,l=Math.max(o,a+js),c=Math.max(0,n+.1-Ct.x[0]),h=jl(l);return{...h,x:h.x.map(d=>d+c),reference:[h.reference[0]+c,...h.reference.slice(1)],plantEdge:i,gap:l-i,limitedByFixture:l>o+1e-8}}function mo(s,e){if(!s.wallMountMeshes)return null;let t=s.wallMountMeshes.map(n=>{let i=e.meshes.find(r=>r.name===n);if(!i)throw new Error(`Missing wall mount CAD part: ${n}`);return Math.min(...i.v.filter((r,a)=>a%3===0))/1e4});return{wall:"left-wall",axis:0,coordinate:Math.min(...t)}}function ql(s,e){return e.cutoff&&(["original","linnea"].includes(s.podOptic)||e.podBeam!==(s.podBeam??30))||/light_output_placeholder/i.test(e.name)||s.model==="G2"&&/Reflector_(back|surface)/.test(e.name)?!1:!(["large","pendantPanel"].includes(s.mount)&&/Light_module_shell|Removable_top_cover|Yoke_side|Passive_suspension_crossbar/.test(e.name))}function fo(s,e,t){let n=1/0,i=-1/0,r=o=>{n=Math.min(n,o[1]),i=Math.max(i,o[1])},a=(o,l=c=>c)=>{for(let c of o)for(let h=0;h<c.v.length;h+=3)r(l(c.v.slice(h,h+3).map(d=>d/1e4)))};if(a(e.meshes.filter(o=>ql(s,o))),t.olive){a(e.baseMeshes,o=>cn(o,s.towerTurn));for(let[o,l]of t.olive.angles.entries())a(e.moduleMeshes,c=>cn(c,l,o)),o<2&&a(e.jointMeshes,c=>cn(c,l,o))}for(let o of[...t.boards,...t.surfaces,...t.olive?.collisionSurfaces??[]])for(let l of["a","b","c","d"])r(o[l]);for(let o of t.screenSupports)o.forEach(r);for(let o of t.sources){let l=t.source.type==="bulb",c=["large","pendantPanel"].includes(s.mount);if(!l&&!c)continue;let h=l?t.source.size[0]/1e3:t.mount.body[0]/1e3+.02,d=l?t.source.size[1]/1e3:t.mount.body[1]/1e3,m=l?(t.source.size[2]??t.source.drawHeight)/1e3+.045:.09;for(let u of[-h/2,h/2])for(let p of[-d/2,d/2])for(let f of[0,m])r(V(o.p,V(W(o.u,u),V(W(o.v,p),W(o.n,-f)))))}return{front:n,back:i}}function go(s,e){if(!e)return;let t=[0,e,0];for(let n of s.sources)n.p=V(n.p,t),n.anchor&&(n.anchor=V(n.anchor,t));for(let n of new Set([...s.boards,...s.surfaces,...s.olive?.collisionSurfaces??[]]))for(let i of["a","b","c","d"])n[i]=V(n[i],t);for(let n of s.screenSupports)for(let i=0;i<n.length;i++)n[i]=V(n[i],t);if(s.olive){let n=s.olive.fixture;s.olive.fixture={hit:(i,r,a)=>n.hit(j(i,t),r,a)}}}var Xn=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],Rt=s=>s*Math.PI/180,qs=(s,e)=>{let t=Rt(e);return[s[0]*Math.cos(t)+s[2]*Math.sin(t),s[1],-s[0]*Math.sin(t)+s[2]*Math.cos(t)]};function Wn(s,e,t,n,i="screen"){let r=j(e,s),a=j(n,s);return{a:s,b:e,c:t,d:n,u:r,v:a,uu:ne(r,r),vv:ne(a,a),n:Ve(Xn(r,a)),kind:i}}function Yl(s){let e=Rt(s),t=.165/e;return{radius:t,gap:2*(.03+t*Math.sin(e)),drop:t*(1-Math.cos(e))+4e-4,angle:e}}function Zl(s,e,t){let n=(s.screenLength??6)/100,i=(s.screenGap??1)/100,r=Rt(s.opening/2),a=(t.type==="bulb"?t.size[0]/2e3:Math.hypot(e.body[0],e.body[1])/2e3)+i;return{length:n,clearance:i,radius:a,depth:n*Math.cos(r),mouthRadius:a+n*Math.sin(r)}}function vo(s,e){let t=Wt[s.model],n=$n[s.mount],i=Qn[s.source],r=e.sources,a=0;if(t.install!==null){let T=s.model==="B3flex"?0:t.family==="Soltech"?e.anchor[2]/1e3:Math.max(...r.map(N=>N.center[2]/1e3))+(t.linnea?.015201:0);a=s.install/100-T}let o=s.model==="olive"?co(s,e):null,l=o?.sources??r.map(T=>{let N=T.n??qs([0,0,-1],T.tilt),B=T.u??qs([1,0,0],T.tilt),H=s.mount==="large"?(n.body[2]-26)/1e3:0;return{p:V(V(W(T.center,.001),[0,0,a]),W(N,H)),n:N,u:B,v:T.v??[0,1,0],tilt:T.tilt}});if(t.family==="Soltech"){let T=V(W(e.anchor,.001),[0,0,a]),N=n.type==="bulb"?(i.size[2]??i.drawHeight)/1e3+.045:.09;l.push({p:V(T,[0,0,-N]),n:[0,0,-1],u:[1,0,0],v:[0,1,0],tilt:0,anchor:T})}let c=Ma(s.mount,s.source).rotated;l.forEach(T=>{T.w=(i.emitterSize?.[0]??i.emitterDiameter??i.size[c?1:0])/1e3,T.d=(i.emitterSize?.[1]??i.emitterDiameter??i.size[c?0:1])/1e3,T.disc=i.type==="bulb"});let h=ma(s),d=Math.max(.09,Math.min(.3,h.height*.22)),m=(t.plantX??l.reduce((T,N)=>T+N.p[0],0)/l.length)+s.plantOffset/100,u=s.model==="V2"?l[0].p[1]:0;h.center=V(h.center,[m,u,d]),h.soil=[m,u,d],h.potHeight=d;let p=[],f=[],g=t.optic==="cone"?Zl(s,n,i):null;if(t.optic==="flex"){let T=Yl(s.canopy);for(let N of[-1,1])for(let B=0;B<40;B++){let H=te=>[N*(.03+T.radius*Math.sin(te)),a-4e-4-T.radius*(1-Math.cos(te))],[q,ee]=H(T.angle*B/40),[$,z]=H(T.angle*(B+1)/40);p.push(Wn([-.36,q,ee],[.36,q,ee],[.36,$,z],[-.36,$,z]))}}else if(t.optic==="trough"){let T=[.04,.07,.11][s.pose];for(let N=0;N<40;N++){let B=-.1+.2*N/40,H=-.1+.2*(N+1)/40,q=ee=>.7+a+T*(1-(ee/.1)**2);p.push(Wn([-.36,B,q(B)],[.36,B,q(B)],[.36,H,q(H)],[-.36,H,q(H)]))}}else if(t.optic==="flap"){let T=[0,0,.67],N=[[-.09,-.085,-.001],[.09,-.085,-.001],[.09,.085,-.001],[-.09,.085,-.001]];p.push(Wn(...N.map(B=>V(T,qs(B,s.flap)))))}else if(s.screen){let{radius:T,mouthRadius:N,depth:B}=g,H=N-T;for(let q of l){let ee=(z,te,ue)=>V(q.p,V(W(q.u,te*Math.cos(z)),V(W(q.v,te*Math.sin(z)),W(q.n,ue)))),$=Math.ceil(s.sector/6);for(let z=0;z<$;z++){let te=Rt(-s.sector/2+s.sector*z/$),ue=Rt(-s.sector/2+s.sector*(z+1)/$);p.push(Wn(ee(te,T,0),ee(ue,T,0),ee(ue,T+H,B),ee(te,T+H,B)))}if(t.family==="Soltech"){let z=ne(j(q.anchor,q.p),q.n)-.012,te=s.sector===360?[-120,0,120]:[-s.sector/2,0,s.sector/2];for(let ue of te)f.push([ee(Rt(ue),.008,z),ee(Rt(ue),T,z),ee(Rt(ue),T,0)])}}}let v=l.map(T=>Wn(...[[-T.w/2,-T.d/2],[T.w/2,-T.d/2],[T.w/2,T.d/2],[-T.w/2,T.d/2]].map(([N,B])=>V(T.p,V(W(T.u,N),W(T.v,B)))),"housing"));o&&v.push(...o.holders);let _=T=>{let N=pa(h,T);return(N[0]/h.rx)**2+(N[1]/h.ry)**2+(N[2]/h.rz)**2<1},x=io(h,s.plant,s.plantSize,s.leafTilt??0),M={sources:l,surfaces:p,boards:v,screenSupports:f,olive:o,mount:n,source:i},b=fo(s,e,M),S=mo(t,e),w=S?null:s.lampDistance,E=po(s,x,w==null?[...v,...p,...o?.collisionSurfaces??[],...t.pod?[{a:[0,b.back,0],b:[0,b.back,0],c:[0,b.back,0],d:[0,b.back,0]}]:[]]:[],S?.coordinate),A=w==null?0:E.y-b.back-w/100;go(M,A);let R={wallMount:S,y:A,gap:E.y-b.back-A,front:b.front+A,back:b.back+A},I=l.some(T=>[T.p,...[-1,1].flatMap(N=>[-1,1].map(B=>V(T.p,V(W(T.u,N*T.w/2),W(T.v,B*T.d/2)))))].some(_))||p.some(T=>[T.a,T.b,T.c,T.d,W(V(T.a,T.c),.5)].some(_))||ao(x,[...v,...p,...o?.collisionSurfaces??[]]),k=ho(1.6+(s.chairOffset??0)/100,E.y,Math.min(-1.7,R.front-.3),S?.coordinate);return{model:t,mount:n,source:i,sources:l,crown:h,leafGeometry:x,surfaces:p,screenSupports:f,screenDimensions:g,boards:v,zShift:a,collision:I,olive:o,fixture:t.pod?ga(e,a,A,!["original","linnea"].includes(s.podOptic),t.linnea?.94:s.podOptic==="lens"?.85:1,s.podBeam??30):t.innerFinish==="mirror"?va(e,a,A,t.customE27Controls?{material:s.material,reflectance:s.reflectance/100}:{}):o?.fixture,room:k,window:E,lampPlacement:R,roomCollision:uo(k,x)}}var _o={mf193:{name:"MiniFermer 1.9.3",cct:3500,lumens:[34,35.75,37.5],url:"https://minifermer.ru/product_2511.html"},mf194:{name:"MiniFermer 1.9.4",cct:4e3,lumens:[35,36.75,38.5],url:"https://minifermer.ru/product_2510.html"}},xo=320,yo=[.013,.015,.017],Mo=[.85,.925,1],Ys=[110,120,130];function Jl(s,e=1,t=100){let n=_o[s],i=n.lumens.map((a,o)=>xo*a*yo[o]*Mo[o]),r=i.map(a=>a*e*t/100);return{base:i,full:i.map(a=>a*e),fluxes:r,flux:r[1]}}function Kl(s){return Array.from({length:s},(e,t)=>({x:0,y:(t-(s-1)/2)*.22,w:.39,d:.18}))}function $l(s,e,t,n,i=1){let r=Ys.map(d=>ze.summarize(s,e,t,d,1,i)),a=(d,m)=>({mean:d.mean*m,center:d.center*m}),o=r.flatMap((d,m)=>n.map((u,p)=>({...a(d,u),angle:Ys[m],flux:u,level:p}))),l=d=>[Math.min(...o.map(m=>m[d])),Math.max(...o.map(m=>m[d]))],c=r[1],h=n[1];return{...c,...a(c,h),samples:c.samples.map(d=>({...d,value:d.value*h})),range:{mean:l("mean"),center:l("center")},scenarios:o}}var bo={modules:_o,ledCount:xo,photonFactors:yo,heatFactors:Mo,angles:Ys,output:Jl,layout:Kl,summarize:$l};function Ql(s,e=1){let n=Gt[s].watts.map((r,a)=>r*Or.efficacy[a]),i=n.map(r=>r*e);return{base:n,full:i,fluxes:i,flux:i[1]}}function ec(s,e=1){let t=Gt[s].size[0]/1e3;return Array.from({length:e},(n,i)=>({x:e===1?0:i%2===0?-.18:.18,y:e===4?i<2?-.18:.18:0,w:t,d:t,disc:!0}))}var hn={modules:Gt,angles:Or.angles,output:Ql,layout:ec,summarize:bo.summarize};function wr(s,e){let t=mn[s].rows;if(e<t[0][0]-1e-8||e>t.at(-1)[0]+1e-8)return null;let n=t.findIndex(o=>o[0]>=e-1e-8),i=t[n];if(n===0||Math.abs(e-i[0])<1e-8)return{voltage:i[1],ppf:i[2],exact:!0};let r=t[n-1],a=(e-r[0])/(i[0]-r[0]);return{voltage:r[1]+a*(i[1]-r[1]),ppf:r[2]+a*(i[2]-r[2]),exact:!1}}function So(s,e,t,n){let i=ei[e],r=i.currents.indexOf(t),a=wr(s,t);if(r<0)return{ok:!1,reason:"\u0422\u0430\u043A\u043E\u0439 \u043D\u043E\u043C\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0442\u043E\u043A \u043D\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442\u0441\u044F"};if(!a)return{ok:!1,reason:"\u041D\u0435\u0442 \u0434\u0430\u043D\u043D\u044B\u0445 \u043F\u043B\u0430\u0442\u044B \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0442\u043E\u043A\u0430"};let o=e==="ldd",l=a.voltage*(o?1:n),c=o?24*.97-3:i.maxV[r],h=a.voltage*t/1e3*n;if(l<i.minV||l>c)return{ok:!1,reason:`\u041D\u0443\u0436\u043D\u043E ${l.toFixed(2)} \u0412; \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D ${i.minV}\u2013${c.toFixed(2)} \u0412`,voltage:l,watts:h};let d=o?h/.85+2:h;return d>i.power+1e-8?{ok:!1,reason:o?"\u041D\u0443\u0436\u0435\u043D \u0431\u043E\u043B\u0435\u0435 \u043C\u043E\u0449\u043D\u044B\u0439 \u0411\u041F: \u0431\u044E\u0434\u0436\u0435\u0442 \u0441 \u0437\u0430\u043F\u0430\u0441\u043E\u043C >60 \u0412\u0442":"\u041F\u0440\u0435\u0432\u044B\u0448\u0435\u043D\u0430 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0434\u0440\u0430\u0439\u0432\u0435\u0440\u0430",voltage:l,watts:h,budget:d}:{ok:!0,voltage:l,watts:h,budget:d,headroom:c-l,reason:`\u041F\u043E \u0442\u0438\u043F. Vf: ${l.toFixed(2)} \u0412 \xB7 \u0437\u0430\u043F\u0430\u0441 \u0441\u0432\u0435\u0440\u0445\u0443 ${(c-l).toFixed(2)} \u0412`}}function tc(s){let e=mn[s.source],t=ei[s.driver],n=wr(s.source,s.current),i=So(s.source,s.driver,s.current,s.count);if(!i.ok)return{ok:!1,reason:i.reason,check:i};let r=s.driver==="ldd",a=r?s.current:s.current*s.dim/100;if(!r&&s.dim>0&&s.dim<6)return{ok:!1,reason:"LCM: \u0442\u043E\u043A \u043F\u0440\u0438 DIM \u043C\u0435\u0436\u0434\u0443 0 \u0438 6% \u043D\u0435 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0451\u043D \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u043E\u043C",check:i};let o=a===0?{ppf:0,voltage:0,exact:!0}:wr(s.source,a);if(!o)return{ok:!1,reason:`\u041D\u0435\u0442 PPF \u043F\u0440\u0438 ${a.toFixed(0)} \u043C\u0410. \u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u043F\u043B\u0430\u0442\u044B \u0440\u0430\u0441\u0447\u0451\u0442 \u043E\u0442 ${e.rows[0][0]} \u043C\u0410; \u0443\u0432\u0435\u043B\u0438\u0447\u044C DIM \u0438\u043B\u0438 \u0432\u044B\u0431\u0435\u0440\u0438 LDD.`,check:i};let l=o.voltage*s.count;if(!r&&a>0&&(l<t.minV||l>t.maxV[t.currents.indexOf(s.current)]))return{ok:!1,reason:"\u041D\u0430\u043F\u0440\u044F\u0436\u0435\u043D\u0438\u0435 \u043F\u0440\u0438 \u0443\u043C\u0435\u043D\u044C\u0448\u0435\u043D\u043D\u043E\u043C \u0442\u043E\u043A\u0435 \u0432\u043D\u0435 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D\u0430 LCM",check:i};let c=Array.from({length:s.count},(u,p)=>r?(p%2===0?s.dim:s.dim2)/100:1),h=c.map(u=>o.ppf*u),d=h.reduce((u,p)=>u+p,0),m=o.voltage*a/1e3*c.reduce((u,p)=>u+p,0);return{ok:!0,flux:d,fluxes:h,watts:m,current:a,voltage:r?o.voltage:l,basePPF:n.ppf*s.count,exact:o.exact,pwm:r,check:i}}var wo={modules:mn,drivers:ei,point:wr,fit:So,operate:tc};var Ks=24,To=1.78,nc=150,ic=600,rc="https://minifermer.ru/product_3950.html",sc="https://www.neumueller.com/datenblatt/seoulsemiconductor/STD_Datasheet_STWSC12S-E1H10000_231025_R1_2.pdf",ac="https://look.ams-osram.com/m/1c76048636e1819b/original/GH-CSSRM3-24.pdf",Eo=[{name:"\u043D\u0438\u0436\u043D\u0438\u0439",tj:85,whiteI:.5,whiteT:.87,redReference:5.05,redI:.85,redT:.94},{name:"\u0431\u0430\u0437\u043E\u0432\u044B\u0439",tj:55,whiteI:.51,whiteT:.94,redReference:5.42,redI:.86,redT:.98},{name:"\u0432\u0435\u0440\u0445\u043D\u0438\u0439",tj:25,whiteI:.52,whiteT:1,redReference:5.65,redI:.87,redT:1}],Tr=Eo.map(s=>({white:Ks*To*s.whiteI*s.whiteT,red:s.redReference*s.redI*s.redT})),Ao=[-.045,-.022,.022,.045].flatMap(s=>[-.05,-.03,-.01,.01,.03,.05].map(e=>[e,s]));function Js(s="mf36",e=1,t=100){let n=Tr.map(a=>a.white+a.red),i=n.map(a=>a*e),r=i.map(a=>a*t/100);return{base:n,full:i,fluxes:r,flux:r[1],components:Tr}}function Co(s){return Array.from({length:s},(e,t)=>({x:0,y:(t-(s-1)/2)*.16,w:.12,d:.12}))}function Ro(s,e){let t=Tr[e],n=t.white+t.red;return s.map(i=>({...i,points:[...Ao.map(([r,a])=>[r,a,t.white/Ks/n]),[0,0,t.red/n]]}))}function Io(s,e,t,n,i=1){let r=n.map((o,l)=>ze.summarize(Ro(s,l),e,t,120,o,i)),a=o=>[Math.min(...r.map(l=>l[o])),Math.max(...r.map(l=>l[o]))];return{...r[1],range:{mean:a("mean"),center:a("center")},scenarios:r}}var Po=[{height:20,ppfd:244},{height:30,ppfd:120},{height:40,ppfd:75},{height:50,ppfd:50}],Zs=null;function oc(){return Zs||(Zs=Po.map(s=>{let e=Io(Co(1),s.height/100,0,Js().fluxes);return{...s,calculated:e.center,range:e.range.center,delta:100*(e.center/s.ppfd-1),equivalentPPF:Js().flux*s.ppfd/e.center}})),Zs}var Lo={whiteCount:Ks,whiteReferencePPF:To,whiteCurrent:nc,redCurrent:ic,scenarios:Eo,components:Tr,whitePoints:Ao,url:rc,seoulURL:sc,osramURL:ac,output:Js,layout:Co,weightedGroups:Ro,summarize:Io,measurements:Po,comparison:oc};var jn={eraGreen18:{name:"\u042D\u0420\u0410 GREEN LINE \u0424\u0418\u0422\u041E-18W-PFR-GR",watts:18,ppf:36,cct:"4000 K",w:.575,d:.0345,ies:!0,url:"https://www.eraworld.ru/catalog/3087109",passport:"https://www.eraworld.ru/download/items/info/143124",geometry:"\u0420\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E \u0441\u0432\u0435\u0442\u044F\u0449\u0430\u044F\u0441\u044F \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u044C 575 \xD7 34,5 \u043C\u043C \u043F\u043E \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u0430\u043C IES. \u0412 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0435 \u0434\u043B\u0438\u043D\u0430 573 \u043C\u043C. \u0420\u0430\u0437\u043C\u0435\u0440 \u0438 \u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u043E\u0441\u0442\u044C \u0440\u0435\u0430\u043B\u044C\u043D\u043E\u0439 \u0438\u0437\u043B\u0443\u0447\u0430\u044E\u0449\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u0438 \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u044B."},eraE27_18:{name:"\u042D\u0420\u0410 FITO-18W-Ra90-E27",watts:18,ppf:36,cct:"4000 K",w:.11,d:.11,disc:!0,url:"https://www.eraworld.ru/catalog/2662882",passport:"https://www.eraworld.ru/download/items/info/36267",geometry:"\u0423\u0441\u043B\u043E\u0432\u043D\u044B\u0439 \u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0439\u0441\u044F \u0434\u0438\u0441\u043A \xD8110 \u043C\u043C \u043F\u043E \u0434\u0438\u0430\u043C\u0435\u0442\u0440\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0438\u0437 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438. \u042D\u0442\u043E \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0440\u0430\u0437\u043C\u0435\u0440 \u0438\u0437\u043B\u0443\u0447\u0430\u044E\u0449\u0435\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438. \u041B\u0430\u043C\u043F\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430 \u0432\u043D\u0438\u0437."},eraE27_25:{name:"\u042D\u0420\u0410 FITO-25W-Ra90-E27",watts:25,ppf:45,cct:"3800\u20134000 K",w:.065,d:.065,disc:!0,url:"https://www.eraworld.ru/catalog/3107707",passport:"https://www.eraworld.ru/download/items/info/145046",geometry:"\u0423\u0441\u043B\u043E\u0432\u043D\u044B\u0439 \u0440\u0430\u0432\u043D\u043E\u043C\u0435\u0440\u043D\u044B\u0439 \u0441\u0432\u0435\u0442\u044F\u0449\u0438\u0439\u0441\u044F \u0434\u0438\u0441\u043A \xD865 \u043C\u043C \u043F\u043E \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u0430\u043C 65 \xD7 65 \xD7 133 \u043C\u043C \u0432 \u043F\u0430\u0441\u043F\u043E\u0440\u0442\u0435; \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \xD860 \u043C\u043C. \u041E\u0431\u044A\u0451\u043C\u043D\u0430\u044F \u043A\u043E\u043B\u0431\u0430 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u0430 \u0434\u0438\u0441\u043A\u043E\u043C, \u0435\u0451 \u0440\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u0434\u0438\u0430\u0433\u0440\u0430\u043C\u043C\u0430 \u043D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430."}};var Do={url:"https://www.eraworld.ru/download/items/info/193992",retrieved:"2026-11-12",sha256:"d92754f8462fbff64200aee895cb94f62e6e77b2eb58b2426d55c7d589c1e049",units:"micromol/s/sr, per the IES MORE note; not candela",luminaire:"\u0424\u0418\u0422\u041E-18W-PFR-GR",lampFlux:-1,width:.575,length:.0345,height:.022,inputWatts:17.4,vertical:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,70,72,74,76,78,80,82,84,86,88,90,92,94,96,98,100,102,104,106,108,110,112,114,116,118,120,122,124,126,128,130,132,134,136,138,140,142,144,146,148,150,152,154,156,158,160,162,164,166,168,170,172,174,176,178,180],horizontal:[0,10,20,30,40,50,60,70,80,90],intensities:[[10.83,10.82,10.79,10.77,10.71,10.66,10.57,10.48,10.37,10.26,10.13,9.978,9.826,9.655,9.464,9.27,9.065,8.84,8.6,8.36,8.101,7.839,7.557,7.271,6.982,6.689,6.388,6.08,5.775,5.463,5.139,4.846,4.538,4.233,3.948,3.651,3.377,3.103,2.844,2.585,2.33,2.09,1.865,1.645,1.439,1.26,1.089,.9327,.7957,.6777,.5672,.4721,.3921,.3236,.2665,.2246,.198,.1713,.1523,.1294,.118,.118,.118,.118,.118,.118,.118,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1294,.1218,.118,.118,.1104,.1028,.118,.1218,.1371],[10.83,10.83,10.79,10.75,10.71,10.65,10.57,10.48,10.37,10.25,10.12,9.978,9.826,9.647,9.464,9.266,9.053,8.84,8.608,8.353,8.105,7.839,7.557,7.271,6.982,6.689,6.388,6.08,5.771,5.463,5.139,4.839,4.538,4.233,3.94,3.651,3.377,3.103,2.836,2.585,2.322,2.09,1.858,1.637,1.439,1.253,1.081,.9251,.7881,.67,.5634,.4645,.3921,.3236,.2589,.2322,.198,.1713,.1523,.1294,.1104,.1104,.1104,.118,.118,.118,.118,.118,.118,.118,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1218,.1218,.118,.1104,.1104,.1104,.118,.1218,.1371],[10.83,10.82,10.79,10.75,10.71,10.65,10.57,10.48,10.37,10.25,10.12,9.986,9.818,9.655,9.464,9.27,9.053,8.84,8.608,8.353,8.101,7.831,7.565,7.271,6.974,6.689,6.388,6.072,5.771,5.455,5.139,4.839,4.53,4.23,3.94,3.651,3.373,3.099,2.829,2.577,2.315,2.075,1.85,1.629,1.431,1.241,1.077,.9175,.7881,.6662,.5558,.4645,.3845,.316,.2589,.2246,.198,.1713,.1447,.1218,.118,.118,.118,.118,.118,.118,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1218,.1218,.118,.1104,.1104,.1104,.118,.1218,.1294],[10.83,10.82,10.8,10.75,10.71,10.65,10.57,10.48,10.37,10.25,10.13,9.978,9.818,9.647,9.464,9.266,9.053,8.832,8.6,8.36,8.101,7.831,7.557,7.271,6.982,6.681,6.388,6.072,5.771,5.455,5.132,4.839,4.53,4.23,3.933,3.647,3.365,3.091,2.825,2.562,2.303,2.071,1.835,1.618,1.42,1.226,1.055,.9061,.7728,.651,.5482,.4607,.3769,.316,.2589,.2208,.1904,.1637,.1447,.1218,.1104,.1104,.1104,.1104,.118,.118,.118,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1294,.1218,.1218,.1294,.1218,.118,.1104,.118,.1104,.118,.1218,.1218],[10.84,10.82,10.79,10.75,10.71,10.65,10.57,10.48,10.37,10.25,10.12,9.978,9.826,9.647,9.464,9.259,9.053,8.832,8.608,8.353,8.094,7.827,7.546,7.271,6.971,6.674,6.373,6.065,5.771,5.448,5.132,4.824,4.523,4.222,3.925,3.64,3.35,3.076,2.81,2.551,2.288,2.048,1.816,1.603,1.397,1.214,1.047,.8985,.7614,.6434,.533,.4454,.3693,.3008,.2551,.2132,.1904,.1637,.1371,.118,.1028,.1028,.1028,.1104,.1104,.1104,.118,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1218,.1218,.118,.1104,.1104,.118,.1218,.1218],[10.84,10.82,10.8,10.75,10.71,10.65,10.57,10.48,10.37,10.26,10.12,9.978,9.826,9.647,9.464,9.266,9.053,8.832,8.6,8.353,8.094,7.831,7.553,7.264,6.974,6.674,6.373,6.057,5.764,5.44,5.124,4.824,4.515,4.214,3.921,3.624,3.343,3.068,2.794,2.535,2.277,2.037,1.808,1.584,1.378,1.199,1.028,.8756,.7462,.632,.5292,.4378,.3617,.2931,.2475,.2056,.1789,.1561,.1294,.118,.1028,.1028,.1028,.1028,.1028,.1104,.1104,.1104,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1294,.1218,.1218,.118,.1104,.1104,.1104,.1218,.1218],[10.84,10.82,10.8,10.75,10.71,10.64,10.57,10.48,10.37,10.25,10.12,9.978,9.818,9.647,9.464,9.266,9.053,8.832,8.592,8.345,8.094,7.831,7.553,7.264,6.971,6.674,6.373,6.057,5.756,5.44,5.12,4.816,4.508,4.207,3.906,3.617,3.331,3.057,2.783,2.52,2.261,2.022,1.789,1.568,1.371,1.184,1.013,.8642,.7348,.6167,.5139,.4264,.3502,.2817,.2322,.198,.1713,.1523,.1294,.1104,.0952,.0952,.1028,.1028,.1028,.1104,.1104,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1294,.1294,.1294,.1294,.1294,.1218,.118,.1104,.1104,.1104,.118,.1218],[10.83,10.82,10.8,10.75,10.71,10.66,10.57,10.48,10.37,10.25,10.12,9.978,9.826,9.647,9.457,9.266,9.053,8.832,8.592,8.345,8.086,7.827,7.546,7.256,6.971,6.666,6.358,6.057,5.756,5.433,5.12,4.812,4.504,4.199,3.898,3.613,3.324,3.042,2.775,2.509,2.246,2.006,1.782,1.561,1.355,1.173,1.009,.8566,.7271,.6091,.5063,.4112,.335,.2741,.2208,.1904,.1637,.1447,.1294,.1104,.1028,.1028,.1028,.1028,.1104,.1104,.1104,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1294,.1294,.1294,.1294,.1294,.1294,.1218,.118,.118,.1104,.1104,.118,.1218],[10.85,10.82,10.79,10.76,10.71,10.64,10.57,10.48,10.37,10.25,10.12,9.978,9.818,9.647,9.457,9.259,9.046,8.832,8.592,8.345,8.094,7.827,7.546,7.256,6.963,6.666,6.365,6.057,5.749,5.433,5.113,4.812,4.504,4.195,3.891,3.605,3.316,3.042,2.768,2.509,2.246,2.006,1.774,1.557,1.351,1.165,.9936,.849,.7043,.5558,.4378,.3579,.2893,.2398,.198,.1713,.1523,.1371,.1218,.1104,.1028,.1028,.1028,.1104,.1104,.1104,.118,.118,.118,.118,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1294,.1294,.1294,.1371,.1294,.1294,.1218,.118,.118,.1104,.1104,.118,.1218],[10.85,10.82,10.79,10.75,10.71,10.65,10.57,10.48,10.37,10.26,10.12,9.978,9.818,9.647,9.457,9.259,9.053,8.832,8.592,8.345,8.079,7.82,7.553,7.256,6.963,6.666,6.358,6.049,5.749,5.433,5.113,4.804,4.496,4.195,3.891,3.605,3.324,3.034,2.775,2.509,2.246,2.006,1.782,1.549,1.351,1.165,.9936,.849,.7043,.5139,.4112,.3426,.2817,.2322,.198,.1713,.1561,.1371,.1218,.1104,.1028,.1028,.1028,.1104,.1104,.1104,.1104,.1104,.1218,.1218,.1218,.1218,.1218,.1218,.1294,.1294,.1294,.1294,.1371,.1371,.1371,.1371,.1371,.1294,.1218,.1218,.118,.118,.118,.118,.1218]]};var $s=s=>s*Math.PI/180;function lc(s,e,t,n){return t*(Math.cos(s)-Math.cos(e))+(n-t)/(e-s)*(Math.sin(e)-Math.sin(s)-(e-s)*Math.cos(e))}function Uo(s){let{vertical:e,horizontal:t,intensities:n}=s;function i(c=0,h=180){let d=n.map(u=>{let p=0;for(let f=0;f<e.length-1;f++){let g=Math.max(c,e[f]),v=Math.min(h,e[f+1]);if(v<=g)continue;let _=x=>u[f]+(u[f+1]-u[f])*(x-e[f])/(e[f+1]-e[f]);p+=lc($s(g),$s(v),_(g),_(v))}return p}),m=0;for(let u=0;u<t.length-1;u++)m+=(d[u]+d[u+1])/2*$s(t[u+1]-t[u]);return 4*m}function r(c,h){let d=0,m=c.length-1;for(;m-d>1;){let u=d+m>>1;c[u]>h?m=u:d=u}return[d,Math.min(1,Math.max(0,(h-c[d])/(c[d+1]-c[d])))]}function a(c,h){let d=Math.max(0,Math.min(180,c*180/Math.PI)),m=Math.atan2(Math.abs(Math.sin(h)),Math.abs(Math.cos(h)))*180/Math.PI,[u,p]=r(e,d),[f,g]=r(t,m),v=_=>_[u]+(_[u+1]-_[u])*p;return v(n[f])*(1-g)+v(n[f+1])*g}let o=i();if(!(o>0))throw new Error("IES has no emitted flux");function l(c){let h=c[0]/2,d=c.findIndex(m=>m<=h);return d<=0?null:2*(e[d-1]+(e[d]-e[d-1])*(c[d-1]-h)/(c[d-1]-c[d]))}return{id:"era-green-line-18-ies",total:o,upwardFraction:i(90,180)/o,fwhm:[l(n[0]),l(n.at(-1))],intensity:a,normalizedIntensity:(c,h)=>a(c,h)/o}}var qn=Uo(Do),No=[110,120,130];function cc(s,e){let t=jn[s];return Array.from({length:e},(n,i)=>({x:t.ies||e===1?0:i%2===0?-.18:.18,y:t.ies?(i-(e-1)/2)*.16:e===4?i<2?-.18:.18:0,w:t.w,d:t.d,disc:!!t.disc}))}function hc(s,e,t,n,i,r=1){if(jn[s].ies){let l=ze.summarize(e,t,n,qn,i,r),c=e.map(h=>({...h,points:[[0,0,1]]}));return{...l,pointAlternative:ze.summarize(c,t,n,qn,i,r)}}let a=No.map(l=>ze.summarize(e,t,n,l,i,r)),o=l=>[Math.min(...a.map(c=>c[l])),Math.max(...a.map(c=>c[l]))];return{...a[1],scenarios:a,range:{mean:o("mean"),center:o("center")}}}var Qs={modules:jn,curve:qn,assumedAngles:No,layout:cc,summarize:hc,angle:s=>jn[s].ies?(qn.fwhm[0]+qn.fwhm[1])/2:120};var uc=131072,ea=1e-7,Vt=2*Math.PI;function Yn(s,e){let t=0,n=1/e;for(;s;)t+=s%e*n,s=Math.floor(s/e),n/=e;return t}function Er(s){let e=s|0;return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function Oo(s,e){if(s.enabled===!1){let r=Oo({...s,enabled:!0},e);return{...r,fluxes:r.fluxes.map(()=>0),note:"\u041F\u0438\u0442\u0430\u043D\u0438\u0435 \u043B\u0430\u043C\u043F\u044B \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E. "+r.note}}if(pt[s.source]){let r=pt[s.source];return{fluxes:r.ppfLevels.map(a=>a*e),curves:Array(3).fill("linnea30"),note:r.evidence+" \u041B\u0438\u043D\u0437\u044B: \u0430\u043F\u043F\u0440\u043E\u043A\u0441\u0438\u043C\u0430\u0446\u0438\u044F \u0434\u0430\u043D\u043D\u044B\u0445 LEDiL 28\xB0 FWHM / 57\xB0 FWTM, 94% \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0434\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430, \u043D\u0435 IES \u0438 \u043D\u0435 near-field \u0444\u0430\u0439\u043B. \u041F\u0443\u0447\u043E\u043A 30\xB0 \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u0440\u0435\u0448\u0451\u0442\u043A\u043E\u0439 \u0438 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u0438 \u043F\u043E\u0433\u043B\u043E\u0449\u0430\u044E\u0449\u0438\u0445 \u0441\u0442\u0435\u043D\u043A\u0430\u0445."}}if(mt[s.source]){let r=mt[s.source];return{fluxes:r.ppfLevels.map(a=>a*e),curves:Array(3).fill(s.podOptic==="lens"?20:120),note:r.evidence+(s.podOptic==="lens"?" \u0413\u0438\u043F\u043E\u0442\u0435\u0437\u0430 \u043B\u0438\u043D\u0437\u044B: 20\xB0 FWHM, 85% \u043F\u0440\u043E\u043F\u0443\u0441\u043A\u0430\u043D\u0438\u044F, \u0432\u044B\u0445\u043E\u0434\u043D\u043E\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0448\u0438\u0440\u0438\u043D\u043E\u0439 2,8 \u043C\u043C. \u0420\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u043B\u0438\u043D\u0437\u0430 \u0438 \u0435\u0451 \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u044B \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u044B. \u041A\u0430\u0441\u0441\u0435\u0442\u0430 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u0442\u0440\u0430\u0441\u0441\u0438\u0440\u043E\u0432\u043A\u0435.":" LED: \u043F\u0440\u043E\u0444\u0438\u043B\u044C 120\xB0 FWHM. \u0418\u0442\u043E\u0433\u043E\u0432\u044B\u0439 \u043F\u0443\u0447\u043E\u043A \u0444\u043E\u0440\u043C\u0438\u0440\u0443\u0435\u0442 \u0440\u0435\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u043E\u0433\u043B\u043E\u0449\u0430\u044E\u0449\u0430\u044F \u043A\u0430\u0441\u0441\u0435\u0442\u0430 CAD, \u0430 \u043D\u0435 \u043E\u0431\u0440\u0435\u0437\u043A\u0430 \u0444\u0443\u043D\u043A\u0446\u0438\u0438 \u044F\u0440\u043A\u043E\u0441\u0442\u0438.")}}if(ft[s.source]){let r=ft[s.source],a=Wt[s.model]?.customE27Controls&&[30,40,60].includes(s.beamAngle)?s.beamAngle:r.angle;return{fluxes:r.ppfLevels.map(o=>o*e),curves:[a,a,a],note:r.evidence.replace("\u043F\u0443\u0447\u043E\u043A 60\xB0",`\u043F\u0443\u0447\u043E\u043A ${a}\xB0`).replace("\u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u043A\u0438 \u0442\u0440\u0430\u0441\u0441\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E",Wt[s.model]?.customE27Controls?"\u0441\u0442\u0435\u043D\u043A\u0438 \u0442\u0440\u0430\u0441\u0441\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u0441 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0439 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C\u044E":"\u0437\u0435\u0440\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u043A\u0438 \u0442\u0440\u0430\u0441\u0441\u0438\u0440\u0443\u044E\u0442\u0441\u044F \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E")+" \u0428\u0442\u0430\u0442\u043D\u043E\u0435 \u0434\u0438\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u043E: \u0434\u043B\u044F \u0441\u0440\u0430\u0432\u043D\u0435\u043D\u0438\u044F \u0432\u0441\u0435 \u0442\u0440\u0438 \u043B\u0430\u043C\u043F\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442 \u043D\u0430 \u0441\u0432\u043E\u0435\u0439 \u043F\u043E\u043B\u043D\u043E\u0439 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438."}}if(Ht[s.source]){let r=Ht[s.source];return{fluxes:r.ppfLevels.map(a=>a*e*s.dim/100),curves:[r.angle,r.angle,r.angle],note:`${r.part}: ${r.current} \u043C\u0410 \u043F\u0440\u0438 100%. ${r.evidence} \u042F\u0440\u043A\u043E\u0441\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u043D\u043E \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0435\u0442 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u0438 PPF \u043B\u0438\u043D\u0435\u0439\u043D\u043E; \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u044B\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u0442\u043E\u043A\u043E\u0432\u044B\u0439 \u0434\u0440\u0430\u0439\u0432\u0435\u0440 \u0441 PWM \u0442\u0440\u0435\u0431\u0443\u0435\u0442 \u043F\u043E\u0434\u0431\u043E\u0440\u0430. \u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u043F\u043E\u0441\u0430\u0434\u043E\u0447\u043D\u043E\u0433\u043E \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 COB \u0432 \u044D\u0442\u043E\u0439 \u0433\u043E\u043B\u043E\u0432\u043A\u0435.`}}if(hn.modules[s.source]){let r=hn.output(s.source,e),a=hn.modules[s.source];return{fluxes:hn.angles.flatMap(()=>r.fluxes),curves:hn.angles.flatMap(o=>r.fluxes.map(()=>o)),note:`PPF \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u043E\u0436\u0435\u043D: ${a.watts.join(" / ")} \u0412\u0442 \xD7 1,5 / 1,9 / 2,3 \u043C\u043A\u043C\u043E\u043B\u044C/\u0414\u0436 \u0432\u0441\u0435\u0439 \u043B\u0430\u043C\u043F\u044B. \u0414\u0435\u0432\u044F\u0442\u044C \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0439 \u043F\u043E\u0442\u043E\u043A\u0430 \u0438 \u043F\u0443\u0447\u043A\u043E\u0432 110 / 120 / 130\xB0. \u042D\u0442\u043E \u043D\u0435 \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u043D\u044B\u0439 \u0434\u0438\u0430\u043F\u0430\u0437\u043E\u043D. \u0412\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435, DIM \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D; \u044F\u0440\u043A\u043E\u0441\u0442\u044C 100%. \u0417\u0430\u043C\u0435\u0440\u044B \u0432 \u043E\u0442\u0440\u0430\u0436\u0430\u044E\u0449\u0435\u043C Mylar-\u0431\u043E\u043A\u0441\u0435 \u043D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u043E\u0434\u0433\u043E\u043D\u043A\u0438.`}}if(s.source==="mf36")return{fluxes:Lo.output("mf36",e,s.dim).fluxes,curves:[120,120,120],note:"PPF \u043F\u043E \u0442\u0440\u0451\u043C \u0441\u0446\u0435\u043D\u0430\u0440\u0438\u044F\u043C Seoul + Osram. PWM \u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u043E\u0433\u043E \u0432\u043D\u0435\u0448\u043D\u0435\u0433\u043E \u0434\u0440\u0430\u0439\u0432\u0435\u0440\u0430 \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u0442\u0441\u044F; \u0435\u0433\u043E \u043C\u043E\u0434\u0435\u043B\u044C \u0435\u0449\u0451 \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u0430."};if(s.source.startsWith("era")){let r=Qs.modules[s.source].ppf*e;return{fluxes:[r,r,r],curves:Qs.assumedAngles,note:"PPF \u0438\u0437\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0435\u043B\u044F; \u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u043C\u044B\u0445 \u043F\u0443\u0447\u043A\u0430 110 / 120 / 130\xB0. \u0428\u0442\u0430\u0442\u043D\u043E\u0435 \u0434\u0438\u043C\u043C\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043E\u0442\u0441\u0443\u0442\u0441\u0442\u0432\u0443\u0435\u0442."}}let t=s.sourceCurrent??350,n=wo.point(s.source,t),i=n.ppf*e*s.dim/100;return{fluxes:[i,i,i],curves:["lm301b","lm301b","lm301b"],note:t!==350?`${t} \u043C\u0410 \u043D\u0430 \u043F\u043B\u0430\u0442\u0443: ${n.ppf.toFixed(2)} \u043C\u043A\u043C\u043E\u043B\u044C/\u0441 \u0438 ${(t*n.voltage/1e3).toFixed(2)} \u0412\u0442 \u043F\u0440\u0438 100%. PWM \u043F\u0440\u0438 \u043F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u043E\u043C \u0442\u043E\u043A\u0435 \u2014 \u0434\u043E\u043F\u0443\u0449\u0435\u043D\u0438\u0435. \u041F\u0440\u0435\u0436\u043D\u0438\u0439 LDD-350H \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0442\u043E\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442; \u043F\u0438\u0442\u0430\u043D\u0438\u0435, \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043A\u0430\u043D\u0430\u043B\u043E\u0432 \u0438 \u043E\u0445\u043B\u0430\u0436\u0434\u0435\u043D\u0438\u0435 \u0442\u0440\u0435\u0431\u0443\u044E\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u043E\u0434\u0431\u043E\u0440\u0430.`:s.model==="olive"?"6 \u043F\u043B\u0430\u0442 COMPACT 21, \u043F\u043E \u0434\u0432\u0435 \u043D\u0430 \u0431\u043B\u043E\u043A, 350 \u043C\u0410. PPF \u0434\u043E \u043F\u0430\u043D\u0435\u043B\u0435\u0439: 54,06 \u043C\u043A\u043C\u043E\u043B\u044C/\u0441 \u043F\u0440\u0438 100%; \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u044C \u043F\u043B\u0430\u0442 16,8 \u0412\u0442. \u041F\u0440\u043E\u0435\u043A\u0442 \u043F\u0438\u0442\u0430\u043D\u0438\u044F: \u0442\u0440\u0438 \u0432\u043D\u0435\u0448\u043D\u0438\u0445 LDD-350H, \u043F\u043E \u0434\u0432\u0435 \u043F\u043B\u0430\u0442\u044B \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u043D\u0430 \u043A\u0430\u043D\u0430\u043B (\u0442\u0438\u043F. 16 \u0412), \u043E\u0431\u0449\u0438\u0439 \u0411\u041F 24 \u0412; PWM \u043D\u0430 \u043D\u0430\u0448\u0435\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435. \u0421\u0435\u0439\u0447\u0430\u0441 \u044F\u0440\u043A\u043E\u0441\u0442\u044C \u043E\u0431\u0449\u0430\u044F. \u041D\u0430\u0433\u0440\u0435\u0432 \u043A\u0430\u0441\u0441\u0435\u0442\u044B \u0438 \u0440\u0430\u0437\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u044F \u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u044B.":`350 \u043C\u0410 \u043D\u0430 \u043F\u043B\u0430\u0442\u0443, ${n.ppf.toFixed(2)} \u043C\u043A\u043C\u043E\u043B\u044C/\u0441 \u043F\u0440\u0438 100%. \u0412\u043D\u0435\u0448\u043D\u0438\u0439 LDD-350H + \u0411\u041F 24 \u0412, \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u0430\u043D\u0430\u043B \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u043A\u0443; DIM \u0447\u0435\u0440\u0435\u0437 PWM. \u0422\u0435\u043F\u043B\u043E\u0432\u043E\u0439 \u0440\u0430\u0441\u0447\u0451\u0442 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u0435\u043D.`}}function dc(s){return s.flatMap(e=>[[e.a,e.b,e.c],[e.a,e.c,e.d]].map(([t,n,i])=>{let r=j(n,t),a=j(i,t);return{a:t,e1:r,e2:a,n:Ve(Xn(r,a)),kind:e.kind}}))}function pc(s,e,t){let[n,i,r]=e,[a,o,l]=t.e2,c=i*l-r*o,h=r*a-n*l,d=n*o-i*a,m=t.e1[0]*c+t.e1[1]*h+t.e1[2]*d;if(Math.abs(m)<1e-12)return 1/0;let u=s[0]-t.a[0],p=s[1]-t.a[1],f=s[2]-t.a[2],g=(u*c+p*h+f*d)/m;if(g<0||g>1)return 1/0;let v=p*t.e1[2]-f*t.e1[1],_=f*t.e1[0]-u*t.e1[2],x=u*t.e1[1]-p*t.e1[0],M=(n*v+i*_+r*x)/m;if(M<0||g+M>1)return 1/0;let b=(a*v+o*_+l*x)/m;return b>ea?b:1/0}function Fo(s,e,t,n,i){if(ne(s,e)>0&&(e=W(e,-1)),t==="mirror")return j(s,W(e,2*ne(s,e)));let r=Ve(Xn(Math.abs(e[2])<.9?[0,0,1]:[0,1,0],e)),a=Xn(e,r),o=Math.sqrt(n),l=Vt*i;return V(W(e,Math.sqrt(1-n)),V(W(r,o*Math.cos(l)),W(a,o*Math.sin(l))))}function mc(s,e,t,n,i,r=1,a=24){let o=e,l=t,c=s.fixture?.initialTransmission??1,h=1-c,d=0,m=[o];for(let u=0;u<=a;u++){let p=ke(s.leafBVH,o,l),f=p?.distance??1/0,g=null;for(let S of s.triangles){let w=pc(o,l,S);w<f&&(f=w,g=S)}let v=s.fixture?.hit(o,l,f);v&&(f=v.distance,g=v);let _=s.room?.hit(o,l,f);if(_&&(f=_.distance,g=_),!Number.isFinite(f))return{kind:"room",weight:c,absorbed:h,path:[...m,V(o,W(l,1.2))],bounces:d};let x=V(o,W(l,f));if(m.push(x),g?.kind==="room")return{kind:"room",weight:c,absorbed:h,path:m,point:x,roomHit:g,bounces:d};if(!g)return{kind:"target",weight:c,absorbed:h,path:m,point:x,leaf:p?.leaf,patch:p?.patch,side:p?.side,bounces:d};if(g.kind==="housing")return{kind:"housing",weight:c,absorbed:h,path:m,bounces:d};if(g.kind==="clear"||g.kind==="frost"){if(h+=c*(1-g.transmission),c*=g.transmission,c<1e-10||u===a)return{kind:"residual",weight:c,absorbed:h,path:m,bounces:d};g.kind==="frost"&&(l=Fo(W(l,-1),g.n,"diffuse",Er(r+u*1777),Er(r+900001+u*3331))),o=V(x,W(l,ea*4));continue}let M=g.material??n,b=g.reflectance??i;if(M==="absorb")return{kind:"screen",weight:c,absorbed:h,path:m,bounces:d};if(h+=c*(1-b),c*=b,c<1e-10||u===a)return{kind:"residual",weight:c,absorbed:h,path:m,bounces:u+1};l=Fo(l,g.n,M,Er(r+u*1777),Er(r+900001+u*3331)),d++,o=V(x,W(l,ea*4))}}function Ar(s,e,t=uc){let n=Oo(s,e.sources.length),i=n.fluxes.length,r=Math.floor(i/2),a={triangles:dc([...e.surfaces,...e.boards]),fixture:e.fixture,room:e.room,leafBVH:Ae(e.leafGeometry.triangles)},o=e.leafGeometry.patches.flatMap(_=>[0,1].map(x=>({leaf:_.leaf,patch:_.id,side:x,area:_.area,power:Array(i).fill(0),hits:0}))),l=Array.from({length:i},()=>({target:0,room:0,screen:0,housing:0,residual:0,returned:0,total:0})),c=[],h=Math.max(1,Math.floor(t/512)),d=["chair","cat","walls","floor","escape"],m=Object.fromEntries(d.map(_=>[_,Array(i).fill(0)])),u=Object.fromEntries(d.map(_=>[_,0])),p=new Map;for(let _=1;_<=t;_++){let x=e.sources[Math.min(e.sources.length-1,Math.floor(Yn(_,5)*e.sources.length))],M=Yn(_,7),b=Yn(_,11),S=Yn(_,2),w=Vt*Yn(_,3),E=Math.sqrt(1-S*S),A=(M-.5)*x.w,R=(b-.5)*x.d;x.disc&&(A=Math.sqrt(M)*x.w/2*Math.cos(Vt*b),R=Math.sqrt(M)*x.d/2*Math.sin(Vt*b));let I=V(x.p,V(W(x.u,A),W(x.v,R))),k=V(W(x.n,S),V(W(x.u,E*Math.cos(w)),W(x.v,E*Math.sin(w)))),T=mc(a,I,k,s.material,s.reflectance/100,_),N=-1,B=T.roomHit?.receiver??"escape";T.kind==="room"&&u[B]++,T.kind==="target"&&(N=T.patch*2+T.side,o[N].hits++);for(let H=0;H<i;H++){let q=Vt*Kn(n.curves[H],S,w)/t;l[H].total+=q,l[H].screen+=q*T.absorbed,l[H][T.kind]+=q*T.weight,T.kind==="room"&&(m[B][H]+=q*T.weight),N>=0&&(o[N].power[H]+=q*T.weight,T.bounces&&(l[H].returned+=q*T.weight))}if(T.roomHit&&B!=="escape"){let H=T.point,q=T.roomHit.object+":"+H.map(z=>Math.floor(z/.05)).join(":"),ee=Vt*Kn(n.curves[r],S,w)/t*T.weight,$=p.get(q);$||($={point:[0,0,0],normal:[0,0,0],weight:0,receiver:B},p.set(q,$)),$.weight+=ee;for(let z=0;z<3;z++)$.point[z]+=H[z]*ee,$.normal[z]+=T.roomHit.normal[z]*ee}_%h===0&&c.length<512&&c.push({points:T.path,kind:T.kind,reflected:T.bounces>0,receiver:T.roomHit?.receiver,strength:Vt*Kn(n.curves[r],S,w)*n.fluxes[r]*T.weight})}let f=o.reduce((_,x)=>_+x.area,0),g=l.map((_,x)=>{let M=_.total,b=Object.fromEntries(Object.entries(_).map(([S,w])=>[S,w/M]));return{budget:b,mean:b.target*n.fluxes[x]/f,flux:n.fluxes[x]}});return o.forEach(_=>{_.ppfd=_.area>0?_.power[r]/l[r].total*n.fluxes[r]/_.area:0}),{receiver:"leaves",leaves:e.leafGeometry.leaves.map(_=>{let x=[0,1].map(M=>{let b=_.patches.map(w=>o[w*2+M]),S=n.fluxes.map((w,E)=>b.reduce((A,R)=>A+R.power[E],0)/l[E].total*w/_.area);return{mean:S[r],values:S,range:[Math.min(...S),Math.max(...S)],hits:b.reduce((w,E)=>w+E.hits,0)}});return{id:_.id,area:_.area,sides:x}}),output:n,metrics:g,bins:o,rays:c,room:e.room?{fractions:Object.fromEntries(d.map(_=>[_,m[_].map((x,M)=>x/l[M].total)])),hits:u,splats:[...p.values()].filter(_=>_.weight>0).map(_=>({point:_.point.map(x=>x/_.weight),normal:Ve(_.normal),power:_.weight/l[r].total*n.fluxes[r],receiver:_.receiver}))}:null,area:f,rayCount:t,middle:r,mean:g[r].mean,range:[Math.min(...g.map(_=>_.mean)),Math.max(...g.map(_=>_.mean))]}}var ta=.05,fc=262144;function gc(s){let e=[s.crown.center[0],s.crown.center[1],s.leafGeometry?.bounds?.max[2]??s.crown.center[2]+s.crown.rz],t=r=>[e[0]+ta*Math.cos(r*2*Math.PI/64),e[1]+ta*Math.sin(r*2*Math.PI/64),e[2]],n=Array.from({length:64},(r,a)=>[e,t(a),t(a+1)]),i=n.reduce((r,a)=>r+Hn(...a),0);return{center:e,radius:ta,area:i,leaves:[{id:0,area:i,patches:[0]}],patches:[{id:0,leaf:0,area:i,triangles:n}],triangles:n.map(r=>({points:r,leaf:0,patch:0}))}}function Bo(s,e,t=fc){let n=gc(e),r=Ar({...s,receiver:"leaves"},{...e,leafGeometry:n},t).leaves[0].sides[0];return{center:n.center,radius:n.radius,area:n.area,mean:r.mean,range:r.range,hits:r.hits,lowSample:r.hits<100,rayCount:t}}var ko=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],zo=[[-15,25],[0,35],[15,25]].map(([s,e])=>(s*=Math.PI/180,e*=Math.PI/180,[Math.sin(s)*Math.cos(e),Math.cos(s)*Math.cos(e),Math.sin(e)]));var Go=(s,e,t)=>[[s[0],t,e[0]],[s[1],t,e[0]],[s[1],t,e[1]],[s[0],t,e[1]]];function Ho(s,e,t){let n=[];for(let o=0;o<t.length;o++){let l=t[o],c=t[(o+1)%t.length],h=ne(e,j(l,s)),d=ne(e,j(c,s));h>=0&&n.push(l),h>=0!=d>=0&&n.push(V(l,W(j(c,l),h/(h-d))))}if(n.length<3)return{weight:0};let i=n.map(o=>Ve(j(o,s))),r=0;for(let o=0;o<i.length;o++){let l=i[o],c=i[(o+1)%i.length],h=ko(l,c),d=Math.hypot(...h);d>1e-12&&(r+=ne(e,h)*Math.atan2(d,Math.max(-1,Math.min(1,ne(l,c))))/d/2)}let a=n.reduce((o,l)=>V(o,W(l,1/n.length)),[0,0,0]);return{weight:Math.abs(r),center:a}}function vc(s,e,t=Ct){return s[1]>=t.y?0:Ho(s,e,Go(t.x,t.z,t.y)).weight}function _c(s,e,{columns:t=6,rows:n=6}={},i=()=>!0,r=Ct){if(s[1]>=r.y)return{diffuse:0,beam:0};let a=r.y-s[1],o=(m,u,p)=>{let f=Math.atan((m[0]-u)/a),g=Math.atan((m[1]-u)/a);return Array.from({length:p+1},(v,_)=>u+a*Math.tan(f+(g-f)*_/p))},l=o(r.x,s[0],t),c=o(r.z,s[2],n),h=0,d=0;for(let m=0;m<t;m++)for(let u=0;u<n;u++){let p=Ho(s,e,Go([l[m],l[m+1]],[c[u],c[u+1]],r.y));if(p.weight<=1e-14)continue;let f=j(p.center,s),g=Math.hypot(...f),v=W(f,1/g);i(s,v,g)&&(h+=p.weight)}for(let m of zo){let u=(r.y-s[1])/m[1],p=V(s,W(m,u));u>0&&p[0]>=r.x[0]&&p[0]<=r.x[1]&&p[2]>=r.z[0]&&p[2]<=r.z[1]&&ne(e,m)>0&&i(s,m,u)&&(d+=ne(e,m)/zo.length)}return{diffuse:h,beam:d}}var Vo=(s,e)=>{let t=0,n=1/e;for(;s;)t+=s%e*n,s=Math.floor(s/e),n/=e;return t};function xc(s,e){let t=s.triangles.map(a=>({points:a,area:Hn(...a)})),n=[],i=0,r=t[0]?.area??0;for(let a=0;a<e&&s.area>0;a++){let o=(a+.5)*s.area/e;for(;r<o&&i<t.length-1;)r+=t[++i].area;let[l,c,h]=t[i].points,d=Math.sqrt(Vo(a+1,2)),m=Vo(a+1,3);n.push({p:V(W(l,1-d),V(W(c,d*(1-m)),W(h,d*m))),n:Ve(ko(j(c,l),j(h,l)))})}return n}function Wo(s,{patchSamples:e=8,columns:t=6,rows:n=6}={}){let i=s.leafGeometry;if(!i?.leaves.length)return{leaves:[]};let r=s.window??Ct,a={columns:t,rows:n},o=vc(r.reference,[0,1,0],r),l=Ae(i.triangles),c=Ae([...s.surfaces??[],...s.boards??[]].flatMap(m=>[{points:[m.a,m.b,m.c]},{points:[m.a,m.c,m.d]}])),h=(m,u,p)=>{let f=V(m,W(u,2e-6)),g=p-4e-6;return!ke(l,f,u,g)&&!ke(c,f,u,g)&&!s.fixture?.hit(f,u,g)&&!s.room?.hit(f,u,g)},d=i.leaves.map(m=>({id:m.id,sides:[{diffuse:0,beam:0},{diffuse:0,beam:0}]}));for(let m of i.patches){if(!m.area)continue;let u=d.find(f=>f.id===m.leaf),p=i.leaves.find(f=>f.id===m.leaf);for(let{p:f,n:g}of xc(m,e))for(let v of[0,1]){let _=_c(f,W(g,v?-1:1),a,h,r),x=m.area/(p.area*e);u.sides[v].diffuse+=_.diffuse/o*x,u.sides[v].beam+=_.beam*x}}return{leaves:d,patchSamples:e,apertureSamples:t*n}}self.onmessage=({data:{state:s,pose:e,rayCount:t,referenceRayCount:n}})=>{try{let i=vo(s,e);self.postMessage({result:{...Ar(s,i,t),windowLight:Wo(i)},reference:Bo(s,i,n)})}catch(i){self.postMessage({error:String(i)})}};
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
