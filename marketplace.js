/* ================================================================
   NANO-BUILDS – Construction Materials Marketplace JS
   Tamil Nadu Focus | All 38 Districts | 25+ Materials
================================================================ */

// ── MATERIAL DATA ──────────────────────────────────────────────
const MATERIALS = [
  { id:'cement', cat:'cement', name:'Cement (All Brands)', icon:'fas fa-circle-notch', price:355, oldPrice:380, unit:'per bag (50kg)', trend:'up', trendVal:'+₹5', avail:true, brands:['UltraTech','ACC','Ramco','Dalmia','Shree','India Cements'], rating:4.8, deals:'Bulk 100+ bags @₹340/bag', badge:'Best Seller', budget:'all', desc:'OPC 53 Grade – ideal for RCC work, columns, slabs. PPC available for masonry.' },
  { id:'steel', cat:'steel', name:'TMT Steel Bars', icon:'fas fa-align-justify', price:57500, oldPrice:60000, unit:'per ton', trend:'down', trendVal:'-₹500', avail:true, brands:['Tata Steel','JSW','SAIL','Vizag'], rating:4.7, deals:'Sizes 8mm–25mm available', badge:'Top Pick', budget:'all', desc:'Fe500D grade TMT bars – corrosion resistant, ductile. Sizes 8/10/12/16/20/25mm.' },
  { id:'sand-river', cat:'sand', name:'River Sand', icon:'fas fa-layer-group', price:1500, oldPrice:1800, unit:'per load', trend:'up', trendVal:'+₹100', avail:true, brands:['Local Suppliers'], rating:4.2, deals:'5 loads = free delivery', badge:'Natural', budget:'mid', desc:'Natural river sand – best for plastering & masonry. Ask dealer for sieve analysis.' },
  { id:'msand', cat:'sand', name:'M-Sand (Manufactured)', icon:'fas fa-layer-group', price:900, oldPrice:1000, unit:'per load', trend:'down', trendVal:'-₹50', avail:true, brands:['V-Sand','Robo Sand'], rating:4.5, deals:'Bulk 10+ loads @ ₹850/load', badge:'Eco Friendly', budget:'low', desc:'Machine-made sand – uniform grading, no silt. Approved by TN PWD.' },
  { id:'psand', cat:'sand', name:'P-Sand (Plastering)', icon:'fas fa-layer-group', price:850, oldPrice:950, unit:'per load', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Local Quarry'], rating:4.3, deals:'', badge:'', budget:'low', desc:'Fine manufactured sand ideal for plastering. Reduces cement consumption.' },
  { id:'jelly20', cat:'jelly', name:'Jelly 20mm (Blue Metal)', icon:'fas fa-th', price:1200, oldPrice:1400, unit:'per load', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Local Quarry','TN Aggregates'], rating:4.4, deals:'Bulk @₹1,100/load', badge:'', budget:'all', desc:'Crushed granite 20mm – for concrete mix M20/M25. Ideal for columns & slabs.' },
  { id:'jelly40', cat:'jelly', name:'Jelly 40mm (Blue Metal)', icon:'fas fa-th', price:1100, oldPrice:1300, unit:'per load', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Local Quarry'], rating:4.3, deals:'', badge:'', budget:'all', desc:'40mm aggregate for foundations and mass concrete work.' },
  { id:'redbricks', cat:'bricks', name:'Red Bricks (Wire Cut)', icon:'fas fa-th-large', price:8, oldPrice:9, unit:'per brick', trend:'up', trendVal:'+₹0.5', avail:true, brands:['Local Kilns','Salem Bricks'], rating:3.9, deals:'10,000 pcs order = extra 3% off', badge:'', budget:'low', desc:'Fired clay bricks – 9×4×3 inch standard size. 35 kg/cm² compressive strength.' },
  { id:'flyash', cat:'bricks', name:'Fly Ash Bricks', icon:'fas fa-th-large', price:6, oldPrice:7, unit:'per brick', trend:'down', trendVal:'-₹0.5', avail:true, brands:['EcoBlocks','Fly Ash Products TN'], rating:4.5, deals:'', badge:'Eco', budget:'low', desc:'Lightweight, uniform size, better insulation. Uses industrial waste – sustainable choice.' },
  { id:'concrete-blocks', cat:'bricks', name:'Solid Concrete Blocks', icon:'fas fa-cube', price:45, oldPrice:50, unit:'per block', trend:'stable', trendVal:'→ Stable', avail:true, brands:['MCI Blocks','Solid Blocks TN'], rating:4.4, deals:'', badge:'', budget:'mid', desc:'400×200×200mm solid blocks. M7.5 grade. Fast construction, good strength.' },
  { id:'floor-tiles', cat:'tiles', name:'Floor Tiles (Vitrified)', icon:'fas fa-border-all', price:55, oldPrice:65, unit:'per sq.ft', trend:'down', trendVal:'-₹5', avail:true, brands:['Kajaria','Somany','Johnson','Orient'], rating:4.6, deals:'Bulk 1000 sq.ft @ ₹50/sqft', badge:'Popular', budget:'mid', desc:'600×600mm double-charged vitrified tiles. 10+ color/design options.' },
  { id:'wall-tiles', cat:'tiles', name:'Wall Tiles (Ceramic)', icon:'fas fa-border-all', price:38, oldPrice:45, unit:'per sq.ft', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Kajaria','Somany','RAK Ceramics'], rating:4.5, deals:'', badge:'', budget:'mid', desc:'300×450mm glazed ceramic tiles – ideal for kitchen & bathroom walls.' },
  { id:'paints-int', cat:'paints', name:'Interior Emulsion Paint', icon:'fas fa-paint-roller', price:220, oldPrice:260, unit:'per litre', trend:'up', trendVal:'+₹10', avail:true, brands:['Asian Paints','Berger','Nerolac','Dulux'], rating:4.7, deals:'20L bucket pricing available', badge:'', budget:'all', desc:'Premium washable emulsion – low VOC, 5-year warranty colors.' },
  { id:'paints-ext', cat:'paints', name:'Exterior Weatherproof Paint', icon:'fas fa-paint-brush', price:280, oldPrice:320, unit:'per litre', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Asian Paints Apex','Berger WeatherCoat','Nerolac Excel'], rating:4.8, deals:'', badge:'Best Quality', budget:'premium', desc:'All-weather exterior coat, UV resistant, 7-year warranty. Anti-algae formula.' },
  { id:'electrical-wire', cat:'electrical', name:'Electrical Wires (FR/FRLS)', icon:'fas fa-bolt', price:18, oldPrice:22, unit:'per metre', trend:'down', trendVal:'-₹2', avail:true, brands:['Havells','Finolex','Polycab','Anchor'], rating:4.8, deals:'', badge:'ISI Marked', budget:'all', desc:'ISI certified FR/FRLS copper wire. 1.5/2.5/4/6 sq.mm sizes available.' },
  { id:'switches', cat:'electrical', name:'Modular Switches & Sockets', icon:'fas fa-plug', price:120, oldPrice:150, unit:'per piece', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Havells','Anchor','Legrand','Schneider'], rating:4.7, deals:'', badge:'', budget:'all', desc:'Modular switch plates – 6A/16A options. Wide range of designs.' },
  { id:'pipes-cpvc', cat:'plumbing', name:'CPVC Hot & Cold Water Pipes', icon:'fas fa-minus', price:95, oldPrice:110, unit:'per metre', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Ashirvad','Supreme','Finolex Pipes','Astral'], rating:4.6, deals:'', badge:'', budget:'mid', desc:'Chlorinated PVC pipes – suitable for hot/cold water up to 93°C.' },
  { id:'pipes-upvc', cat:'plumbing', name:'uPVC Plumbing Pipes', icon:'fas fa-minus', price:65, oldPrice:75, unit:'per metre', trend:'down', trendVal:'-₹5', avail:true, brands:['Supreme','Ashirvad','Prince Pipes'], rating:4.5, deals:'', badge:'', budget:'low', desc:'Rigid uPVC pipes – durable, lightweight. Ideal for drainage and cold water lines.' },
  { id:'plywood', cat:'wood', name:'Commercial Plywood (BWR)', icon:'fas fa-layer-group', price:80, oldPrice:95, unit:'per sq.ft', trend:'up', trendVal:'+₹5', avail:true, brands:['CenturyPly','Greenply','Kitply','National'], rating:4.6, deals:'', badge:'', budget:'mid', desc:'Boiling Water Resistant (IS:303) grade – 18mm thickness standard.' },
  { id:'teak-wood', cat:'wood', name:'Teak Wood (Burma / Indian)', icon:'fas fa-tree', price:2800, oldPrice:3200, unit:'per CFT', trend:'up', trendVal:'+₹200', avail:true, brands:['Local Timber Depot'], rating:4.4, deals:'', badge:'Premium', budget:'premium', desc:'Grade A seasoned teak – ideal for doors, windows, and furniture.' },
  { id:'rmc', cat:'rmc', name:'Ready Mix Concrete (M20)', icon:'fas fa-truck', price:4800, oldPrice:5200, unit:'per cum', trend:'stable', trendVal:'→ Stable', avail:true, brands:['UltraTech RMC','ACC Ready Mix','Prism RMC'], rating:4.8, deals:'Min order 2 cum', badge:'Premium', budget:'premium', desc:'Plant-batched RMC M20–M40 grades. Consistent quality, faster construction.' },
  { id:'waterproof', cat:'other', name:'Waterproofing Chemicals', icon:'fas fa-tint', price:180, oldPrice:210, unit:'per litre', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Dr. Fixit','Sika','Fosroc','MYK Laticrete'], rating:4.7, deals:'', badge:'', budget:'all', desc:'Crystalline waterproofing, terrace coatings, bathroom solutions. Expert application available.' },
  { id:'adhesive', cat:'other', name:'Tile Adhesive & Grout', icon:'fas fa-grip-lines', price:450, oldPrice:500, unit:'per 20kg bag', trend:'down', trendVal:'-₹25', avail:true, brands:['Laticrete','Ardex','Dr. Fixit'], rating:4.6, deals:'', badge:'', budget:'mid', desc:'C1-C2 grade tile adhesives. No soaking required. Works on all tile types.' },
  { id:'glass', cat:'other', name:'Float Glass (Plain / Tinted)', icon:'fas fa-window-maximize', price:75, oldPrice:85, unit:'per sq.ft', trend:'stable', trendVal:'→ Stable', avail:true, brands:['Saint Gobain','Modi Guard','AIS Glass'], rating:4.5, deals:'Tempered glass available', badge:'', budget:'mid', desc:'4mm/6mm/8mm float glass. Available in clear, tinted, frosted, and tempered variants.' },
  { id:'roofing', cat:'other', name:'Roofing Sheets (GI/Colour Coated)', icon:'fas fa-home', price:420, oldPrice:480, unit:'per sq.ft', trend:'up', trendVal:'+₹20', avail:true, brands:['Tata Bluescope','SAIL','Mesco'], rating:4.4, deals:'', badge:'', budget:'mid', desc:'GI and colour-coated corrugated roofing sheets – 0.45mm to 0.6mm thickness.' }
];

// ── DEALER DATA ─────────────────────────────────────────────────
const DEALERS = [
  { name:'Chennai Civil Supply', district:'Chennai', materials:'Cement, Steel, Sand, Bricks', phone:'+91 98400 12345', website:'www.chennaicivilsupply.in', rating:4.8, verified:true, initial:'C' },
  { name:'Raj Building Solutions', district:'Chennai', materials:'Cement, Bricks, Tiles', phone:'+91 98401 22345', website:'www.rajbuild.in', rating:4.5, verified:true, initial:'R' },
  { name:'Pandian Traders', district:'Chennai', materials:'Ramco Cement, M-Sand', phone:'+91 98402 32345', website:'www.ramcocements.in', rating:4.6, verified:true, initial:'P' },
  { name:'SRM Steel Mart', district:'Chennai', materials:'TMT Bars, Steel', phone:'+91 98403 42345', website:'www.srmsteel.in', rating:4.7, verified:true, initial:'S' },
  { name:'Lakshmi Sand Suppliers', district:'Chennai', materials:'M-Sand, P-Sand, River Sand', phone:'+91 98404 52345', website:'', rating:4.3, verified:false, initial:'L' },
  { name:'Sri Murugan Traders', district:'Coimbatore', materials:'All Construction Materials', phone:'+91 97890 11111', website:'', rating:4.9, verified:true, initial:'S' },
  { name:'Kovai Steel House', district:'Coimbatore', materials:'Steel, TMT Bars', phone:'+91 97890 22222', website:'', rating:4.6, verified:true, initial:'K' },
  { name:'Coimbatore Cement Depot', district:'Coimbatore', materials:'Cement – All Brands', phone:'+91 97890 33333', website:'', rating:4.5, verified:true, initial:'C' },
  { name:'Green Blocks Supplier', district:'Coimbatore', materials:'Fly Ash Bricks, Blocks', phone:'+91 97890 44444', website:'', rating:4.4, verified:false, initial:'G' },
  { name:'Surya Cement & Tiles', district:'Madurai', materials:'Cement, Tiles, Paints', phone:'+91 98940 11111', website:'', rating:4.7, verified:true, initial:'S' },
  { name:'Madurai Steel Mart', district:'Madurai', materials:'TMT Steel Bars', phone:'+91 98940 22222', website:'', rating:4.6, verified:true, initial:'M' },
  { name:'Vaigai Sand Suppliers', district:'Madurai', materials:'River Sand, M-Sand', phone:'+91 98940 33333', website:'', rating:4.2, verified:false, initial:'V' },
  { name:'Power Trading Company', district:'Trichy', materials:'Steel, Cement, Hardware', phone:'+91 98941 11111', website:'', rating:4.8, verified:true, initial:'P' },
  { name:'Golden Steel Enterprises', district:'Trichy', materials:'TMT Bars – All Brands', phone:'+91 98941 22222', website:'', rating:4.7, verified:true, initial:'G' },
  { name:'Raja Cement Depot', district:'Trichy', materials:'Cement – Bulk Supply', phone:'+91 98941 33333', website:'', rating:4.5, verified:true, initial:'R' },
  { name:'Salem Steel Center', district:'Salem', materials:'TMT Bars, Structural Steel', phone:'+91 98650 11111', website:'', rating:4.6, verified:true, initial:'S' },
  { name:'Ramco Dealer Salem', district:'Salem', materials:'Ramco Cement', phone:'+91 98650 22222', website:'www.ramcocements.in', rating:4.5, verified:true, initial:'R' },
  { name:'Salem Sand Mart', district:'Salem', materials:'River Sand, M-Sand', phone:'+91 98650 33333', website:'', rating:4.3, verified:false, initial:'S' },
  { name:'Erode Cement House', district:'Erode', materials:'Cement – All Brands', phone:'+91 98427 11111', website:'', rating:4.5, verified:true, initial:'E' },
  { name:'Kongu Steel Traders', district:'Erode', materials:'TMT Bars, Steel', phone:'+91 98427 22222', website:'', rating:4.4, verified:true, initial:'K' },
  { name:'Tiruppur Cement Depot', district:'Tiruppur', materials:'Cement, Bricks', phone:'+91 97900 11111', website:'', rating:4.4, verified:true, initial:'T' },
  { name:'Tiruppur Steel Mart', district:'Tiruppur', materials:'TMT, Steel sections', phone:'+91 97900 22222', website:'', rating:4.5, verified:true, initial:'T' },
  { name:'Vellore Building Materials', district:'Vellore', materials:'All Materials', phone:'+91 97870 11111', website:'', rating:4.6, verified:true, initial:'V' },
  { name:'Vellore Steel Center', district:'Vellore', materials:'Steel, TMT Bars', phone:'+91 97870 22222', website:'', rating:4.5, verified:true, initial:'V' },
  { name:'Kanchi Cement Depot', district:'Kanchipuram', materials:'Cement – All Brands', phone:'+91 97860 11111', website:'', rating:4.4, verified:true, initial:'K' },
  { name:'Tanjore Cement House', district:'Thanjavur', materials:'Cement, Sand, Bricks', phone:'+91 97500 11111', website:'', rating:4.5, verified:true, initial:'T' },
  { name:'Cauvery Sand Supplier', district:'Thanjavur', materials:'River Sand, M-Sand', phone:'+91 97500 22222', website:'', rating:4.2, verified:false, initial:'C' },
  { name:'Tirunelveli Steel Mart', district:'Tirunelveli', materials:'Steel, TMT Bars', phone:'+91 97000 88888', website:'', rating:4.6, verified:true, initial:'T' },
  { name:'Thoothukudi Cement Dealer', district:'Thoothukudi', materials:'Cement, Building Materials', phone:'+91 97000 99999', website:'', rating:4.4, verified:true, initial:'T' },
  { name:'Kanyakumari Sand Supplier', district:'Kanyakumari', materials:'Aggregates, Sand', phone:'+91 97100 11111', website:'', rating:4.3, verified:false, initial:'K' },
  { name:'Dindigul Steel', district:'Dindigul', materials:'TMT Bars, Steel', phone:'+91 97100 55555', website:'', rating:4.4, verified:true, initial:'D' },
  { name:'Cuddalore Cement Dealer', district:'Cuddalore', materials:'Cement', phone:'+91 97000 12345', website:'', rating:4.3, verified:true, initial:'C' },
  { name:'Krishnagiri Cement', district:'Krishnagiri', materials:'Cement, Bricks', phone:'+91 97000 77777', website:'', rating:4.4, verified:true, initial:'K' },
  { name:'Dharmapuri Sand Supplier', district:'Dharmapuri', materials:'Sand, Aggregates', phone:'+91 97000 66666', website:'', rating:4.2, verified:false, initial:'D' }
];

// ── STATE ────────────────────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('mktCart') || '[]');
let currentCat = 'all';
let currentDistrict = 'all';
let calcItems = [];

// ── INIT ─────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateLastUpdated();
  renderMaterials(MATERIALS);
  renderDealers(DEALERS);
  updateCartBadge();
  // Check username display
  const uname = localStorage.getItem('username');
  const el = document.getElementById('usernameDisplay');
  if(el && uname) el.textContent = uname;
});

// ── TIMESTAMP ───────────────────────────────────────────────────
function updateLastUpdated(){
  const el = document.getElementById('lastUpdated');
  if(!el) return;
  const now = new Date();
  el.textContent = now.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}) + ', '+ now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}

// ── RENDER MATERIALS ─────────────────────────────────────────────
function renderMaterials(list){
  const grid = document.getElementById('materialsGrid');
  const countEl = document.getElementById('matCount');
  if(!grid) return;
  countEl.textContent = `${list.length} material${list.length!==1?'s':''}`;
  if(!list.length){ grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;padding:40px;color:#9ca3af;font-size:16px;"><i class="fas fa-search"></i> No materials found. Try different filters.</p>'; return; }
  grid.innerHTML = list.map(m=>`
    <div class="mat-card" data-cat="${m.cat}" data-budget="${m.budget}" id="mat-${m.id}">
      <div class="mat-card-header">
        <i class="${m.icon}"></i>
        <h3>${m.name}</h3>
        ${m.badge?`<span class="chip orange" style="margin-left:auto;font-size:10px;">${m.badge}</span>`:''}
        <span class="trend ${m.trend==='up'?'trend-up':m.trend==='down'?'trend-down':''}" style="margin-left:${m.badge?'6px':'auto'}">
          ${m.trend==='up'?'↑':m.trend==='down'?'↓':'→'}
        </span>
      </div>
      <div class="mat-card-body">
        <div class="price-row">
          <span class="price-main">₹${m.price.toLocaleString('en-IN')}</span>
          <span class="price-unit">${m.unit}</span>
          ${m.oldPrice?`<span class="price-old">₹${m.oldPrice.toLocaleString('en-IN')}</span>`:''}
        </div>
        <div class="mat-meta">
          <span class="mat-tag ${m.avail?'avail':'unavail'}">${m.avail?'✅ Available':'❌ Out of Stock'}</span>
          <span class="mat-tag"><i class="fas fa-tag"></i> ${m.trendVal}</span>
          ${m.deals?`<span class="mat-tag orange chip" style="font-size:11px;">🎁 ${m.deals}</span>`:''}
        </div>
        <p style="font-size:12px;color:#6b7280;margin-bottom:12px;">${m.desc}</p>
        <div class="dealer-mini">
          <h5><i class="fas fa-industry" style="color:#16a34a;"></i> Brands Available</h5>
          <div style="display:flex;flex-wrap:wrap;gap:4px;">${m.brands.map(b=>`<span class="chip">${b}</span>`).join('')}</div>
          <div style="margin-top:8px;">
            <span class="stars">${'★'.repeat(Math.floor(m.rating))}${'☆'.repeat(5-Math.floor(m.rating))}</span>
            <span style="font-size:12px;color:#6b7280;"> ${m.rating}/5</span>
          </div>
        </div>
        <div class="mat-btns">
          <button class="btn-mkt btn-green btn-sm" onclick="addToCart('${m.name}',${m.price},'${m.unit.split(' ')[1]||'unit'}')">
            <i class="fas fa-cart-plus"></i> Buy Now
          </button>
          <button class="btn-mkt btn-whatsapp btn-sm" onclick="whatsappEnquiry('${m.name}',${m.price})">
            <i class="fab fa-whatsapp"></i> WhatsApp
          </button>
          <button class="btn-mkt btn-outline btn-sm" onclick="addFav('${m.name}')">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── RENDER DEALERS ───────────────────────────────────────────────
function renderDealers(list){
  const grid = document.getElementById('dealerGrid');
  if(!grid) return;
  if(!list.length){ grid.innerHTML='<p style="grid-column:1/-1;text-align:center;padding:40px;color:#9ca3af;">No dealers found for this district.</p>'; return; }
  grid.innerHTML = list.map(d=>`
    <div class="dealer-card">
      <div class="dealer-card-header">
        <div class="dealer-avatar">${d.initial}</div>
        <div>
          <div class="dealer-name">${d.name} ${d.verified?'<span class="verified-badge">✓ Verified</span>':''}</div>
          <div class="dealer-loc"><i class="fas fa-map-marker-alt"></i> ${d.district}</div>
          <div class="stars">${'★'.repeat(Math.floor(d.rating))}${'☆'.repeat(5-Math.floor(d.rating))}<span style="color:#6b7280;font-size:11px;"> ${d.rating}</span></div>
        </div>
      </div>
      <div class="dealer-info-row"><i class="fas fa-cubes"></i> ${d.materials}</div>
      <div class="dealer-info-row"><i class="fas fa-phone"></i> ${d.phone}</div>
      ${d.website?`<div class="dealer-info-row"><i class="fas fa-globe"></i> <a href="https://${d.website}" target="_blank" style="color:#16a34a;">${d.website}</a></div>`:''}
      <div class="dealer-btns">
        <a href="tel:${d.phone}" class="btn-mkt btn-call btn-sm"><i class="fas fa-phone"></i> Call</a>
        <a href="https://wa.me/${d.phone.replace(/\D/g,'')}" target="_blank" class="btn-mkt btn-whatsapp btn-sm"><i class="fab fa-whatsapp"></i> WhatsApp</a>
        ${d.website?`<a href="https://${d.website}" target="_blank" class="btn-mkt btn-outline btn-sm"><i class="fas fa-globe"></i> Visit</a>`:'<button class="btn-mkt btn-outline btn-sm" onclick="showQuote(\''+d.name+'\')"><i class="fas fa-file-invoice"></i> Quote</button>'}
      </div>
    </div>
  `).join('');
}

// ── CATEGORY FILTER ──────────────────────────────────────────────
function showCat(cat, btn){
  currentCat = cat;
  document.querySelectorAll('.cat-tab').forEach(t=>t.classList.remove('active'));
  if(btn) btn.classList.add('active');
  applyFilters();
}

// ── DISTRICT FILTER ──────────────────────────────────────────────
function showDistrict(dist, btn){
  currentDistrict = dist;
  document.querySelectorAll('.dist-tab').forEach(t=>t.classList.remove('active'));
  if(btn) btn.classList.add('active');
  const filtered = dist==='all' ? DEALERS : DEALERS.filter(d=>d.district===dist);
  renderDealers(filtered);
}

// ── GENERAL FILTER ───────────────────────────────────────────────
function filterMaterials(){ applyFilters(); }

function applyFilters(){
  const district = document.getElementById('filterDistrict')?.value || '';
  const cat = document.getElementById('filterCategory')?.value || currentCat;
  const budget = document.getElementById('filterBudget')?.value || '';
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
  let list = MATERIALS.filter(m=>{
    if(cat && cat!=='all' && m.cat!==cat) return false;
    if(budget && budget!=='all' && m.budget!==budget && m.budget!=='all') return false;
    if(q && !m.name.toLowerCase().includes(q) && !m.brands.join(' ').toLowerCase().includes(q)) return false;
    return true;
  });
  renderMaterials(list);
  if(district){
    const dl = DEALERS.filter(d=>d.district===district);
    renderDealers(dl);
  }
}

function clearFilters(){
  ['filterDistrict','filterCategory','filterBudget'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  document.getElementById('searchInput').value='';
  currentCat='all';
  document.querySelectorAll('.cat-tab').forEach((t,i)=>t.classList.toggle('active',i===0));
  renderMaterials(MATERIALS);
  renderDealers(DEALERS);
}

// ── CART ─────────────────────────────────────────────────────────
function addToCart(name, price, unit){
  const existing = cart.find(i=>i.name===name);
  if(existing){ existing.qty++; }
  else { cart.push({name, price, unit, qty:1}); }
  saveCart();
  updateCartBadge();
  showToast(`✅ ${name} added to cart`);
}

function saveCart(){ localStorage.setItem('mktCart', JSON.stringify(cart)); }

function updateCartBadge(){
  const el = document.getElementById('cartCount');
  if(el) el.textContent = cart.reduce((a,i)=>a+i.qty,0);
}

function openCart(){
  document.getElementById('cartModal').classList.add('open');
  renderCart();
}
function closeCart(){ document.getElementById('cartModal').classList.remove('open'); }

function renderCart(){
  const container = document.getElementById('cartItems');
  const totalBox = document.getElementById('cartTotalBox');
  const delivBox = document.getElementById('deliveryBox');
  const actBox = document.getElementById('cartActions');
  if(!cart.length){
    container.innerHTML='<p style="color:#9ca3af;text-align:center;padding:20px;"><i class="fas fa-shopping-cart" style="font-size:32px;display:block;margin-bottom:10px;"></i> Cart is empty. Add materials to begin.</p>';
    totalBox.classList.add('hidden'); if(delivBox) delivBox.style.display='none'; if(actBox) actBox.style.display='none';
    return;
  }
  container.innerHTML = cart.map((item,idx)=>`
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${item.name}</div>
        <div style="font-size:11px;color:#9ca3af;">₹${item.price.toLocaleString('en-IN')} per ${item.unit}</div>
      </div>
      <input class="cart-item-qty" type="number" value="${item.qty}" min="1" onchange="updateQty(${idx},this.value)">
      <div class="cart-item-price">₹${(item.price*item.qty).toLocaleString('en-IN')}</div>
      <button class="cart-remove" onclick="removeFromCart(${idx})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
  const sub = cart.reduce((a,i)=>a+i.price*i.qty,0);
  const delivery = sub>=50000 ? 0 : 500;
  const grand = sub+delivery;
  document.getElementById('cartSubtotal').textContent = '₹'+sub.toLocaleString('en-IN');
  document.getElementById('cartDelivery').textContent = delivery===0?'Free':'₹'+delivery;
  document.getElementById('cartGrand').textContent = '₹'+grand.toLocaleString('en-IN');
  totalBox.classList.remove('hidden');
  if(delivBox) delivBox.style.display='block';
  if(actBox) actBox.style.display='flex';
}

function updateQty(idx, val){
  cart[idx].qty = Math.max(1, parseInt(val)||1);
  saveCart(); updateCartBadge(); renderCart();
}
function removeFromCart(idx){ cart.splice(idx,1); saveCart(); updateCartBadge(); renderCart(); }
function clearCart(){ if(confirm('Clear all items?')){ cart=[]; saveCart(); updateCartBadge(); renderCart(); }}

function checkout(){
  showToast('🚀 Proceeding to checkout… (Demo: contact dealer directly)');
  closeCart();
}
function whatsappOrder(){
  if(!cart.length) return;
  const items = cart.map(i=>`• ${i.name} x${i.qty} (₹${(i.price*i.qty).toLocaleString('en-IN')})`).join('%0A');
  const total = cart.reduce((a,i)=>a+i.price*i.qty,0);
  const msg = `🏗️ *NANO-BUILDS Material Order*%0A%0A${items}%0A%0A💰 *Total: ₹${total.toLocaleString('en-IN')}*%0A%0APlease confirm availability and delivery details.`;
  window.open(`https://wa.me/?text=${msg}`,'_blank');
}

// ── MATERIAL CALCULATOR ──────────────────────────────────────────
function calcMaterials(){
  const len = parseFloat(document.getElementById('calcLen')?.value)||0;
  const brd = parseFloat(document.getElementById('calcBrd')?.value)||0;
  const floors = parseInt(document.getElementById('calcFloors')?.value)||2;
  const type = document.getElementById('calcType')?.value;
  if(!len||!brd){ showToast('⚠️ Enter length and breadth'); return; }
  const sqft = len*brd*floors;
  const sqm = sqft*0.0929;
  // Standard TN norms per sqm:
  const cement = Math.ceil(sqm*7.5);
  const steel = (sqm*5.5).toFixed(1);
  const sand = (sqm*0.6).toFixed(2);
  const jelly = (sqm*0.6).toFixed(2);
  const bricks = Math.ceil(sqm*450);
  const paint = Math.ceil(sqft*0.18);
  calcItems = [
    {name:'Cement (OPC 53)',price:370,qty:cement,unit:'bags'},
    {name:'TMT Steel (Fe500)',price:57,qty:Math.ceil(parseFloat(steel)*1000),unit:'kg'},
    {name:'M-Sand',price:900,qty:Math.ceil(parseFloat(sand)),unit:'loads'},
    {name:'Jelly 20mm',price:1200,qty:Math.ceil(parseFloat(jelly)),unit:'loads'},
    {name:'Fly Ash Bricks',price:6,qty:bricks,unit:'pcs'},
    {name:'Interior Paint',price:220,qty:paint,unit:'litres'}
  ];
  document.getElementById('calcSummary').textContent = `${len}×${brd} ft, ${floors} floor${floors>1?'s':''} (${sqft.toFixed(0)} sq.ft)`;
  const rGrid = document.getElementById('calcResultGrid');
  rGrid.innerHTML = calcItems.map(i=>`
    <div class="calc-result-item">
      <div class="val">${i.qty.toLocaleString('en-IN')}</div>
      <div class="lbl">${i.unit}</div>
      <div style="font-size:10px;opacity:.7;margin-top:4px;">${i.name}</div>
      <div style="font-size:11px;color:#4ade80;margin-top:2px;">≈₹${(i.price*i.qty).toLocaleString('en-IN')}</div>
    </div>
  `).join('');
  document.getElementById('calcResult').classList.remove('hidden');
}

function addAllCalcToCart(){
  if(!calcItems.length){ showToast('⚠️ Calculate first'); return; }
  calcItems.forEach(i=>addToCart(i.name, i.price, i.unit));
  showToast('✅ All calculated materials added to cart!');
}

// ── AI RECOMMENDATION ────────────────────────────────────────────
function getAIRec(){
  const budget = parseFloat(document.getElementById('aiBudget')?.value)||0;
  const type = document.getElementById('aiBuildType')?.value||'Residential';
  if(!budget){ showToast('⚠️ Enter your budget'); return; }
  const resultEl = document.getElementById('aiResult');
  resultEl.innerHTML = '<div style="text-align:center;padding:20px;"><i class="fas fa-cog fa-spin" style="font-size:24px;"></i><p style="margin-top:10px;">AI analyzing your requirements...</p></div>';
  resultEl.classList.remove('hidden');
  setTimeout(()=>{
    let rec='';
    if(budget<15){
      rec=`<h4 style="margin-bottom:10px;">💡 AI Recommendation – Economy Build (₹${budget}L)</h4>
      <div class="ai-rec-chip">Fly Ash Bricks</div><div class="ai-rec-chip">India Cements PPC</div>
      <div class="ai-rec-chip">M-Sand</div><div class="ai-rec-chip">SAIL Fe415</div>
      <div class="ai-rec-chip">Nerolac Economy Paint</div>
      <p style="margin-top:12px;font-size:13px;opacity:.9;">Economy build using durable yet cost-effective materials. Estimated 600–800 sq.ft single floor construction possible with this budget in Tamil Nadu.</p>`;
    } else if(budget<35){
      rec=`<h4 style="margin-bottom:10px;">💡 AI Recommendation – Standard Build (₹${budget}L)</h4>
      <div class="ai-rec-chip">Red Bricks / Fly Ash Bricks</div><div class="ai-rec-chip">Ramco / ACC OPC 53</div>
      <div class="ai-rec-chip">M-Sand + River Sand</div><div class="ai-rec-chip">JSW TMT Fe500</div>
      <div class="ai-rec-chip">Asian Paints Royale</div><div class="ai-rec-chip">Kajaria Floor Tiles</div>
      <p style="margin-top:12px;font-size:13px;opacity:.9;">Standard quality ${type} construction. Estimated 1,000–1,500 sq.ft single floor with G+1. Good durability and finish quality.</p>`;
    } else {
      rec=`<h4 style="margin-bottom:10px;">💡 AI Recommendation – Premium Build (₹${budget}L)</h4>
      <div class="ai-rec-chip">UltraTech OPC 53</div><div class="ai-rec-chip">Tata TMT Fe500D</div>
      <div class="ai-rec-chip">River Sand (Premium)</div><div class="ai-rec-chip">UltraTech RMC M25</div>
      <div class="ai-rec-chip">Asian Paints Apex Exterior</div><div class="ai-rec-chip">Kajaria GVT Tiles</div>
      <div class="ai-rec-chip">CenturyPly BWR 18mm</div><div class="ai-rec-chip">Dr. Fixit Waterproofing</div>
      <p style="margin-top:12px;font-size:13px;opacity:.9;">Premium ${type} with top-brand materials, RMC concrete, and premium finishes. Expected 2,000+ sq.ft, G+1 with superior longevity and aesthetics.</p>`;
    }
    resultEl.innerHTML = rec;
  }, 1800);
}

// ── REGISTRATION ─────────────────────────────────────────────────
function switchReg(type, btn){
  document.querySelectorAll('.reg-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.reg-form').forEach(f=>f.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('reg'+type.charAt(0).toUpperCase()+type.slice(1)).classList.add('active');
}

function registerBuyer(){
  const name = document.getElementById('bName')?.value?.trim();
  const phone = document.getElementById('bPhone')?.value?.trim();
  const email = document.getElementById('bEmail')?.value?.trim();
  const district = document.getElementById('bDistrict')?.value;
  const reqType = document.getElementById('bReqType')?.value;
  const addr = document.getElementById('bAddr')?.value?.trim();
  if(!name||!phone){ showToast('⚠️ Name and phone are required'); return; }
  const buyers = JSON.parse(localStorage.getItem('mkt_buyers')||'[]');
  buyers.push({ name, phone, email, district, reqType, addr, registeredAt: new Date().toLocaleString('en-IN') });
  localStorage.setItem('mkt_buyers', JSON.stringify(buyers));
  showToast(`✅ Welcome ${name}! Buyer account created. Our team will contact you within 24 hours.`);
  ['bName','bPhone','bEmail','bAddr'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
}

function registerSeller(){
  const name = document.getElementById('sName')?.value?.trim();
  const owner = document.getElementById('sOwner')?.value?.trim();
  const phone = document.getElementById('sPhone')?.value?.trim();
  const email = document.getElementById('sEmail')?.value?.trim();
  const gst = document.getElementById('sGST')?.value?.trim();
  const district = document.getElementById('sDistrict')?.value;
  const mats = document.getElementById('sMats')?.value?.trim();
  const web = document.getElementById('sWeb')?.value?.trim();
  if(!name||!phone){ showToast('⚠️ Business name and phone are required'); return; }
  const sellers = JSON.parse(localStorage.getItem('mkt_sellers')||'[]');
  sellers.push({ name, owner, phone, email, gst, district, mats, web, status:'Pending', registeredAt: new Date().toLocaleString('en-IN') });
  localStorage.setItem('mkt_sellers', JSON.stringify(sellers));
  showToast(`✅ ${name} registered as dealer! Verification process will begin in 1–2 business days.`);
  ['sName','sOwner','sPhone','sEmail','sGST','sMats','sWeb'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
}

// ── ENQUIRIES ────────────────────────────────────────────────────
function whatsappEnquiry(matName, price){
  const msg = `Hello! I am interested in *${matName}* from NANO-BUILDS Marketplace.%0APrice seen: ₹${price.toLocaleString('en-IN')}%0APlease share availability and delivery options.`;
  window.open(`https://wa.me/?text=${msg}`,'_blank');
}

function addFav(name){
  let favs = JSON.parse(localStorage.getItem('mktFavs')||'[]');
  if(!favs.includes(name)){ favs.push(name); localStorage.setItem('mktFavs',JSON.stringify(favs)); showToast(`❤️ ${name} saved to favourites!`); }
  else { showToast(`Already in favourites`); }
}

function showQuote(dealerName){
  const msg = `I would like a quote from *${dealerName}* for construction materials.%0APlease provide pricing and availability details.`;
  window.open(`https://wa.me/?text=${msg}`,'_blank');
}

function showOrdering(){
  openCart();
}

// ── TOAST ────────────────────────────────────────────────────────
function showToast(msg){
  const t = document.getElementById('toast');
  const m = document.getElementById('toastMsg');
  if(!t||!m) return;
  m.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3200);
}
