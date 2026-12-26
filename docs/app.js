'use strict';
const treatments = [
 ['general',"Your dentist checks your teeth and gums, listens to your concerns and discusses your treatment options.","ದಂತವೈದ್ಯರು ನಿಮ್ಮ ಹಲ್ಲು ಮತ್ತು ಒಸಡುಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ, ನಿಮ್ಮ ಸಮಸ್ಯೆಗಳನ್ನು ಆಲಿಸಿ, ಚಿಕಿತ್ಸೆಯ ಆಯ್ಕೆಗಳನ್ನು ವಿವರಿಸುತ್ತಾರೆ.",'Dental consultation','ದಂತ ತಪಾಸಣೆ ಮತ್ತು ಸಲಹೆ'],
 ['general',"An X-ray helps your dentist spot problems that may be hidden between teeth or below the gums.","ಹಲ್ಲುಗಳ ನಡುವೆ ಅಥವಾ ಒಸಡಿನ ಕೆಳಗೆ ಕಾಣದಿರುವ ಸಮಸ್ಯೆಗಳನ್ನು ಗುರುತಿಸಲು ಎಕ್ಸ್‌ರೇ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",'Dental X-ray','ಹಲ್ಲಿನ ಎಕ್ಸ್‌ರೇ'],
 ['general',"Your dentist numbs the area before removing the tooth from its socket.","ಹಲ್ಲನ್ನು ತೆಗೆಯುವ ಮೊದಲು ದಂತವೈದ್ಯರು ಆ ಭಾಗಕ್ಕೆ ಸ್ಥಳೀಯ ಅರಿವಳಿಕೆ ನೀಡುತ್ತಾರೆ.",'Tooth extraction','ಹಲ್ಲು ತೆಗೆಯುವುದು','Front, back and wisdom teeth','ಮುಂದಿನ ಹಲ್ಲು, ಹಿಂದಿನ ಹಲ್ಲು ಮತ್ತು ಬುದ್ಧಿ ಹಲ್ಲು'],
 ['general',"Professional cleaning removes soft plaque and hardened tartar from your teeth and along the gumline.","ದಂತವೈದ್ಯರು ಹಲ್ಲುಗಳ ಮೇಲೆ ಮತ್ತು ಒಸಡಿನ ಅಂಚಿನಲ್ಲಿ ಸಂಗ್ರಹವಾದ ಮೃದುವಾದ ಪದರ ಹಾಗೂ ಗಟ್ಟಿಯಾದ ಹಲ್ಲುಗಾರೆಯನ್ನು ತೆಗೆದುಹಾಕುತ್ತಾರೆ.",'Teeth cleaning','ಹಲ್ಲು ಸ್ವಚ್ಛಗೊಳಿಸುವುದು'],
 ['special',"The dentist removes a flap of gum that can trap food over a partly erupted wisdom tooth.","ಭಾಗಶಃ ಹೊರಬಂದ ಬುದ್ಧಿ ಹಲ್ಲಿನ ಮೇಲೆ ಆಹಾರ ಸಿಕ್ಕಿಕೊಳ್ಳುವಂತೆ ಮಾಡುವ ಒಸಡಿನ ಭಾಗವನ್ನು ದಂತವೈದ್ಯರು ತೆಗೆದುಹಾಕುತ್ತಾರೆ.",'Pericoronal flap surgery','ಬುದ್ಧಿ ಹಲ್ಲಿನ ಸುತ್ತಲಿನ ಒಸಡಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆ'],
 ['restore',"Your dentist removes the decayed part of a tooth and fills the space to restore its shape.","ದಂತವೈದ್ಯರು ಹಲ್ಲಿನ ಕೊಳೆತ ಭಾಗವನ್ನು ತೆಗೆದು, ಆ ಜಾಗವನ್ನು ತುಂಬಿ ಹಲ್ಲಿನ ಆಕಾರವನ್ನು ಸರಿಪಡಿಸುತ್ತಾರೆ.",'Dental fillings','ಹಲ್ಲು ತುಂಬಿಸುವುದು','Class I and II · Cement, amalgam or composite','ಕ್ಲಾಸ್ ೧ ಮತ್ತು ೨ · ಸಿಮೆಂಟ್, ಅಮಾಲ್ಗಮ್ ಅಥವಾ ಕಾಂಪೋಸಿಟ್'],
 ['restore',"Your dentist removes infected or inflamed tissue from inside the tooth, then cleans and seals the root canals.","ದಂತವೈದ್ಯರು ಹಲ್ಲಿನ ಒಳಗಿನ ಸೋಂಕಿತ ಅಥವಾ ಉರಿಯೂತವಿರುವ ಅಂಗಾಂಶವನ್ನು ತೆಗೆದು, ಬೇರಿನ ನಾಳಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಮುಚ್ಚುತ್ತಾರೆ.",'Root canal treatment','ಹಲ್ಲಿನ ಬೇರಿನ ಚಿಕಿತ್ಸೆ','Front and back teeth','ಮುಂದಿನ ಮತ್ತು ಹಿಂದಿನ ಹಲ್ಲುಗಳು'],
 ['restore',"A crown covers a damaged tooth, while a bridge fills the gap left by one or more missing teeth.","ಕ್ರೌನ್ ಹಾನಿಗೊಳಗಾದ ಹಲ್ಲನ್ನು ಆವರಿಸುತ್ತದೆ ಮತ್ತು ಬ್ರಿಡ್ಜ್ ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಹಲ್ಲುಗಳು ಇಲ್ಲದ ಜಾಗವನ್ನು ತುಂಬುತ್ತದೆ.",'Crowns & bridges','ಕ್ರೌನ್ ಮತ್ತು ಬ್ರಿಡ್ಜ್','Ceramic and zirconia crowns','ಸೆರಾಮಿಕ್ ಮತ್ತು ಜಿರ್ಕೋನಿಯಾ ಕ್ರೌನ್‌ಗಳು'],
 ['restore',"A complete denture is a removable set of teeth that replaces all the teeth in the upper or lower jaw.","ಸಂಪೂರ್ಣ ಕೃತಕ ದಂತಪಂಕ್ತಿಯು ಮೇಲಿನ ಅಥವಾ ಕೆಳಗಿನ ದವಡೆಯ ಎಲ್ಲ ಹಲ್ಲುಗಳ ಬದಲಿಗೆ ಬಳಸುವ, ತೆಗೆದು ಮತ್ತೆ ಹಾಕಬಹುದಾದ ಹಲ್ಲಿನ ಸೆಟ್ ಆಗಿದೆ.",'Complete dentures','ಸಂಪೂರ್ಣ ಕೃತಕ ದಂತಪಂಕ್ತಿ','Indian and imported dentures','ಭಾರತೀಯ ಮತ್ತು ಆಮದು ಮಾಡಿದ ಹಲ್ಲಿನ ಸೆಟ್‌ಗಳು'],
 ['restore',"A removable partial denture fills gaps between your remaining natural teeth.","ತೆಗೆದು ಮತ್ತೆ ಹಾಕಬಹುದಾದ ಭಾಗಶಃ ಕೃತಕ ದಂತಪಂಕ್ತಿಯು ಉಳಿದ ನೈಸರ್ಗಿಕ ಹಲ್ಲುಗಳ ನಡುವಿನ ಖಾಲಿ ಜಾಗಗಳನ್ನು ತುಂಬುತ್ತದೆ.",'Partial dentures','ಭಾಗಶಃ ಕೃತಕ ದಂತಪಂಕ್ತಿ','For one or more missing teeth','ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಹಲ್ಲುಗಳಿಗೆ'],
 ['special',"Braces apply gentle pressure to gradually move teeth into better alignment.","ಕ್ಲಿಪ್‌ಗಳು ಹಲ್ಲುಗಳ ಮೇಲೆ ನಿಧಾನವಾಗಿ ಒತ್ತಡ ಹಾಕಿ ಅವುಗಳನ್ನು ಕ್ರಮೇಣ ಸರಿಯಾದ ಸಾಲಿಗೆ ತರುತ್ತವೆ.",'Orthodontic braces','ಹಲ್ಲು ಸರಿಪಡಿಸುವ ಕ್ಲಿಪ್‌ಗಳು','Steel and ceramic brackets','ಸ್ಟೀಲ್ ಮತ್ತು ಸೆರಾಮಿಕ್ ಬ್ರಾಕೆಟ್‌ಗಳು'],
 ['special',"Children’s dental care includes treating cavities and caring for both baby teeth and permanent teeth.","ಮಕ್ಕಳ ದಂತ ಚಿಕಿತ್ಸೆಯಲ್ಲಿ ಹಾಲುಹಲ್ಲು ಮತ್ತು ಶಾಶ್ವತ ಹಲ್ಲುಗಳ ಆರೈಕೆ ಹಾಗೂ ಹಲ್ಲಿನ ಕುಳಿಗಳಿಗೆ ಚಿಕಿತ್ಸೆ ನೀಡಲಾಗುತ್ತದೆ.",'Children’s dentistry','ಮಕ್ಕಳ ದಂತ ಚಿಕಿತ್ಸೆ','Fillings and root canal treatment','ಹಲ್ಲು ತುಂಬಿಸುವುದು ಮತ್ತು ಬೇರಿನ ಚಿಕಿತ್ಸೆ']
];
const rules = [
 ['Brush your teeth and clean your mouth before visiting. The clinic will not examine or treat patients who arrive under the influence of alcohol or drugs, or after smoking or chewing areca nut or gutka.','ಬರುವ ಮೊದಲು ಹಲ್ಲುಜ್ಜಿ ಬಾಯಿಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ. ಧೂಮಪಾನ ಮಾಡಿ, ಮದ್ಯ ಅಥವಾ ಮಾದಕ ವಸ್ತುಗಳ ಪ್ರಭಾವದಲ್ಲಿ, ಅಡಿಕೆ ಅಥವಾ ಗುಟ್ಕಾ ಜಗಿದು ಬಂದವರಿಗೆ ತಪಾಸಣೆ ಅಥವಾ ಚಿಕಿತ್ಸೆ ನೀಡಲಾಗುವುದಿಲ್ಲ.'],
 ['Allow enough time for examination and treatment. Choose a time that works for you and your dentist.','ತಪಾಸಣೆ ಮತ್ತು ಚಿಕಿತ್ಸೆಗೆ ಸಾಕಷ್ಟು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ. ನಿಮಗೂ ವೈದ್ಯರಿಗೂ ಅನುಕೂಲವಾಗುವ ಸಮಯದಲ್ಲಿ ಬನ್ನಿ.'],
 ['If you need assistance, bring only one companion. Please bring children only for their own treatment.','ಅಗತ್ಯವಿದ್ದರೆ ಒಬ್ಬರನ್ನು ಮಾತ್ರ ಜೊತೆಗೆ ಕರೆತನ್ನಿ. ಮಕ್ಕಳನ್ನು ಅವರ ಚಿಕಿತ್ಸೆಗಾಗಿ ಮಾತ್ರ ಕರೆತನ್ನಿ.'],
 ['After examining your teeth and gums, the dentist will explain any problems and the treatment needed.','ತಪಾಸಣೆಯ ನಂತರ ವೈದ್ಯರು ಹಲ್ಲು ಮತ್ತು ಒಸಡಿನ ಸಮಸ್ಯೆಗಳು, ಅವುಗಳ ಪರಿಣಾಮಗಳು ಮತ್ತು ಅಗತ್ಯವಿರುವ ಚಿಕಿತ್ಸೆಯನ್ನು ವಿವರಿಸುತ್ತಾರೆ.'],
 ['Before treatment, tell the dentist about allergies, medical conditions, previous surgery and medicines you take.','ಚಿಕಿತ್ಸೆಗೆ ಮೊದಲು ಅಲರ್ಜಿ, ಮಧುಮೇಹ, ರಕ್ತದೊತ್ತಡ, ಅಸ್ತಮಾ, ರಕ್ತಹೀನತೆ, ಮಾನಸಿಕ ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು, ಇತರ ಕಾಯಿಲೆಗಳು, ಹಿಂದಿನ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗಳು ಮತ್ತು ಸೇವಿಸುವ ಔಷಧಗಳ ಬಗ್ಗೆ ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ.'],
 ['Bring your previous dental records and any test reports requested by the dentist.','ಹಿಂದಿನ ದಂತ ಚಿಕಿತ್ಸೆಯ ದಾಖಲೆಗಳು ಹಾಗೂ ವೈದ್ಯರು ಸೂಚಿಸಿದ ಪರೀಕ್ಷೆಗಳ ವರದಿಗಳನ್ನು ತರಿರಿ.'],
 ['Treatment may require a separate visit after the examination. Confirm your appointment in advance and arrive on time.','ತಪಾಸಣೆಯ ದಿನವೇ ಚಿಕಿತ್ಸೆ ಲಭ್ಯವಿಲ್ಲದಿರಬಹುದು. ಮುಂಚಿತವಾಗಿ ಸಮಯ ಕಾಯ್ದಿರಿಸಿ, ನಿಗದಿತ ಸಮಯಕ್ಕೆ ಬನ್ನಿ.'],
 ['Ask about aftercare and medicines. Attend follow-up visits at the agreed time.','ಚಿಕಿತ್ಸೆಯ ನಂತರ ಪಾಲಿಸಬೇಕಾದ ಸೂಚನೆಗಳು ಮತ್ತು ಔಷಧಗಳ ಬಗ್ಗೆ ತಿಳಿದುಕೊಳ್ಳಿ. ವೈದ್ಯರು ತಿಳಿಸಿದ ಸಮಯಕ್ಕೆ ಮರುಭೇಟಿ ನೀಡಿ.'],
 ['Some treatments need a specialist. The clinic may arrange a visit by a specialist or refer you to one.','ಕೆಲವು ಚಿಕಿತ್ಸೆಗಳಿಗೆ ತಜ್ಞರ ನೆರವು ಬೇಕಾಗಬಹುದು. ತಜ್ಞರನ್ನು ಕ್ಲಿನಿಕ್‌ಗೆ ಕರೆಸಬಹುದು ಅಥವಾ ನಿಮ್ಮನ್ನು ಅವರ ಬಳಿ ಕಳುಹಿಸಬಹುದು.'],
 ['Please treat doctors and staff respectfully. Misconduct may result in refusal of treatment and legal action.','ವೈದ್ಯರು ಮತ್ತು ಸಿಬ್ಬಂದಿಯೊಂದಿಗೆ ಗೌರವದಿಂದ ವರ್ತಿಸಿ. ಅನುಚಿತ ವರ್ತನೆಯಿಂದ ಚಿಕಿತ್ಸೆ ನಿರಾಕರಿಸಬಹುದು ಮತ್ತು ಕಾನೂನು ಕ್ರಮ ಕೈಗೊಳ್ಳಬಹುದು.']
];
const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
const photo=$('#photo');
let kn=false;
function bilingual(element,en,kannada){
 element.dataset.en=en; element.dataset.kn=kannada; element.textContent=en;
 return element;
}
all('[data-kn]').forEach(el=>el.dataset.en=el.textContent);
rules.forEach(pair=>$('#rules ol').append(bilingual(document.createElement('li'),...pair)));
treatments.forEach(([group,description,descriptionKn,en,kannada,sub,subKn],i)=>{
 const card=document.createElement('button');
 card.className='card';card.dataset.category=group;card.setAttribute('aria-haspopup','dialog');
 const img=new Image();
 img.src='assets/treatment-'+i+'.webp';img.width=img.height=506;img.alt='';img.loading='lazy';
 const figure=document.createElement('div');figure.append(img);
 const name=bilingual(document.createElement('strong'),en,kannada);
 card.append(figure,name);
 if(sub)card.append(bilingual(document.createElement('small'),sub,subKn));
 card.onclick=()=>{
  $('#photo img').src=img.src;$('#photoTitle').textContent=name.textContent;
  $('#photoDescription').textContent=kn?descriptionKn:description;
  photo.showModal();
  photo.scrollTop=0;
 };
 $('#cards').append(card);
});
all('.filters button').forEach(btn=>btn.onclick=()=>{
 all('.filters button').forEach(el=>el.setAttribute('aria-pressed',el===btn));
 all('.card').forEach(card=>{card.hidden=btn.dataset.group!=='all' && btn.dataset.group!==card.dataset.category});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#cards').animate([{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300});
});
const ruleDialog=$('#rules');
const mapLink=$('#map');
const continueLink=$('#continueMap');
continueLink.href=mapLink.href;
function showRules(forDirections){
 $('#directionNote').hidden=!forDirections;
 $('#mapStep').hidden=!forDirections;
 ruleDialog.showModal();
 ruleDialog.scrollTop=0;
}
all('.rules').forEach(button=>{
 button.setAttribute('aria-haspopup','dialog');
 button.onclick=()=>showRules(false);
});
mapLink.addEventListener('click',event=>{
 if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!ruleDialog.showModal)return;
 event.preventDefault();
 showRules(true);
});
continueLink.addEventListener('click',()=>ruleDialog.close());
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',event=>{
  const b=d.getBoundingClientRect();
  if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)d.close();
 });
});
function language(lang){
 kn=lang==='kn';
 document.documentElement.lang=lang;
 document.title=kn?'ಶ್ರೀ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್ | ಹರಪನಹಳ್ಳಿ':'Shree Dental Clinic | Harapanahalli';
 all('[data-kn]').forEach(el=>el.textContent=el.dataset[lang]);
 all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',lang===b.dataset.lang));
 all('.close').forEach(b=>b.setAttribute('aria-label',kn?'ಮುಚ್ಚಿ':'Close'));
 $('#tooth').setAttribute('aria-label',kn?'ಹಲ್ಲಿನ ಮಾದರಿಯನ್ನು ತಿರುಗಿಸಲು ಸ್ಪರ್ಶಿಸಿ ಅಥವಾ ಎಡ ಮತ್ತು ಬಲ ಕೀಲಿಗಳನ್ನು ಬಳಸಿ':'Rotate tooth with touch, mouse or left and right keys');
 $('.filters').setAttribute('aria-label',kn?'ಚಿಕಿತ್ಸೆಯ ಪ್ರಕಾರ':'Treatment filters');
 $('.brand img').alt=kn?'ಶ್ರೀ ಡೆಂಟಲ್ ಕ್ಲಿನಿಕ್, 1998 ರಿಂದ':'Shree Dental Clinic, since 1998';
 try{localStorage.setItem('shree-language',lang)}catch{}
}
all('[data-lang]').forEach(b=>b.onclick=()=>language(b.dataset.lang));
let preferred=navigator.language.startsWith('kn')?'kn':'en';
try{preferred=localStorage.getItem('shree-language')||preferred}catch{}
language(preferred==='kn'?'kn':'en');
for(let i=0;i<48;i++){
 const speck=document.createElement('i');
 speck.style.cssText='left:'+((i*137.5086+i*i*0.732)%100)+'%;top:'+((i*i*3.46+17)%95)+'%;animation-delay:-'+(i%9)+'s';
 $('.sparks').append(speck)
}
