import Link from "next/link";
import { Zap, Gamepad2, ShieldCheck, Gauge, Snowflake, ArrowUpRight, UserRound, Download } from "lucide-react";
import { products } from "@/lib/products";

export default function Home() {
  return <main className="shell">
    <header className="header">
      <Link href="/" className="brand"><span style={{color:"#79d4ff"}}>❄</span> FROST<b> TWEAKS</b></Link>
      <nav className="nav"><a href="#features">Features</a><Link href="/products">Products</Link><a href="#pricing">Pricing</a></nav>
      <div className="actions"><Link className="btn" href="/login">Log in</Link><Link className="btn primary" href="/register">Get started <ArrowUpRight size={15}/></Link></div>
    </header>
    <section className="hero">
      <div><div className="eyebrow">❄ THE PERFORMANCE ECOSYSTEM</div><h1>YOUR PC.<br/><span className="grad">YOUR RULES.</span></h1>
        <p className="lead">A growing home for Windows and gaming optimization tools. Discover useful tweaks, manage your products and keep control of your setup.</p>
        <div className="hero-buttons"><Link className="btn primary" href="/products"><Download size={16}/> Explore products</Link><Link className="btn" href="#features">Discover Frost</Link></div>
        <div className="hero-points"><span>◆ Windows 10 / 11</span><span>◆ Free &amp; Premium</span><span>◆ Account dashboard</span></div>
      </div>
      <div className="preview"><div className="preview-top"><span>❄ FROST CONTROL CENTER</span><span>PLATFORM PREVIEW</span></div><h3>One place. More control.</h3><p>Your optimization toolkit starts here.</p><div className="tiles">
        <div className="tile"><Zap color="#78d3ff"/><strong>Performance</strong><span>System tuning</span></div><div className="tile"><Gamepad2 color="#78d3ff"/><strong>Gaming</strong><span>Game-focused tools</span></div><div className="tile"><ShieldCheck color="#78d3ff"/><strong>Protection</strong><span>Backups &amp; control</span></div><div className="tile"><Gauge color="#78d3ff"/><strong>Monitoring</strong><span>System overview</span></div>
      </div></div>
    </section>
    <section className="section" id="features"><div className="section-title"><div className="eyebrow">THE FROST ECOSYSTEM</div><h2>BUILT TO <span className="grad">GROW.</span></h2><p>Start with the essentials. Add more products and capabilities as Frost evolves.</p></div>
      <div className="cards"><article className="card"><Zap className="symbol"/><h3>Optimization tools</h3><p>Windows, Fortnite, hardware and network-focused utilities in one ecosystem.</p></article><article className="card"><UserRound className="symbol"/><h3>Your account</h3><p>A personal dashboard for products, downloads and purchased entitlements.</p></article><article className="card"><ShieldCheck className="symbol"/><h3>Controlled access</h3><p>Free and premium product access, with server-verified purchase records.</p></article></div>
    </section>
    <section className="section" id="pricing"><div className="section-title"><div className="eyebrow">PRODUCTS</div><h2>CHOOSE YOUR <span className="grad">FROST.</span></h2><p>Initial product lineup — details and availability will be confirmed before launch.</p></div>
      <div className="cards">{products.map(p=><article className="card" key={p.slug}><div className="eyebrow">{p.tier}</div><h3>{p.name}</h3><p>{p.description}</p><div className="price">{p.price===0?"FREE":`${(p.price/100).toFixed(2)} CZK`} <small>{p.price===0?"":"one-time · proposed"}</small></div><Link className="btn primary" href="/products">View product <ArrowUpRight size={15}/></Link></article>)}</div>
    </section>
    <section className="cta"><div className="eyebrow">START YOUR JOURNEY</div><h2>WELCOME TO <span className="grad">FROST.</span></h2><p>Create an account and be ready for the growing Frost Tweaks ecosystem.</p><Link className="btn primary" href="/register">Create your account <ArrowUpRight size={15}/></Link></section>
    <footer className="footer"><span>❄ FROST TWEAKS © {new Date().getFullYear()}</span><span>Independent optimization project · Not affiliated with Epic Games</span></footer>
  </main>;
}