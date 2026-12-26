(()=>{const q=s=>document.querySelector(s);const S=[50,52,54,56,58,60];q('#hems').innerHTML=S.map(s=>`<div style="height:${200+(s-50)*18}px">${s}</div>`).join('');
function fit(){const v=+q('#h').value,m=S.filter(s=>v>=s+8&&v<=s+10),ft=`${Math.floor(v/12)}'${v%12}"`,out=m.filter(s=>s<52||s>56);q('#h').setAttribute('aria-valuetext',ft);q('#fit2').textContent=`${ft}: size ${m.join(' or ')}`;q('#note').textContent=(m.length>1?`You are between sizes. ${m[1]} is 2 inches longer. `:'')+(out.length?`Size ${out.join(' and ')} is not available yet.`:'');[...q('#hems').children].forEach((d,i)=>d.classList.toggle('on',m.includes(S[i])))}
q('#h').oninput=fit;fit();
})();
