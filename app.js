
/* ===== EDIT HERE: contact details and course data ===== */
const SITE={
  phone:'+919411243885',                 // e.g. '+919876543210' (click-to-call)
  wa:'919411243885',                    // WhatsApp number with country code, digits only, e.g. '919876543210'
  email:'harshkumar338855@gmail.com',                 // e.g. 'info@yourdomain.com'
  address:'Mansurpur, near the Post Office',
  mapQuery:'ITIC Academy Mansurpur',
  social:{Facebook:'',Instagram:'https://www.instagram.com/itic_academy/',YouTube:''} // paste full profile links
};
const C=[
 {id:'adit',n:'ADIT',f:'Advanced Diploma in Information Technology',m:15,fee:8000,i:500,main:1,t:['Computer fundamentals','MS Office suite','Internet and email','Programming basics']},
 {id:'adca',n:'ADCA',f:'Advanced Diploma in Computer Applications',m:12,fee:9000,i:500,main:1,t:['MS Office suite','Tally Prime basics','Internet and email','Web design basics']},
 {id:'dca',n:'DCA',f:'Diploma in Computer Applications',m:8,fee:7000,i:500,main:1,t:['Computer fundamentals','MS Word and Excel','PowerPoint','Internet and email']},
 {id:'ccc',n:'CCC',f:'Course on Computer Concepts',t:['Computer basics','Office tools','Internet use']},
 {id:'tally',n:'Tally Prime',f:'Accounting software training',t:['Vouchers and ledgers','GST basics','Reports']},
 {id:'excel',n:'Advanced Excel',f:'Spreadsheets for work',t:['Formulas and functions','Pivot tables','Charts']},
 {id:'python',n:'Python Programming',f:'Learn to code',t:['Python basics','Logic building','Small projects']},
 {id:'ai',n:'Artificial Intelligence',f:'AI tools and concepts',t:['AI basics','Using AI tools','Practical uses']},
 {id:'fund',n:'Computer Fundamentals',f:'Start from zero',t:['Typing','Windows basics','Internet basics']},
 {id:'office',n:'Office Automation',f:'Work-ready Office skills',t:['Word','Excel','PowerPoint']},
 {id:'web',n:'Web Development',f:'Build websites',t:['HTML and CSS','JavaScript','Responsive pages']}
];
const NOTICES=[{d:'[Date]',t:'[Add a notice for students]'}];
const TT=[['[Batch name]','[Time]','[Course]']];
/* ===== end of editable data ===== */
const $=s=>document.querySelector(s),rs=n=>'₹'+n.toLocaleString('en-IN');
const P={phone:'M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z',chat:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6',laptop:'M4 5h16v11H4zM2 20h20',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',rupee:'M6 4h12M6 9h12M9 4c6 0 6 7 0 7l7 9',book:'M4 19.5V5.5A2.5 2.5 0 0 1 6.5 3H20v14H6.5A2.5 2.5 0 0 0 4 19.5zm0 0A2.5 2.5 0 0 0 6.5 22H20v-5'};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const callB=()=>SITE.phone?`<a class="btn b" href="tel:${SITE.phone}">${ic('phone',18)}Call now</a>`:`<span class="btn s" aria-disabled="true" title="Add your phone number in SITE.phone">${ic('phone',18)}Call: add number</span>`;
const waB=t=>SITE.wa?`<a class="btn p" target="_blank" rel="noopener" href="https://wa.me/${SITE.wa}?text=${encodeURIComponent(t||'Hello ITIC Academy, I would like to know more about your courses.')}">${ic('chat',18)}WhatsApp us</a>`:`<span class="btn s" aria-disabled="true" title="Add your WhatsApp number in SITE.wa">${ic('chat',18)}WhatsApp: add number</span>`;
const mapB=()=>`<a class="btn s" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}">${ic('pin',18)}Open in Google Maps</a>`;
let pre='';
function tb(k){['fee','res','cert','not','tt'].forEach(x=>{$('#p-'+x).hidden=x!==k;$('#t-'+x).setAttribute('aria-selected',x===k)})}
function enq(n){pre=n;location.hash='admission'}
const ccard=c=>`<article class="card cc"><h3>${c.n}</h3><p class="mut">${c.f}</p>${c.m?`<p class="fee">${rs(c.fee)}</p><p class="kv"><b>Duration:</b> ${c.m} months<br><b>Instalment:</b> ${rs(c.i)} per month</p>`:`<p class="fee">Ask for fees</p><p class="kv"><b>Duration:</b> to be confirmed</p>`}<ul class="chips">${c.t.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><a class="btn b" href="#course-${c.id}">View details</a><button class="btn p" onclick="enq('${c.n}')">Enquire</button></div></article>`;
const ph=t=>`<div class="ph"><p>${t}</p></div>`;
const form=()=>`<form id="f" class="card" novalidate><h3>Admission enquiry</h3>
<div class="fld"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" required><p class="err" id="e-name"></p></div>
<div class="fld"><label for="phone">Mobile number</label><input id="phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="10-digit number" required><p class="err" id="e-phone"></p></div>
<div class="fld"><label for="email">Email (optional)</label><input id="email" name="email" type="email" autocomplete="email"><p class="err" id="e-email"></p></div>
<div class="fld"><label for="course">Course</label><select id="course" name="course" required><option value="">Select a course</option>${C.map(c=>`<option>${c.n}</option>`).join('')}<option>Not sure yet</option></select><p class="err" id="e-course"></p></div>
<div class="fld"><label for="msg">Message (optional)</label><textarea id="msg" name="msg" rows="3"></textarea></div>
<button class="btn p" type="submit">Send enquiry on WhatsApp</button>
<p id="fm" role="status"></p><p class="mut" style="font-size:.85rem">Your details only fill a WhatsApp message on your device. This page does not store them.</p></form>`;
function bind(){const f=$('#f');if(!f)return;if(pre){f.course.value=pre;pre=''}
 f.onsubmit=e=>{e.preventDefault();const v=k=>f[k].value.trim(),er={};
  if(v('name').length<2)er.name='Enter your full name.';
  const ph=v('phone').replace(/[\s-]/g,'').replace(/^(\+91|0)/,'');if(!/^[6-9]\d{9}$/.test(ph))er.phone='Enter a valid 10-digit mobile number.';
  if(v('email')&&!/^\S+@\S+\.\S+$/.test(v('email')))er.email='Enter a valid email address.';
  if(!v('course'))er.course='Select a course.';
  ['name','phone','email','course'].forEach(k=>{$('#e-'+k).textContent=er[k]||'';f[k].setAttribute('aria-invalid',!!er[k])});
  const fm=$('#fm');fm.className='';
  const bad=Object.keys(er)[0];if(bad){f[bad].focus();fm.textContent='Please fix the highlighted fields.';return}
  const t=`Hello ITIC Academy, I want to enquire about ${v('course')}.\nName: ${v('name')}\nMobile: ${ph}${v('email')?'\nEmail: '+v('email'):''}${v('msg')?'\nMessage: '+v('msg'):''}`;
  if(SITE.wa){window.open(`https://wa.me/${SITE.wa}?text=${encodeURIComponent(t)}`,'_blank','noopener');fm.className='ok';fm.textContent='Thank you. WhatsApp has opened with your enquiry. Press send to complete it.'}
  else{fm.textContent='The academy’s WhatsApp number is not set yet. Add it in SITE.wa to receive enquiries.'}
 }}
const fig=(k,c,p)=>`<figure class="fg"><button onclick="zoom('${k}')" aria-label="Enlarge photo: ${c}"><img src="${IMG[k]}" alt="${c}" loading="lazy" style="object-position:${p||'50% 50%'}"></button><figcaption>${c}</figcaption></figure>`;
const GAL=[['lamp','Welcome and lamp lighting'],['hall','Prize distribution ceremony'],['medal','Medal, trophy and certificate','50% 30%'],['pd','Personality development session'],['cert','Certificate distribution'],['h','Certificate distribution'],['g5','Awards and certificates'],['g6','Awards and certificates'],['g7','Awards and certificates'],['g9','Medal presentation'],['g10','Medal presentation'],['g11','Medal presentation'],['note','Gift presentation']];
function zoom(k){const o=document.createElement('div');o.className='zm';o.onclick=()=>o.remove();o.innerHTML=`<img src="${IMG[k]}" alt="Enlarged photo">`;document.body.appendChild(o)}
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.zm').forEach(o=>o.remove())});
const V={
home:()=>`<section class="hero" style="--hb:url('${IMG.h}')"><div class="w"><div><h1>Build Your Future with Digital Skills.</h1><p>Learn. Practice. Grow. Transform your career with professional computer education.</p><div class="row"><a class="btn p" href="#courses">Explore Courses</a><a class="btn s" href="#admission">Apply for Admission</a></div><p style="margin-top:20px;font-size:1rem">${ic('pin',16)} ${SITE.address}</p></div>
<div class="fp"><img class="lg" src="${IMG.logo}" alt="ITIC Academy logo" width="84" height="84"><h3>Diploma courses</h3><ul>${C.filter(c=>c.main).map(c=>`<li><b>${c.n}</b><span>${c.m} months</span></li>`).join('')}</ul><a class="btn p" href="#admission">Enquire now</a></div></div></section>
<section class="sec"><div class="w"><h2>Popular courses</h2><div class="g">${C.filter(c=>c.main).map(ccard).join('')}</div><p style="margin-top:28px" class="mut">We also teach:</p><ul class="chips">${C.filter(c=>!c.main).map(c=>`<li><a href="#course-${c.id}">${c.n}</a></li>`).join('')}</ul></div></section>
<section class="sec alt"><div class="w"><h2>Why choose ITIC Academy</h2><div class="g">
<div class="card"><span class="ic">${ic('laptop')}</span><h3>Learn by practice</h3><p class="mut">Each topic is followed by hands-on work on the computer.</p></div>
<div class="card"><span class="ic">${ic('users')}</span><h3>Beginner friendly</h3><p class="mut">Start from the basics. No earlier computer knowledge is needed.</p></div>
<div class="card"><span class="ic">${ic('rupee')}</span><h3>Easy instalments</h3><p class="mut">Pay ${rs(500)} a month on ADIT, ADCA and DCA.</p></div>
<div class="card"><span class="ic">${ic('book')}</span><h3>Skills for work</h3><p class="mut">Office, accounting, programming and web skills for jobs and business.</p></div></div></div></section>
<section class="sec alt2"><div class="w"><h2>Our learning environment</h2><div class="g">${fig('lamp','Welcome and lamp lighting')}${fig('hall','Prize distribution ceremony')}${fig('pd','Personality development session')}</div></div></section>
<section class="sec alt"><div class="w"><h2>Student success stories</h2><div class="g">${fig('medal','Student with medal, trophy and certificate','50% 30%')}${fig('cert','Certificates handed to students on stage')}</div><p class="mut" style="margin-top:16px">Moments from our certificate and award ceremony.</p></div></section>
<section class="sec cta"><div class="w two"><div><h2>Start your course at ITIC Academy</h2><p>Send an enquiry and we will help you choose the right course.</p><div class="row">${callB()}${waB()}${mapB()}</div></div>${form()}</div></section>`,
about:()=>`<section class="sec"><div class="w"><h1>About ITIC Academy</h1><p style="max-width:44em">ITIC Academy is a computer education centre in ${SITE.address}. We help school students, college students, job seekers and working professionals learn practical digital skills.</p><div class="row" style="align-items:center;margin:20px 0"><img class="lg" src="${IMG.logo}" alt="ITIC Academy logo" width="120" height="120"><p style="margin:0"><b>IT-IC: Institute Technology and Information of Computer</b><br>Make your own luck.</p></div><p class="mut">[Add the academy’s story and founding year here.]</p><div class="g" style="margin-top:28px"><div class="card"><h3>Learn</h3><p class="mut">Clear lessons that start from the basics.</p></div><div class="card"><h3>Practice</h3><p class="mut">Regular computer practice after every topic.</p></div><div class="card"><h3>Grow</h3><p class="mut">Skills that support jobs, study and business.</p></div></div><p class="mut" style="margin-top:28px">[Add affiliation or certificate details only if they are officially available.]</p></div></section>`,
courses:()=>`<section class="sec"><div class="w"><h1>All courses</h1><h2>Diploma courses</h2><div class="g">${C.filter(c=>c.main).map(ccard).join('')}</div><h2 style="margin-top:56px">Other training</h2><div class="g">${C.filter(c=>!c.main).map(ccard).join('')}</div><p class="mut" style="margin-top:24px">Topics listed are a guide. Confirm the final syllabus and fees at the centre.</p></div></section>`,
faculty:()=>`<section class="sec"><div class="w"><h1>Our faculty</h1><div class="g">${[1,2,3].map(()=>`<div class="card"><span class="ic">${ic('users')}</span><h3>[Faculty name]</h3><p class="mut">[Role and qualification]</p></div>`).join('')}</div><p class="mut" style="margin-top:24px">Add real faculty details and photos here.</p></div></section>`,
gallery:()=>`<section class="sec"><div class="w"><h1>Student gallery</h1><div class="g">${GAL.map(([k,c,p])=>fig(k,c,p)).join('')}</div></div></section>`,
reviews:()=>`<section class="sec"><div class="w"><h1>Student reviews</h1><p class="mut">No reviews are published yet. Add real reviews here, with each student’s permission.</p><div class="g">${ph('[Student name], [Course]<br>[Review text]')}${ph('[Student name], [Course]<br>[Review text]')}</div></div></section>`,
contact:()=>`<section class="sec"><div class="w"><h1>Contact us</h1><div class="two"><div class="card"><p>${ic('pin',18)} <b>Address:</b> ${SITE.address}</p><p>${ic('phone',18)} <b>Phone:</b> ${SITE.phone||'[Add phone number]'}</p><p>${ic('mail',18)} <b>Email:</b> ${SITE.email||'[Add email address]'}</p><p class="mut">Opening hours: 8:00 AM to 6:00 PM</p><div class="row">${callB()}${waB()}${mapB()}</div></div>${form()}</div></div></section>`,
portal:()=>`<section class="sec"><div class="w"><h1>Student Portal</h1><p class="mut" style="max-width:40em">Check fees, results, certificates, notices and your timetable in one place.</p><div class="two"><div class="card" style="--a:#2563EB"><h3>Student login</h3><div class="fld"><label for="an">Admission number</label><input id="an" disabled></div><div class="fld"><label for="pm">Mobile number</label><input id="pm" disabled></div><button class="btn b" disabled>Login (not live yet)</button><p class="mut" style="margin-top:12px;font-size:.9rem">Secure student login needs a database that is not connected yet. Until then, ask at the centre or on WhatsApp for your fee status and results.</p><div class="row">${waB('Hello ITIC Academy, I want to check my fee status and results.')}</div></div>
<div class="card" style="--a:#FF7A1A"><p style="font-weight:700;color:var(--er)">Sample preview. This is not a real student’s data.</p><div class="tabs" role="tablist">${[['fee','Fee status'],['res','Results'],['cert','Certificates'],['not','Notices'],['tt','Timetable']].map(([k,l],i)=>`<button role="tab" id="t-${k}" aria-selected="${!i}" onclick="tb('${k}')">${l}</button>`).join('')}</div>
<div id="p-fee"><p><b>Course:</b> ADCA</p><p class="kv">Total fees: ${rs(9000)}<br>Paid: ${rs(3000)}<br>Due: ${rs(6000)}</p><div class="pg"><i style="width:33%"></i></div></div>
<div id="p-res" hidden><table><tr><th>Subject</th><th>Marks</th></tr><tr><td>MS Word</td><td>78 / 100</td></tr><tr><td>MS Excel</td><td>84 / 100</td></tr><tr><td>Tally Prime</td><td>71 / 100</td></tr></table></div>
<div id="p-cert" hidden><p>Your certificate appears here after you complete the course.</p><button class="btn s" disabled>Download certificate</button></div>
<div id="p-not" hidden>${NOTICES.map(n=>`<p><b>${n.d}</b><br>${n.t}</p>`).join('')}</div>
<div id="p-tt" hidden><table><tr><th>Batch</th><th>Time</th><th>Course</th></tr>${TT.map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</table></div></div></div></div></section>`,
admission:()=>`<section class="sec"><div class="w"><h1>Apply for admission</h1><div class="two"><div><h3>How admission works</h3><ol class="st"><li>Fill in the enquiry form.</li><li>Send it on WhatsApp.</li><li>Visit the centre to confirm your course and fees.</li></ol><div class="row">${callB()}${mapB()}</div></div>${form()}</div></div></section>`
};
function course(id){const c=C.find(x=>x.id===id);if(!c)return V.courses();
 return `<section class="sec"><div class="w"><p><a href="#courses">Back to all courses</a></p><h1>${c.n}</h1><p class="mut" style="font-size:1.2rem">${c.f}</p><div class="two"><div><h3>What you will learn</h3><ul class="chips">${c.t.map(x=>`<li>${x}</li>`).join('')}</ul><p class="mut">Eligibility: [Add eligibility]<br>Certificate: [Add certificate details]</p></div><div class="card cc">${c.m?`<p class="fee">${rs(c.fee)}</p><p class="kv"><b>Duration:</b> ${c.m} months<br><b>Instalment:</b> ${rs(c.i)} per month</p>`:`<p class="fee">Ask for fees</p><p class="kv"><b>Duration:</b> to be confirmed</p>`}<div class="row"><button class="btn p" onclick="enq('${c.n}')">Enquire now</button>${waB('Hello ITIC Academy, I want to know about '+c.n+'.')}</div></div></div></div></section>`}
const NAV=[['home','Home'],['about','About'],['courses','Courses'],['faculty','Faculty'],['gallery','Gallery'],['reviews','Reviews'],['contact','Contact'],['portal','Student Portal']];
const T={home:'ITIC Academy | Computer Courses in Mansurpur',about:'About ITIC Academy',courses:'Computer Courses and Fees | ITIC Academy',faculty:'Our Faculty | ITIC Academy',gallery:'Student Gallery | ITIC Academy',reviews:'Student Reviews | ITIC Academy',contact:'Contact ITIC Academy',portal:'Student Portal | ITIC Academy',admission:'Admission Enquiry | ITIC Academy'};
function render(){let h=location.hash.slice(1)||'home',k=h.startsWith('course-')?'courses':(V[h]?h:'home');
 $('#app').innerHTML=h.startsWith('course-')?course(h.slice(7)):V[k]();
 const ct=C.find(x=>h==='course-'+x.id);document.title=ct?ct.n+' Course | ITIC Academy':T[k];
 $('meta[name=description]').content=ct?`${ct.n}: ${ct.f} at ITIC Academy.`:'ITIC Academy offers ADIT, ADCA, DCA and professional computer courses with easy monthly instalments.';
 $('#nv').innerHTML=NAV.map(([i,l])=>`<a href="#${i}"${i===k?' aria-current="page"':''}>${l}</a>`).join('')+`<a class="ap" href="#admission">Apply now</a>`;
 $('#nv').classList.remove('open');$('#mb').setAttribute('aria-expanded','false');
 const s=['Facebook','Instagram','YouTube'].filter(n=>SITE.social[n]).map(n=>SITE.social[n]?`<a href="${SITE.social[n]}" target="_blank" rel="noopener">${n}</a>`:`<span>${n} (add link)</span>`).join('<br>');
 $('#ft').innerHTML=`<div class="w g"><div><img data-logo class="lg" alt="ITIC Academy logo" width="56" height="56"><h3>ITIC Academy</h3><p>Computer education and professional skill development.<br>Make your own luck.</p></div><div><h3>Contact</h3><p>${SITE.address}<br>${SITE.phone||'[Add phone number]'}<br>${SITE.email||'[Add email address]'}</p></div><div><h3>Follow us</h3><p>${s}</p></div></div><div class="w"><p style="margin-top:24px;font-size:.9rem">© ITIC Academy. All rights reserved.</p></div>`;
 document.querySelectorAll('[data-logo]').forEach(i=>i.src=IMG.logo);bind();window.scrollTo(0,0)}
$('#mb').onclick=()=>{const o=$('#nv').classList.toggle('open');$('#mb').setAttribute('aria-expanded',o)};
/* ===== MERGED PORTAL: public certificate search, student login, teacher portal ===== */
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=n=>String(n||'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'');
const CL={excel:'Advanced Excel',adca:'ADCA',adit:'ADIT',dca:'DCA'};
function pfData(){let d={},r=[];try{d=JSON.parse(localStorage.getItem('itic_data')||'{}')}catch(e){}try{r=JSON.parse(localStorage.getItem('examResults')||'[]')}catch(e){}
 return{S:d.students||[],R:r,logo:localStorage.getItem('header_logo')||localStorage.getItem('cert_logo')||IMG.logo}}
const certNo=(s,r)=>'ITIC/'+new Date(r.date).getFullYear()+'/'+s.roll;
const courseOf=s=>CL[s.certCourse]||s.group||'';
const fdate=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
let pfFrame=null,pfReady=null;
function pfLoad(){if(pfReady)return pfReady;pfFrame=document.createElement('iframe');pfFrame.title='ITIC Teacher Portal';pfFrame.style.display='none';
 pfReady=new Promise(r=>{pfFrame.onload=()=>r(pfFrame)});
 pfFrame.src='portal/index.html';document.body.appendChild(pfFrame);return pfReady}
let pfKFrame=null;
function pfSrc(){return new TextDecoder().decode(Uint8Array.from(atob($('#portal-src').textContent),c=>c.charCodeAt(0)))}
function pfSync(){const hs=location.hash,H=document.querySelector('header').offsetHeight,fs='display:block;position:fixed;left:0;top:'+H+'px;width:100%;height:calc(100% - '+H+'px);border:0;background:#fff;z-index:5';
 if(hs==='#teacher'){pfLoad().then(f=>{if(location.hash==='#teacher')f.style.cssText=fs})}else if(pfFrame)pfFrame.style.display='none';
 if(hs==='#exam'){const sid=sessionStorage.getItem('itic_sid');if(!sid){location.hash='#portal';return}
  if(!pfKFrame){pfKFrame=document.createElement('iframe');pfKFrame.title='ITIC Exam';pfKFrame.style.cssText=fs;pfKFrame.onload=()=>{pfKFrame.contentWindow.ITIC_API.kiosk(sid)};pfKFrame.src='portal/index.html';document.body.appendChild(pfKFrame)}else pfKFrame.style.cssText=fs}
 else if(pfKFrame){pfKFrame.remove();pfKFrame=null}}
async function pfCert(id){const w=window.open('','_blank');const f=await pfLoad();const h=f.contentWindow.ITIC_API&&f.contentWindow.ITIC_API.certHtml(id);
 if(!h){if(w)w.close();alert('Certificate abhi taiyar nahi hai. Kripya center se sampark karein.');return}
 if(!w){alert('Popup allow karein.');return}w.document.open();w.document.write(h);w.document.close()}
function certCards(list,S,withMarks){return list.length?list.map(([s,r])=>`<div class="card" style="margin-bottom:12px"><b>${esc(s.name)}</b><br>Father: ${esc(s.fatherName)}<br>Course: ${esc(courseOf(s))}<br>Marks: ${esc(r.marks)}/${esc(r.total)} (${esc(r.percentage)}%)<br>Certificate No: ${esc(certNo(s,r))}<br><button class="btn p" data-cert="${esc(r.id)}" style="margin-top:10px">View / Print Certificate</button></div>`).join(''):'<p>Koi certificate nahi mila.</p>'}
function bindCert(root){root.querySelectorAll('[data-cert]').forEach(b=>b.onclick=()=>pfCert(b.dataset.cert))}
function pfSearch(){const q=$('#cq').value.trim().toLowerCase(),o=$('#cout');if(!q){o.innerHTML='';return}
 const{S,R}=pfData(),hits=[];R.forEach(r=>{if(!r.passed)return;const s=S.find(x=>String(x.id)===String(r.studentId));
  if(s&&(String(s.roll).toLowerCase()===q||certNo(s,r).toLowerCase()===q))hits.push([s,r])});
 o.innerHTML=hits.length?certCards(hits):'<p>Koi certificate nahi mila. Roll number ya certificate number check karein.</p>';bindCert(o)}
function pfLogin(){const u=$('#lu').value.trim().toLowerCase(),p=$('#lp').value,{S}=pfData();
 const s=S.find(x=>((x.username||slug(x.name)+'@itic.com').toLowerCase()===u||String(x.roll).toLowerCase()===u)&&(x.password||slug(x.name)+'@123')===p);
 if(!s){$('#lerr').textContent='Username ya password galat hai.';return}sessionStorage.setItem('itic_sid',s.id);location.hash='#student'}
function idCard(s,logo){const ph=s.photo&&String(s.photo).startsWith('data:image')?`<img src="${s.photo}" alt="" style="width:92px;height:112px;object-fit:cover;border:2px solid #2563EB;border-radius:8px">`:'<div style="width:92px;height:112px;border:2px solid #2563EB;border-radius:8px"></div>';
 return`<div style="width:340px;max-width:100%;border:2px solid #2563EB;border-radius:16px;overflow:hidden;background:#fff;color:#14224F;margin:0 auto;font:14px/1.5 Arial,sans-serif"><div style="background:#2563EB;color:#fff;padding:10px 14px;display:flex;gap:10px;align-items:center"><img src="${logo}" alt="" style="width:42px;height:42px;border-radius:50%;background:#fff;object-fit:cover"><div><b style="font-size:16px">ITIC</b><br><span style="font-size:11px">Institute Technology &amp; Information of Computer</span></div></div><div style="padding:14px;display:flex;gap:14px">${ph}<div><b style="font-size:16px">${esc(s.name)}</b><br>S/D/O: ${esc(s.fatherName)}<br>Roll No: <b>${esc(s.roll)}</b><br>Course: ${esc(courseOf(s))}<br>Session: ${esc(s.session)}</div></div><div style="padding:0 14px 10px;font-size:12px">Phone: ${esc(s.phone)}<br>Address: ${esc(s.address)}</div><div style="background:#EEF4FF;padding:8px 14px;font-size:11px;text-align:center">Main Chopla, Near Bus Stand, Mansurpur-251203 | 9411243885</div></div>`}
V.portal=()=>`<section class="sec"><div class="w"><h1>Student Portal</h1><div class="two"><div class="card"><h3>Search Certificate</h3><p>Roll number ya certificate number likhein.</p><input id="cq" placeholder="Roll No. or ITIC/2026/10001"><div class="row" style="margin-top:12px"><button class="btn p" id="cgo">Search</button></div><div id="cout" style="margin-top:16px"></div></div><div class="card"><h3>Login</h3><p>Student: username aur password. Teacher: neeche wala button.</p><input id="lu" placeholder="Username or Roll No." autocomplete="username"><input id="lp" type="password" placeholder="Password" autocomplete="current-password" style="margin-top:10px"><div class="row" style="margin-top:12px"><button class="btn p" id="lgo">Student Login</button><button class="btn s" id="tgo">Teacher Login</button></div><div id="lerr" style="color:var(--er);margin-top:8px"></div></div></div></div></section>`;
V.teacher=()=>`<section class="sec"><div class="w"><p>Teacher portal load ho raha hai...</p></div></section>`;
V.exam=()=>`<section class="sec"><div class="w"><p>Exam load ho raha hai...</p></div></section>`;
V.student=()=>{const{S,R,logo}=pfData(),s=S.find(x=>String(x.id)===sessionStorage.getItem('itic_sid'));if(!s){setTimeout(()=>location.hash='#portal');return''}
 const mine=R.filter(r=>String(r.studentId)===String(s.id)).sort((a,b)=>new Date(b.date)-new Date(a.date));
 const rows=mine.map(r=>`<tr data-t="${esc(fdate(r.date)+' '+(r.passed?'pass':'fail'))}"><td>${esc(fdate(r.date))}</td><td>${esc(r.marks)}/${esc(r.total)}</td><td>${esc(r.percentage)}%</td><td>${r.passed?'PASS':'FAIL'}</td></tr>`).join('');
 const kv=[['Name',s.name],['Father',s.fatherName],['Roll No',s.roll],['Username',s.username||slug(s.name)+'@itic.com'],['Course',courseOf(s)],['Session',s.session],['Phone',s.phone],['Address',s.address]];
 return`<section class="sec"><div class="w"><div class="row" style="justify-content:space-between"><h1>Hello, ${esc(s.name)}</h1><button class="btn s" id="lout">Logout</button></div><div class="row" style="margin:12px 0"><button class="btn p" id="gx">📝 Give Exam Now</button></div><div class="row" id="stt"><button class="btn p" data-tab="e">My Exam</button><button class="btn s" data-tab="i">My ID</button><button class="btn s" data-tab="k">My ID Card</button></div>
<div class="card stp" id="st-e" style="margin-top:16px"><input id="sq" placeholder="Search exam (date, pass, fail)"><table style="margin-top:12px"><tr><th>Date</th><th>Marks</th><th>%</th><th>Result</th></tr>${rows||'<tr><td colspan="4">Abhi koi exam nahi hai.</td></tr>'}</table></div>
<div class="card stp" id="st-i" hidden style="margin-top:16px">${kv.map(([k,v])=>`<p><b>${k}:</b> ${esc(v)}</p>`).join('')}</div>
<div class="card stp" id="st-k" hidden style="margin-top:16px">${idCard(s,logo)}<div class="row" style="justify-content:center;margin-top:14px"><button class="btn p" id="kp">Print ID Card</button></div></div></div></section>`};
function pfBind(){const g=i=>document.getElementById(i);
 if(g('cgo')){g('cgo').onclick=pfSearch;g('cq').onkeydown=e=>{if(e.key==='Enter')pfSearch()};g('lgo').onclick=pfLogin;g('lp').onkeydown=e=>{if(e.key==='Enter')pfLogin()};g('tgo').onclick=()=>{location.hash='#teacher'}}
 if(g('stt')){const tabs=g('stt').querySelectorAll('[data-tab]');tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.className='btn '+(x===b?'p':'s'));document.querySelectorAll('.stp').forEach(p=>p.hidden=p.id!=='st-'+b.dataset.tab)});
  g('gx').onclick=()=>{location.hash='#exam'};g('lout').onclick=()=>{sessionStorage.removeItem('itic_sid');location.hash='#portal'};bindCert(document);
  g('sq').oninput=e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('#st-e tr[data-t]').forEach(r=>r.hidden=!r.dataset.t.toLowerCase().includes(q))};
  g('kp').onclick=()=>{const w=window.open('','_blank');if(w){w.document.write('<title>ID Card</title><body style="margin:20px">'+document.querySelector('#st-k div').outerHTML+'<script>onload=()=>print()<\/script>');w.document.close()}}}}
T.teacher='Teacher Portal | ITIC Academy';T.student='My Account | ITIC Academy';T.exam='Online Exam | ITIC Academy';
function pfVerify(b){try{const f=decodeURIComponent(escape(atob(b.replace(/-/g,'+').replace(/_/g,'/')))).split('|');if(f.length<9)throw 0;
 const[no,name,father,roll,course,addr,pct,grade,ex]=f;
 return`<section class="sec"><div class="w"><div class="card" style="max-width:560px;margin:0 auto"><h1 style="font-size:26px">Certificate Details</h1><p style="margin-bottom:10px">ITIC - Institute Technology &amp; Information of Computer</p>${[['Certificate No',no],['Name',name],["Father's Name",father],['Roll No',roll],['Course',course],['Address',addr],['Marks',pct+'%'],['Grade',grade],['Exam Date',ex]].map(([k,v])=>`<p><b>${k}:</b> ${esc(v)}</p>`).join('')}<p style="margin-top:12px;font-size:13px;color:#667">Ye jaankari certificate ke QR code se padhi gayi hai. Puri jaanch ke liye ITIC se sampark karein: 9411243885.</p></div></div></section>`}catch(e){return'<section class="sec"><div class="w"><p>Ye QR code padha nahi ja saka.</p></div></section>'}}
const _render=render;render=function(){const hh=location.hash.slice(1);if(hh.startsWith('v=')){V[hh]=()=>pfVerify(hh.slice(2));T[hh]='Certificate Details | ITIC Academy'}_render();pfBind();pfSync()};
addEventListener('hashchange',render);render();
