import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Search, ShoppingBag, Menu, X, ArrowUpRight, Plus, Minus, Trash2, SlidersHorizontal, ChevronDown, Zap, Instagram, Heart, Check, Package, ShieldCheck, Truck, RotateCcw, LayoutDashboard, ImagePlus, Pencil, LogOut } from 'lucide-react'
import './style.css'

const initialProducts = [
  {id:1,name:'Oversized Graphic Tee',category:'T-Shirts',price:599,oldPrice:799,tag:'BESTSELLER',colors:['Black','White'],sizes:['S','M','L','XL'],image:'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900',description:'A relaxed everyday fit with a bold graphic finish. Built for effortless streetwear styling.',stock:18},
  {id:2,name:'Essential Street Hoodie',category:'Hoodies',price:1199,oldPrice:1499,tag:'NEW DROP',colors:['Black','Grey'],sizes:['S','M','L','XL'],image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900',description:'A heavyweight-feel layer with a clean silhouette for cooler days and late-night plans.',stock:12},
  {id:3,name:'Utility Cargo Pants',category:'Bottomwear',price:1399,oldPrice:1699,tag:'TRENDING',colors:['Olive','Black'],sizes:['28','30','32','34'],image:'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900',description:'Utility-inspired pockets meet an easy tapered fit. Made to move with your day.',stock:9},
  {id:4,name:'Classic Everyday Shirt',category:'Shirts',price:899,oldPrice:1099,tag:'',colors:['Blue','White'],sizes:['S','M','L','XL'],image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900',description:'A versatile shirt that works from casual plans to smart-casual looks.',stock:15},
  {id:5,name:'Sport Mode Track Jacket',category:'Sportswear',price:1499,oldPrice:1899,tag:'LIMITED',colors:['Black','Green'],sizes:['S','M','L','XL'],image:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=900',description:'Lightweight athletic styling with a sharp profile and comfortable movement.',stock:7},
  {id:6,name:'Relaxed Fit Denim',category:'Bottomwear',price:1299,oldPrice:1599,tag:'',colors:['Blue','Black'],sizes:['28','30','32','34','36'],image:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=900',description:'Relaxed denim with a modern wash. An easy anchor for daily outfits.',stock:20},
  {id:7,name:'Minimal Logo Cap',category:'Accessories',price:399,oldPrice:499,tag:'UNDER ₹499',colors:['Black','Green'],sizes:['One Size'],image:'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=900',description:'A clean finishing touch with an adjustable fit and minimal logo detail.',stock:25},
  {id:8,name:'Everyday Comfort Sneakers',category:'Footwear',price:1799,oldPrice:2199,tag:'JUST IN',colors:['White','Black'],sizes:['6','7','8','9','10'],image:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900',description:'Everyday sneakers with a bold profile and versatile colourway.',stock:11}
]
const money = n => '₹' + Number(n || 0).toLocaleString('en-IN')
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }

function App(){
  const [products,setProducts] = useState(()=>load('fmx_products',initialProducts))
  const [cart,setCart] = useState(()=>load('fmx_cart',[]))
  const [view,setView] = useState('home')
  const [category,setCategory] = useState('All')
  const [search,setSearch] = useState('')
  const [sort,setSort] = useState('featured')
  const [selected,setSelected] = useState(null)
  const [size,setSize] = useState('')
  const [color,setColor] = useState('')
  const [qty,setQty] = useState(1)
  const [drawer,setDrawer] = useState(false)
  const [mobileMenu,setMobileMenu] = useState(false)
  const [toast,setToast] = useState('')
  const [checkout,setCheckout] = useState({name:'',phone:'',email:'',address:'',city:'',pin:'',notes:''})
  const [order,setOrder] = useState(null)
  const [admin,setAdmin] = useState(false)
  const [adminPass,setAdminPass] = useState('')
  const [editing,setEditing] = useState(null)
  const [orders,setOrders] = useState(()=>load('fmx_orders',[]))
  const [wishlist,setWishlist] = useState(()=>load('fmx_wishlist',[]))
  const [filterOpen,setFilterOpen] = useState(false)

  useEffect(()=>localStorage.setItem('fmx_products',JSON.stringify(products)),[products])
  useEffect(()=>localStorage.setItem('fmx_cart',JSON.stringify(cart)),[cart])
  useEffect(()=>localStorage.setItem('fmx_orders',JSON.stringify(orders)),[orders])
  useEffect(()=>localStorage.setItem('fmx_wishlist',JSON.stringify(wishlist)),[wishlist])
  useEffect(()=>{ if(toast){const t=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(t)} },[toast])

  const categories=['All','T-Shirts','Shirts','Hoodies','Bottomwear','Sportswear','Footwear','Accessories']
  const filtered=useMemo(()=>{
    let p=products.filter(x=>(category==='All'||x.category===category)&&(`${x.name} ${x.category}`).toLowerCase().includes(search.toLowerCase()))
    if(sort==='low')p=[...p].sort((a,b)=>a.price-b.price)
    if(sort==='high')p=[...p].sort((a,b)=>b.price-a.price)
    if(sort==='new')p=[...p].reverse()
    return p
  },[products,category,search,sort])
  const count=cart.reduce((a,b)=>a+b.qty,0)
  const subtotal=cart.reduce((a,b)=>a+b.price*b.qty,0)
  const shipping=subtotal===0||subtotal>=1999?0:99
  const total=subtotal+shipping

  const addToCart=(p,s,c,q=1)=>{
    if(!s){setToast('Select a size first');return}
    setCart(old=>{const i=old.findIndex(x=>x.id===p.id&&x.size===s&&x.color===c);if(i>=0)return old.map((x,j)=>j===i?{...x,qty:x.qty+q}:x);return [...old,{...p,size:s,color:c,qty:q}]})
    setToast('Added to your bag');setDrawer(true)
  }
  const updateQty=(idx,d)=>setCart(old=>old.map((x,i)=>i===idx?{...x,qty:Math.max(1,x.qty+d)}:x))
  const removeItem=idx=>setCart(old=>old.filter((_,i)=>i!==idx))
  const openProduct=p=>{setSelected(p);setSize('');setColor(p.colors?.[0]||'');setQty(1);setView('product');window.scrollTo(0,0)}
  const goShop=(cat='All')=>{setCategory(cat);setView('shop');setMobileMenu(false);window.scrollTo(0,0)}
  const toggleWish=id=>setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id])
  const placeOrder=e=>{
    e.preventDefault()
    if(!cart.length)return
    const newOrder={id:'FMX'+Date.now().toString().slice(-7),date:new Date().toLocaleString('en-IN'),items:cart,customer:checkout,subtotal,shipping,total,status:'Order placed — payment on delivery / manual confirmation'}
    setOrders(old=>[newOrder,...old]);setOrder(newOrder);setCart([]);setView('success');window.scrollTo(0,0)
  }
  const loginAdmin=()=>{if(adminPass==='fashmax123'){setAdmin(true);setView('admin');setToast('Admin mode opened')}else setToast('Incorrect demo password')}
  const saveProduct=p=>{setProducts(old=>p.id?old.map(x=>x.id===p.id?p:x):[{...p,id:Date.now()},...old]);setEditing(null);setToast('Product saved')}
  const ProductCard=({p})=><article className="product-card">
    <div className="product-image" onClick={()=>openProduct(p)}><img src={p.image} alt={p.name}/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={`wish ${wishlist.includes(p.id)?'active':''}`} onClick={e=>{e.stopPropagation();toggleWish(p.id)}} aria-label="Wishlist"><Heart size={17} fill={wishlist.includes(p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={e=>{e.stopPropagation();openProduct(p)}}>QUICK VIEW <ArrowUpRight size={14}/></button></div>
    <div className="product-info"><div className="product-category">{p.category}</div><h3 onClick={()=>openProduct(p)}>{p.name}</h3><div className="price-line"><strong>{money(p.price)}</strong>{p.oldPrice&&<del>{money(p.oldPrice)}</del>}{p.oldPrice&&<span className="discount">{Math.round((1-p.price/p.oldPrice)*100)}% OFF</span>}</div></div>
  </article>

  return <div className="app-shell">
    <div className="announcement"><span>FRESH FITS. MAXIMUM ENERGY.</span><span>FREE SHIPPING ON ORDERS ABOVE ₹1,999</span></div>
    <header className="header">
      <button className="icon-btn mobile-only" onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button>
      <button className="brand" onClick={()=>{setView('home');window.scrollTo(0,0)}}>FASH<span>MAX</span><i>.</i></button>
      <nav className={mobileMenu?'nav open':'nav'}>{['New Arrivals','T-Shirts','Shirts','Hoodies','Bottomwear','Sportswear'].map((n,i)=><button key={n} onClick={()=>goShop(i===0?'All':n)}>{n}</button>)}</nav>
      <div className="header-actions"><button className="icon-btn search-trigger" onClick={()=>{setView('shop');setTimeout(()=>document.getElementById('searchbox')?.focus(),50)}}><Search/></button><button className="bag-btn" onClick={()=>setDrawer(true)}><ShoppingBag size={19}/><span>BAG</span><b>{count}</b></button></div>
    </header>

    {view==='home'&&<main>
      <section className="hero">
        <div className="hero-grid"></div><div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> THE NEW STREET CULTURE</div><h1>WEAR<br/><em>YOUR</em><br/>EDGE<span>.</span></h1><p>Everyday fits. Unfiltered attitude.<br/>Find your next favourite look.</p><div className="hero-actions"><button className="btn-primary" onClick={()=>goShop()}>SHOP THE DROP <ArrowUpRight size={18}/></button><button className="text-link" onClick={()=>goShop('Sportswear')}>EXPLORE SPORTSWEAR</button></div><div className="hero-foot"><span>01 / 03</span><div className="hero-progress"><i/></div><span>STYLE HAS NO RULES</span></div></div>
        <div className="hero-visual"><div className="hero-orbit"></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1200" alt="Fashmax streetwear collection"/></div><div className="hero-stamp">F<span>M</span><br/>X</div><div className="floating-label">DROP 001<br/><b>THE EVERYDAY EDIT</b></div><div className="vertical-text">FASHMAX / EST. 2026</div></div>
      </section>
      <section className="ticker"><div>{Array.from({length:5},(_,i)=><span key={i}>NO LIMITS <b>✳</b> NEW ENERGY <b>✳</b> OWN YOUR STYLE <b>✳</b></span>)}</div></section>
      <section className="section-pad">
        <div className="section-heading"><div><div className="eyebrow">CURATED FOR YOUR EVERYDAY</div><h2>SHOP BY <em>VIBE.</em></h2></div><button className="text-link" onClick={()=>goShop()}>VIEW ALL PRODUCTS <ArrowUpRight size={16}/></button></div>
        <div className="category-grid">{[{name:'T-SHIRTS',cat:'T-Shirts',img:'photo-1521572163474-6864f9cf17ab'},{name:'BOTTOMWEAR',cat:'Bottomwear',img:'photo-1542272604-787c3835535d'},{name:'SPORTSWEAR',cat:'Sportswear',img:'photo-1551028719-00167b16eac5'},{name:'HOODIES',cat:'Hoodies',img:'photo-1556821840-3a63f95609a7'}].map((c,i)=><button className={`category-tile tile-${i}`} key={c.cat} onClick={()=>goShop(c.cat)}><img src={`https://images.unsplash.com/${c.img}?w=800`} alt=""/><span>0{i+1}</span><strong>{c.name}</strong><ArrowUpRight/></button>)}</div>
      </section>
      <section className="featured section-pad"><div className="section-heading"><div><div className="eyebrow">HANDPICKED FOR YOU</div><h2>THE <em>HOT LIST.</em></h2></div><button className="text-link" onClick={()=>goShop()}>SHOP ALL <ArrowUpRight size={16}/></button></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} p={p}/>)}</div></section>
      <section className="manifesto"><div className="manifesto-mark">FMX<span>®</span></div><div><div className="eyebrow">NOT HERE TO BLEND IN</div><h2>MAKE YOUR<br/><em>OWN</em> RULES.</h2></div><p>Style is not about fitting in. It is about showing up exactly as you are. Find the pieces that feel like you.</p><button className="btn-outline" onClick={()=>goShop()}>FIND YOUR FIT <ArrowUpRight/></button></section>
      <section className="benefits"><div><Truck/><b>DELIVERY ACROSS INDIA</b><small>Shipping at checkout</small></div><div><ShieldCheck/><b>SECURE CHECKOUT</b><small>Payment options coming soon</small></div><div><RotateCcw/><b>EASY EXCHANGE</b><small>Terms apply</small></div><div><Package/><b>FRESH DROPS</b><small>New styles, often</small></div></section>
    </main>}

    {view==='shop'&&<main className="shop-page section-pad"><div className="shop-top"><div className="eyebrow">FASHMAX COLLECTION / 2026</div><h1>THE <em>SHOP.</em></h1><p>Find the fit. Own the moment.</p></div><div className="shop-toolbar"><div className="category-pills">{categories.map(c=><button className={category===c?'selected':''} key={c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="shop-controls"><div className="search-box"><Search size={17}/><input id="searchbox" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search the collection"/></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option></select></div></div><div className="result-count">{filtered.length} PRODUCTS FOUND</div><div className="product-grid shop-grid">{filtered.map(p=><ProductCard key={p.id} p={p}/>)}</div>{!filtered.length&&<div className="empty-state">NO PRODUCTS FOUND. TRY ANOTHER SEARCH.</div>}</main>}

    {view==='product'&&selected&&<main className="product-page section-pad"><button className="back-link" onClick={()=>goShop()}>← BACK TO SHOP</button><div className="product-detail"><div className="detail-image"><img src={selected.image} alt={selected.name}/><span className="detail-watermark">FMX</span></div><div className="detail-copy"><div className="eyebrow">{selected.category} / FASHMAX ORIGINALS</div><h1>{selected.name}</h1><div className="detail-price">{money(selected.price)} {selected.oldPrice&&<del>{money(selected.oldPrice)}</del>}</div><p>{selected.description}</p><div className="option-block"><label>SELECT SIZE <span>SIZE GUIDE ↗</span></label><div className="option-row">{selected.sizes.map(s=><button key={s} className={size===s?'chosen':''} onClick={()=>setSize(s)}>{s}</button>)}</div></div><div className="option-block"><label>SELECT COLOUR</label><div className="color-row">{selected.colors.map(c=><button key={c} className={color===c?'color-chosen':''} onClick={()=>setColor(c)}><i style={{background:c.toLowerCase()}}/>{c}</button>)}</div></div><div className="buy-row"><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={15}/></button><b>{qty}</b><button onClick={()=>setQty(qty+1)}><Plus size={15}/></button></div><button className="btn-primary add-cart" onClick={()=>addToCart(selected,size,color,qty)}>ADD TO BAG — {money(selected.price*qty)} <ShoppingBag size={17}/></button></div><div className="detail-note"><Truck size={17}/> Free shipping on orders above ₹1,999</div><div className="detail-note"><RotateCcw size={17}/> Exchange policy applies. Check store terms.</div><div className="stock-note">{selected.stock>0?`● ${selected.stock} pieces currently listed in stock`:'Currently out of stock'}</div></div></div></main>}

    {view==='checkout'&&<main className="checkout-page section-pad"><div className="eyebrow">ALMOST YOURS</div><h1>CHECK <em>OUT.</em></h1><div className="checkout-layout"><form className="checkout-form" onSubmit={placeOrder}><h2>DELIVERY DETAILS</h2><div className="form-grid"><label>Full name<input required value={checkout.name} onChange={e=>setCheckout({...checkout,name:e.target.value})} placeholder="Your name"/></label><label>Mobile number<input required pattern="[0-9]{10}" value={checkout.phone} onChange={e=>setCheckout({...checkout,phone:e.target.value})} placeholder="10-digit mobile number"/></label><label>Email address<input type="email" value={checkout.email} onChange={e=>setCheckout({...checkout,email:e.target.value})} placeholder="Optional"/></label><label>PIN code<input required pattern="[0-9]{6}" value={checkout.pin} onChange={e=>setCheckout({...checkout,pin:e.target.value})} placeholder="6-digit PIN code"/></label><label className="wide">Full delivery address<textarea required rows="3" value={checkout.address} onChange={e=>setCheckout({...checkout,address:e.target.value})} placeholder="House / street / landmark"/></label><label>City<input required value={checkout.city} onChange={e=>setCheckout({...checkout,city:e.target.value})} placeholder="City"/></label><label>Order notes<input value={checkout.notes} onChange={e=>setCheckout({...checkout,notes:e.target.value})} placeholder="Optional"/></label></div><div className="payment-placeholder"><ShieldCheck/><div><b>PAYMENT GATEWAY NOT CONNECTED</b><small>This demo checkout records an order request only. No online payment will be collected.</small></div></div><button className="btn-primary place-order" type="submit">PLACE ORDER REQUEST <ArrowUpRight/></button></form><aside className="order-summary"><h2>YOUR BAG ({count})</h2>{cart.map((x,i)=><div className="summary-item" key={i}><img src={x.image}/><div><b>{x.name}</b><small>{x.size} / {x.color} · Qty {x.qty}</small><strong>{money(x.price*x.qty)}</strong></div></div>)}<div className="summary-total"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Shipping</span><b>{shipping?money(shipping):'FREE'}</b></div><div className="grand"><span>Total</span><b>{money(total)}</b></div></div></aside></div></main>}

    {view==='success'&&order&&<main className="success-page section-pad"><div className="success-icon"><Check size={42}/></div><div className="eyebrow">ORDER REQUEST RECEIVED</div><h1>YOU'RE <em>ON.</em></h1><p>Your order request has been recorded. The store team will contact you to confirm availability and payment.</p><div className="success-card"><span>ORDER REFERENCE</span><strong>{order.id}</strong><div>{order.items.map(x=><p key={x.id}>{x.name} · {x.size} · {x.qty} × {money(x.price)}</p>)}</div><hr/><b>ORDER TOTAL: {money(order.total)}</b><small>Payment is not collected on this demo website.</small></div><button className="btn-primary" onClick={()=>{setView('shop');setOrder(null)}}>CONTINUE SHOPPING <ArrowUpRight/></button></main>}

    {view==='admin'&&<main className="admin-page section-pad"><div className="admin-head"><div><div className="eyebrow">STORE CONTROL CENTRE</div><h1>ADMIN <em>PANEL.</em></h1></div><button className="btn-outline" onClick={()=>{setAdmin(false);setView('home')}}><LogOut size={16}/> EXIT ADMIN</button></div><div className="admin-stats"><div><small>PRODUCTS</small><b>{products.length}</b></div><div><small>ORDER REQUESTS</small><b>{orders.length}</b></div><div><small>WISHLIST SAVES</small><b>{wishlist.length}</b></div></div><div className="admin-section"><div className="admin-section-head"><h2>PRODUCT INVENTORY</h2><button className="btn-primary" onClick={()=>setEditing({name:'',category:'T-Shirts',price:'',oldPrice:'',tag:'NEW',colors:['Black'],sizes:['S','M','L','XL'],image:'',description:'',stock:0})}><Plus/> ADD PRODUCT</button></div>{editing&&<ProductEditor item={editing} onSave={saveProduct} onCancel={()=>setEditing(null)}/>}<div className="admin-table">{products.map(p=><div className="admin-row" key={p.id}><img src={p.image}/><div><b>{p.name}</b><small>{p.category} · {p.stock} in stock</small></div><strong>{money(p.price)}</strong><button className="icon-btn" onClick={()=>setEditing({...p})}><Pencil size={16}/></button><button className="icon-btn danger" onClick={()=>setProducts(old=>old.filter(x=>x.id!==p.id))}><Trash2 size={16}/></button></div>)}</div></div><div className="admin-section"><h2>ORDER REQUESTS</h2>{orders.length?orders.map(o=><div className="order-admin" key={o.id}><b>{o.id}</b><span>{o.customer.name} · {o.customer.phone}</span><strong>{money(o.total)}</strong><small>{o.date}</small></div>):<p className="muted">No order requests yet.</p>}</div><div className="admin-warning">DEMO ADMIN: data is saved in this browser only. It is not a secure multi-user store backend.</div></main>}

    <footer className="footer"><div className="footer-top"><div><button className="brand footer-brand" onClick={()=>setView('home')}>FASH<span>MAX</span><i>.</i></button><p>Everyday fits. Maximum energy.<br/>Wear your edge.</p></div><div><b>EXPLORE</b><button onClick={()=>goShop()}>Shop all</button><button onClick={()=>goShop('T-Shirts')}>T-Shirts</button><button onClick={()=>goShop('Sportswear')}>Sportswear</button><button onClick={()=>goShop('Accessories')}>Accessories</button></div><div><b>HELP</b><span>Shipping information</span><span>Exchange policy</span><span>Contact the store</span><span>FAQs</span></div><div><b>FOLLOW THE DROP</b><span>Get the latest collection updates.</span><div className="social"><Instagram/><span>@fashmax</span></div></div></div><div className="footer-bottom"><span>© 2026 FASHMAX. ALL RIGHTS RESERVED.</span><span>BUILT FOR EVERYDAY MOVEMENT.</span><button onClick={()=>setView('admin-login')}>STAFF ACCESS</button></div></footer>

    {view==='admin-login'&&<div className="login-overlay"><div className="login-card"><button className="close" onClick={()=>setView('home')}><X/></button><div className="eyebrow">RESTRICTED ACCESS</div><h2>STAFF <em>LOGIN.</em></h2><p>Enter the demo admin password to manage products and view order requests.</p><input type="password" value={adminPass} onChange={e=>setAdminPass(e.target.value)} placeholder="Admin password" onKeyDown={e=>e.key==='Enter'&&loginAdmin()}/><button className="btn-primary" onClick={loginAdmin}>ENTER ADMIN <ArrowUpRight/></button><small>Demo password: fashmax123</small></div></div>}

    {drawer&&<div className="drawer-overlay" onClick={()=>setDrawer(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>YOUR BAG <span>({count})</span></h2><button className="icon-btn" onClick={()=>setDrawer(false)}><X/></button></div>{!cart.length?<div className="empty-bag"><ShoppingBag size={38}/><h3>YOUR BAG IS EMPTY.</h3><p>Find something that feels like you.</p><button className="btn-primary" onClick={()=>{setDrawer(false);goShop()}}>START SHOPPING <ArrowUpRight/></button></div>:<><div className="cart-items">{cart.map((x,i)=><div className="cart-item" key={i}><img src={x.image}/><div className="cart-item-info"><b>{x.name}</b><small>{x.size} / {x.color}</small><strong>{money(x.price)}</strong><div className="cart-qty"><button onClick={()=>updateQty(i,-1)}><Minus size={13}/></button><span>{x.qty}</span><button onClick={()=>updateQty(i,1)}><Plus size={13}/></button><button className="remove" onClick={()=>removeItem(i)}><Trash2 size={14}/></button></div></div></div>)}</div><div className="drawer-bottom"><div><span>Subtotal</span><b>{money(subtotal)}</b></div><small>{shipping?'Shipping '+money(shipping):'You unlocked free shipping'}</small><button className="btn-primary" onClick={()=>{setDrawer(false);setView('checkout');window.scrollTo(0,0)}}>PROCEED TO CHECKOUT <ArrowUpRight/></button><button className="continue" onClick={()=>setDrawer(false)}>CONTINUE SHOPPING</button></div></>}</aside></div>}
    {toast&&<div className="toast"><Zap size={16}/>{toast}</div>}
  </div>
}

function ProductEditor({item,onSave,onCancel}){
 const [p,setP]=useState(item)
 const set=(k,v)=>setP(old=>({...old,[k]:v}))
 return <form className="editor" onSubmit={e=>{e.preventDefault();onSave({...p,price:Number(p.price),oldPrice:Number(p.oldPrice)||0,stock:Number(p.stock),colors:Array.isArray(p.colors)?p.colors:String(p.colors).split(',').map(x=>x.trim()),sizes:Array.isArray(p.sizes)?p.sizes:String(p.sizes).split(',').map(x=>x.trim())})}}>
 <input required placeholder="Product name" value={p.name} onChange={e=>set('name',e.target.value)}/><select value={p.category} onChange={e=>set('category',e.target.value)}>{['T-Shirts','Shirts','Hoodies','Bottomwear','Sportswear','Footwear','Accessories'].map(x=><option>{x}</option>)}</select><input required type="number" placeholder="Price" value={p.price} onChange={e=>set('price',e.target.value)}/><input type="number" placeholder="Old price" value={p.oldPrice} onChange={e=>set('oldPrice',e.target.value)}/><input placeholder="Image URL" value={p.image} onChange={e=>set('image',e.target.value)}/><input placeholder="Colours, comma separated" value={Array.isArray(p.colors)?p.colors.join(', '):p.colors} onChange={e=>set('colors',e.target.value)}/><input placeholder="Sizes, comma separated" value={Array.isArray(p.sizes)?p.sizes.join(', '):p.sizes} onChange={e=>set('sizes',e.target.value)}/><input type="number" placeholder="Stock" value={p.stock} onChange={e=>set('stock',e.target.value)}/><input placeholder="Tag e.g. NEW DROP" value={p.tag} onChange={e=>set('tag',e.target.value)}/><textarea placeholder="Description" value={p.description} onChange={e=>set('description',e.target.value)}/><div className="editor-actions"><button className="btn-primary">SAVE PRODUCT</button><button type="button" className="btn-outline" onClick={onCancel}>CANCEL</button></div></form>
}
createRoot(document.getElementById('root')).render(<App/>)
