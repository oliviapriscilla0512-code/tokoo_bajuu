(()=>{const rp=n=>'Rp '+n.toLocaleString('id-ID'),$=s=>document.querySelector(s);
let cart=[];try{cart=JSON.parse(localStorage.getItem('cart'))||[]}catch(e){}
const simpan=()=>{try{localStorage.setItem('cart',JSON.stringify(cart))}catch(e){}};
const pesan=t=>alert(t);
document.addEventListener('submit',e=>{const f=e.target,a=f.getAttribute('action')||'',d=new FormData(f);
  if(a==='katalog.html')return;
  e.preventDefault();e.stopImmediatePropagation();
  const v=VARIAN[d.get('variant_id')],p=v&&PRODUK.find(p=>p.id===v[0]);
  if(!p)return pesan('Ini versi demo. Fitur ini hanya ada di versi PHP.');
  const u=v[1],q=+d.get('quantity')||1;
  const x=cart.find(c=>c.id===p.id&&c.u===u);x?x.q+=q:cart.push({id:p.id,u,q});simpan();pesan('Masuk keranjang.')},true);
const q=new URLSearchParams(location.search),cari=(q.get('q')||q.get('search')||'').toLowerCase(),kat=q.get('category')||'';
const min=+q.get('min_price')||0,max=+q.get('max_price')||Infinity;
document.querySelectorAll('[name=brand_id],[name=color_id],[name=size_id],[name=sort]').forEach(e=>(e.closest('[class*=col],.mb-3,.mb-2')||e).hidden=true);
if(location.pathname.includes('katalog')){
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  PRODUK.forEach(p=>{const h=p.d??p.h;if(h<min||h>max||(cari&&!p.n.toLowerCase().includes(cari))||(kat&&String(p.kid)!==kat))
    document.querySelectorAll(`a[href="p-${p.s}.html"]`).forEach(a=>{const k=a.closest('[class*=col]');if(k)k.hidden=true})})}
if($('#lain'))$('#lain').innerHTML='<h3>Tidak tersedia di demo</h3><p>Fitur ini hanya ada di versi PHP. <a href="index.html">Kembali ke beranda</a></p>';
const el=$('#demo');function gambar(){if(!el)return;let t=0;
  el.innerHTML='<h3>Keranjang</h3>'+(cart.map((c,i)=>{const p=PRODUK.find(p=>p.id===c.id),h=(p.d??p.h)*c.q;t+=h;
    return `<div class="d-flex gap-3 align-items-center border-bottom py-2"><img src="uploads/${p.g}" width="64" alt=""><div class="flex-grow-1">${p.n}<br><small>${c.u} x ${c.q}</small></div><b>${rp(h)}</b><button class="btn btn-sm btn-outline-danger" data-i="${i}">Hapus</button></div>`}).join('')||'<p>Keranjang masih kosong. <a href="katalog.html">Lihat katalog</a></p>')+(t?`<h4 class="mt-3">Total ${rp(t)}</h4><p class="text-muted">Versi demo: checkout tidak tersedia.</p>`:'');
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{cart.splice(b.dataset.i,1);simpan();gambar()})}
gambar()})();
