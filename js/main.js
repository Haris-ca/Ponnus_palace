const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('#apts').innerHTML=SITE.apartments.map(({name:n,note:d,booked:b,image},i)=>`<a class="apt rv wa ${b?'b':'a'}" data-m="The ${n}"><div class="pic"><img src="${image}" alt="The ${n}"><span class="num">0${i+1}</span><span class="tag">● ${b?'BOOKED':'AVAILABLE'}</span><span class="chips">AC · Furnished · Families</span></div><h3>The ${n} ↗</h3><p>${d?d+' · ':''}Rates on enquiry</p></a>`).join('');
const msg=w=>`Hi Ponnu! 👋 I saw Ponnu's Palace online and would like to enquire.

• Interested in: ${w||'Apartment / Rooftop (please keep one)'}
• Name:
• Check-in date:
• Check-out date:
• Guests (adults + children):
• Occasion:

Could you please share availability, rates, check-in/check-out times and parking details? Thank you!`;
$$('.wa').forEach(a=>{a.href='https://wa.me/'+SITE.phone+'?text='+encodeURIComponent(msg(a.dataset.m));a.target='_blank';a.rel='noopener'});
const jokes=["Psst… tap me. I don't bite, I only brew.","Typing is hard. I already did it for you.","The hills are calling. They asked you to message us.","Still scrolling? My coffee is getting cold."];let j=0;setInterval(()=>{$('#joke').textContent=jokes[++j%jokes.length]},3500);
$('#mq').innerHTML+=$('#mq').innerHTML;
addEventListener('load',()=>setTimeout(()=>{$('#load').classList.add('x');document.body.classList.add('go')},1400));
addEventListener('scroll',()=>{$('nav').classList.toggle('s',scrollY>40);if(scrollY<innerHeight)$('.bg').style.transform=`translateY(${scrollY*.3}px)`},{passive:true});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
function pick(btn){[...btn.parentNode.children].forEach(b=>b.classList.toggle('on',b===btn))}
$$('[data-f]').forEach(b=>b.onclick=()=>{pick(b);$$('.apt').forEach(a=>a.hidden=b.dataset.f!='all'&&!a.classList.contains(b.dataset.f))});
const days=[['First light paints the Brahmagiri hills.','none'],['Mist lifts off the coffee estates.','brightness(1.25) saturate(.8)'],['The hills turn warm and gold.','sepia(.5) saturate(1.6)'],['Quiet evenings under Coorg skies.','brightness(.45) hue-rotate(20deg)']];
$$('#day .pill').forEach((b,i)=>b.onclick=()=>{pick(b);$('#dt').textContent=days[i][0];$('#day img').style.filter=days[i][1]});
$('nav').onclick=e=>{if(e.target.closest('.brand')||!e.target.closest('a,button')){e.preventDefault();scrollTo({top:0,behavior:'smooth'})}};
$$('.gal img').forEach(i=>i.onclick=()=>{$('dialog img').src=i.src;$('dialog').showModal()});

const bubble='<svg class="wi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 0 1-13 8l-5 1 1.5-4.5A9 9 0 1 1 21 12z"/></svg>';
$$('.btn.wa').forEach(a=>{a.querySelectorAll('svg').forEach(s=>s.remove());a.insertAdjacentHTML('afterbegin',bubble)});
$$('.wb').forEach(e=>e.outerHTML=bubble);
const logo=new Image();logo.onload=()=>$$('.wi').forEach(i=>{const m=logo.cloneNode();m.className='wi';m.alt='';i.replaceWith(m)});logo.src=SITE.images.whatsapp;
