// Shared by all five sample sites: page links, class data, trial form
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const inr=n=>'₹'+n.toLocaleString('en-IN');
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const today=(new Date().getDay()+6)%7;
// [time, class, coach, minutes, days it runs (0 = Monday)]
const CLASSES=[
 ['6:00 am','Strength basics','Arjun',60,[0,2,4]],['6:00 am','Morning HIIT','Kabir',45,[1,3,5]],['7:15 am','Yoga and mobility','Meera',60,[0,2,4,5,6]],
 ['8:30 am','Fat loss circuit','Kabir',45,[1,3,5,6]],['9:00 am','Open gym with coach','Arjun',90,[6]],['5:30 pm','Boxing','Kabir',60,[0,2,4,5]],['6:30 pm','Strength basics','Arjun',60,[1,3]],
 ['7:00 pm','Zumba','Meera',45,[0,1,3,4,5]],['8:15 pm','Barbell club','Arjun',75,[0,2,4]]];
const onDay=d=>CLASSES.filter(c=>c[4].includes(d));
const PLANS={1:{name:'Monthly',total:1499},3:{name:'3 months',total:3999},12:{name:'Yearly',total:11999}};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();
  const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;
  t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  const m=a.closest('details.menu');if(m)m.open=false;
});
$$('form.trial').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();const v=Object.fromEntries(new FormData(f)),o=$('.sent',f);
  o.hidden=false;o.textContent=`This is what the gym would get on WhatsApp: “Hi, I'm ${v.name||'a new member'}. I want a free trial${v.goal?' for '+v.goal.toLowerCase():''}${v.when?', '+v.when.toLowerCase():''}. My number is ${v.phone||'not given'}.” Nothing was sent, as this is a sample.`;
}));
function tabs(box,fn,start){const b=$$('button',box);const go=i=>{b.forEach((x,j)=>x.setAttribute('aria-pressed',j===i));fn(b[i],i)};b.forEach((x,i)=>x.onclick=()=>go(i));go(start||0)}
