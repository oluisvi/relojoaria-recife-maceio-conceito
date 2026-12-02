const cards=[...document.querySelectorAll('.product-card')];
const filters=[...document.querySelectorAll('.filter')];
const search=document.querySelector('#search');
const count=document.querySelector('#result-count');
let activeFilter='all';
function updateCatalog(){const query=(search?.value||'').trim().toLocaleLowerCase('pt-BR');let visible=0;cards.forEach(card=>{const matchesFilter=activeFilter==='all'||card.dataset.category===activeFilter;const matchesSearch=!query||card.dataset.search.toLocaleLowerCase('pt-BR').includes(query)||card.innerText.toLocaleLowerCase('pt-BR').includes(query);const show=matchesFilter&&matchesSearch;card.hidden=!show;if(show)visible++});if(count)count.textContent=`${visible} ${visible===1?'referência visual':'referências visuais'}`}
filters.forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;filters.forEach(item=>{const selected=item===button;item.classList.toggle('is-active',selected);item.setAttribute('aria-pressed',String(selected))});updateCatalog()}));
search?.addEventListener('input',updateCatalog);
const references=[
  {title:'Mostrador claro',image:'assets/rr-recent-2.webp',description:'Relógio dourado de mostrador claro em publicação do perfil. A foto é uma referência visual e não confirma se o modelo continua na loja.',message:'Oi! Vi a referência do relógio de mostrador claro na vitrine. Vocês conseguem confirmar o modelo e se ainda está disponível?\n\nPrévia conceitual independente.'},
  {title:'Alianças em detalhe',image:'assets/rr-archive-post.webp',description:'Foto de alianças publicada anteriormente pela Relojoaria Recife. Consulte a equipe para conhecer as opções atuais.',message:'Oi! Vi a referência de alianças na vitrine. Vocês conseguem me mostrar as opções que têm atualmente?\n\nPrévia conceitual independente.'}
];
const dialog=document.querySelector('#product-dialog');
const dialogImage=document.querySelector('#dialog-image');
const dialogTitle=document.querySelector('#dialog-title');
const dialogDescription=document.querySelector('#dialog-description');
const dialogContact=document.querySelector('#dialog-contact');
document.querySelectorAll('[data-product]').forEach(button=>button.addEventListener('click',()=>{const reference=references[Number(button.dataset.product)];if(!reference||!dialog)return;dialogImage.src=reference.image;dialogImage.alt=reference.title;dialogTitle.textContent=reference.title;dialogDescription.textContent=reference.description;dialogContact.href=`https://wa.me/5582987237576?text=${encodeURIComponent(reference.message)}`;dialog.showModal()}));
document.querySelector('.dialog-close')?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#main-nav');
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar navegação':'Abrir navegação');nav?.classList.toggle('is-open',open)});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Abrir navegação');nav.classList.remove('is-open')}));
