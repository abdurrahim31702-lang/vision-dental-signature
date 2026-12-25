// Vision Dental — booking + 24x7 AI support (rule-based demo; connect LLM/CRM in production, HIPAA review required)
const form=document.getElementById('book'),msg=document.getElementById('formMsg');
form.addEventListener('submit',e=>{e.preventDefault();
 if(!form.checkValidity()){msg.textContent='Please complete name, valid email and phone.';form.reportValidity();return}
 const d=new FormData(form);
 msg.textContent=`✓ Thank you, ${d.get('first')}! ${d.get('reason')} at ${d.get('location')} requested. Vision Dental will confirm on ${d.get('phone')} shortly during clinic hours.`;
 form.reset();});

const panel=document.getElementById('aiPanel'),msgs=document.getElementById('aiMsgs'),input=document.getElementById('aiInput');
function add(t,who='bot'){const d=document.createElement('div');d.className='msg '+who;d.textContent=t;msgs.append(d);msgs.scrollTop=msgs.scrollHeight}
function openAI(){panel.hidden=false;input.focus();if(!msgs.children.length)add('Hello, I’m Vision AI — available 24×7. I can help with booking, hours, parking, locations and treatments. For pain or emergencies, please call (310) 470-6121. How can I help?')}
document.getElementById('aiFab').onclick=openAI;
document.getElementById('aiClose').onclick=()=>panel.hidden=true;
function answer(q){q=q.toLowerCase();
 if(/emerg|pain|broken|swell|bleed/.test(q))return 'I’m sorry you’re in pain. Please call Vision Dental now on (310) 470-6121 for emergency guidance. If there is severe swelling, fever, trauma or difficulty breathing/swallowing, seek urgent care / call 911.';
 if(/book|appointment|visit|schedule/.test(q)){document.getElementById('book').scrollIntoView({behavior:'smooth'});return 'Of course — I’ve opened the appointment request form. Choose West LA or Santa Monica, and the team will confirm shortly during clinic hours. You can also call (310) 470-6121.'}
 if(/hour|open|close|saturday|parking|park|where|address|location/.test(q))return 'West LA: 10700 Santa Monica Blvd Suite 100, Los Angeles, CA 90025 (Santa Monica Blvd & Overland). Hours: Mon/Tue/Thu/Fri 8–5, Wed 7–4, Sat 8–4, Sun closed. Free reserved parking behind the building, entrance off Overland Ave. We also have a Santa Monica location.';
 if(/brace|invisalign|aligner|orthodont/.test(q))return 'Orthodontics is led by Dr Nicole Cheng DDS, MS, Board-Certified Orthodontist — braces and Invisalign® for children, teens and adults. Book a consultation and we’ll assess which option fits your smile and lifestyle.';
 if(/kid|child|pediatric|baby/.test(q))return 'Pediatric dentistry is led by Dr Andrew Huynh DDS, Board-Certified Pediatric Dentist — gentle first visits, cleanings and family care. Would you like me to open booking?';
 if(/implant|crown|cosmetic|whiten|veneer/.test(q))return 'General & cosmetic dentistry includes implants, crowns, cleaning and smile enhancement with Dr John Gonzalez and Dr Rogelio Garcia. A consultation confirms options, timeline and cost before treatment.';
 if(/insurance|cost|price|pay/.test(q))return 'Costs depend on treatment and insurance. Please call (310) 470-6121 and the team will verify coverage and explain options before treatment — no surprises.';
 if(/language|spanish|mandarin|japanese|español/.test(q))return 'We speak English, Spanish, Mandarin and Japanese.';
 if(/doctor|team|who/.test(q))return 'Meet Dr Nicole Cheng (Orthodontics), Dr Andrew Huynh (Pediatrics), Dr John Gonzalez and Dr Rogelio Garcia (General Dentistry).';
 return 'I can help with booking, hours & parking, braces/Invisalign, kids dentistry, implants/cosmetic, insurance questions and locations. For anything clinical, the doctors will guide you — call (310) 470-6121.'}
document.querySelectorAll('.chips button').forEach(b=>b.onclick=()=>{add(b.textContent,'me');add(answer(b.textContent))});
document.getElementById('aiForm').onsubmit=e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'me');input.value='';setTimeout(()=>add(answer(q)),350)};
