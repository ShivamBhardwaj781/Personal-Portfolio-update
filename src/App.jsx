import { useState, useEffect, useRef, useCallback } from "react";

/* ─────────────────────────── DATA ─────────────────────────── */
const SKILLS = [
  { color:"yellow", title:"Languages", items:["JavaScript","TypeScript","Python","C","SQL"] },
  { color:"blue",   title:"Backend",   items:["Node.js","Express.js","Next.js","GraphQL","Socket.IO","REST APIs"] },
  { color:"green",  title:"Frontend",  items:["React.js","Redux","HTML5","Tailwind CSS","Chart.js"] },
  { color:"pink",   title:"Databases", items:["MongoDB","PostgreSQL","Redis","MySQL","Firebase","Supabase"] },
  { color:"orange", title:"Security",  items:["JWT / OAuth2","RBAC","HTTPS/TLS","Bcrypt","Clean Arch."] },
  { color:"purple", title:"DevOps",    items:["Docker","Kubernetes","GitHub Actions","Nginx","PM2","Jest / Mocha"] },
];

const EXPERIENCES = [
  {
    tag:"Part-Time Intern", tagClass:"intern",
    date:"Jan 2026 – Mar 2026 · Hybrid · Pune",
    role:"Full Stack Developer Intern",
    company:"UrbanWeb.Host",
    accent:"#c0392b",
    points:[
      "Building a <strong>B2B procurement platform</strong> with separate modules for Suppliers, Buyers, RFQ workflows, and Admin Panel using Node.js & Express.js.",
      "Designed <strong>role-based access control (RBAC)</strong> for three user types — reducing unauthorized endpoint access and improving platform security posture.",
      "Set up <strong>Docker containerization</strong> and GitHub Actions CI/CD pipeline, cutting manual deployment time by ~60% and enabling zero-downtime releases.",
      "Wrote <strong>unit and integration tests</strong> using Jest for critical RFQ workflow paths, achieving 85%+ test coverage across core API modules.",
    ],
  },
  {
    tag:"Internship", tagClass:"intern",
    date:"Jun 2025 – Dec 2025 · Remote · Pune",
    role:"Backend Developer Intern",
    company:"Blue PlanetInfo Solution Pvt. Ltd.",
    link:"https://www.linkedin.com/posts/shivam-sharma-193226311_nodejs-bpis-fullstack-activity-7419465430936858624-0-y_?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE87s38BApaSIyjCF-FX4YxgACFwQcw_JQg",
    accent:"#1a4a7a",
    points:[
      "Engineered and refactored <strong>15+ RESTful APIs</strong> — cut average response time from <strong>952ms → 689ms</strong> via MongoDB query optimization and indexing strategies.",
      "Implemented <strong>Redis caching layer</strong> for frequently-queried endpoints, reducing database load by 45% during peak traffic windows.",
      "Architected a production-grade platform on the <strong>MERN stack</strong> following clean architecture — separating concerns across controller, service, and repository layers.",
      "Maintained <strong>95.2% system uptime</strong> through proactive error logging using Winston, Sentry integration, and automated health-check alerts.",
    ],
  },
  {
    tag:"Internship", tagClass:"intern",
    date:"Mar 2025 – Jun 2025 · Remote",
    role:"Web Developer Intern",
    company:"GlowLogics Solutions Pvt. Ltd.",
    link:"https://www.linkedin.com/posts/shivam-sharma-193226311_internshipcompleted-webdevelopment-glowlogicssolutions-activity-7343720371805659136-jkun?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE87s38BApaSIyjCF-FX4YxgACFwQcw_JQg",
    accent:"#1a5c2e",
    points:[
      "Designed and developed <strong>responsive landing pages</strong> and company web components using React.js and Tailwind CSS, improving mobile performance scores by 30%.",
      "Integrated <strong>RESTful APIs</strong> into front-end dashboards, enabling real-time data rendering and reducing manual reporting effort across client portals.",
      "Collaborated with design team to convert <strong>Figma mockups</strong> to pixel-perfect, cross-browser compatible interfaces — reducing QA revision cycles by 40%.",
      "Implemented <strong>form validation, authentication flows</strong> and basic CRUD operations, contributing to 3 client-facing product features shipped within sprint timelines.",
    ],
  },
  {
    tag:"Education", tagClass:"edu",
    date:"2022 – 2026 · Greater Noida, UP",
    role:"B.Tech — Computer Science Engineering",
    company:"G.L. Bajaj Institute of Technology and Management",
    accent:"#8b7355",
    points:[
      "Strong foundations in <strong>DSA, OS, Computer Networks</strong> — solved 300+ problems on LeetCode and competitive platforms.",
      "Team Lead awarded <strong>Top Performer – RISE 1.0</strong> for exceptional delivery and leadership during group project cycles.",
    ],
  },
];

const PROJECTS = [
  {
    status:"SHIPPED", statusClass:"done",
    name:"CouponX",
    desc:"Offer Redemption Platform with real-time flash deal broadcasts via Socket.IO, live expiry countdowns, and server-side coupon deduction preventing client-side tampering.",
    tech:["MERN","Razorpay","Socket.IO","Redis","Docker"],
    link:"https://drive.google.com/file/d/1WVi2GoaUab1GF5bQXjAiYIhUwua9dXIY/view?usp=sharing",
    GitHub:"https://github.com/Aiden781Xx/ExclusiveDeal.git",
    linkLabel:"↗ View Demo",
  },
  {
    status:"SHIPPED", statusClass:"done",
    name:"Restaurant Ordering",
    desc:"Full-stack food ordering system. Page load 3.2s → 1.8s via code splitting & lazy loading. Stripe webhook verification with idempotency keys for payment integrity.",
    tech:["MERN","Stripe","Socket.IO","Render"],
    link:"https://github.com/Aiden781Xx/food-frontend.git",
    linkLabel:"↗ GitHub",
  },
  {
    status:"IN PROGRESS", statusClass:"wip",
    name:"E-Commerce Platform",
    desc:"Scalable store combining full-text MongoDB indexing + Redis caching for fast product search. Razorpay payments, Docker containerization, GitHub Actions CI/CD.",
    tech:["MERN","JWT","Redis","Razorpay","Docker"],
    link:"https://github.com/Aiden781Xx/E-Commerce-Full-Stack.git",
    linkLabel:"↗ GitHub",
  },
];
 const ACHIEVEMENTS = [
  { 
    ribbon: "AWARD", 
    icon: "🏆", 
    title: "Top Performer — RISE 1.0", 
    desc: "Awarded for exceptional delivery and leadership as Team Lead during internship. Recognised across the entire batch."
  },
  { 
    ribbon: "SKILL", 
    icon: "🧩", 
    title: "300+ DSA Problems", 
    desc: "Strong algorithmic thinking across LeetCode, HackerRank and other competitive programming platforms.",
    link: "https://leetcode.com/u/Shivamsharma750/" 
  },
  { 
    ribbon: "CERT",  
    icon: "🤖", 
    title: "GenAI Bootcamp", 
    desc: "Completed Vaibhav Sisinty's AI Bootcamp — prompt engineering, AI workflow automation, and n8n integrations.",
    link: "https://www.linkedin.com/posts/shivam-sharma-193226311_ai-backenddevelopment-learningjourney-activity-7367633621542707203-vWvX?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE87s38BApaSIyjCF-FX4YxgACFwQcw_JQg" 
  },
  { 
    ribbon: "OSS",   
    icon: "⚡", 
    title: "Open Source Active", 
    desc: "Maintaining personal GitHub with documented projects, detailed READMEs, and consistent contribution history.",
    link: "https://github.com/Aiden781Xx" // Or a LinkedIn post about your OS work
  },
];

const RESUME = "https://drive.google.com/file/d/1hXFjLmU5TdfBl_X_M5TEUiUJ4vUJBW58/view?usp=sharing";

/* ─────────────────────── GLOBAL CSS ────────────────────────── */
const G = `
  @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Kalam:wght@300;400;700&family=Special+Elite&family=Share+Tech+Mono&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;cursor:none!important}
  html{scroll-behavior:smooth}
  body{
    background:#f5f0e8;color:#1a1408;overflow-x:hidden;font-family:'Kalam',cursive;
    background-image:
      linear-gradient(rgba(26,20,8,.05) 1px,transparent 1px),
      linear-gradient(90deg,rgba(26,20,8,.05) 1px,transparent 1px),
      linear-gradient(rgba(26,20,8,.10) 1px,transparent 1px),
      linear-gradient(90deg,rgba(26,20,8,.10) 1px,transparent 1px);
    background-size:20px 20px,20px 20px,100px 100px,100px 100px;
  }
  ::selection{background:rgba(192,57,43,.18)}
  strong{font-weight:700}
  mark{background:linear-gradient(180deg,transparent 50%,rgba(254,240,138,.75) 50%);color:inherit}

  @keyframes fadeUp   {from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:none}}
  @keyframes fadeLeft {from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
  @keyframes popIn    {0%{opacity:0;transform:scale(.78) rotate(-4deg)}70%{transform:scale(1.04) rotate(.5deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
  @keyframes spinCW   {to{transform:translateY(-50%) rotate(360deg)}}
  @keyframes spinCCW  {to{transform:translateY(-50%) rotate(-360deg)}}
  @keyframes floatCard{0%,100%{transform:translateY(-50%) rotate(2deg)}50%{transform:translateY(calc(-50% - 12px)) rotate(1deg)}}
  @keyframes blink    {0%,100%{opacity:1}50%{opacity:0}}
  @keyframes wiggle   {0%,100%{transform:rotate(-3deg) scale(1)}50%{transform:rotate(3deg) scale(1.05)}}
  @keyframes inkRipple{0%{transform:scale(0);opacity:.7}100%{transform:scale(3);opacity:0}}
  @keyframes scrollDot{0%,100%{opacity:1;transform:translateY(0)}50%{opacity:.3;transform:translateY(8px)}}
  @keyframes glowRed  {0%,100%{box-shadow:0 0 0 0 rgba(192,57,43,.3)}50%{box-shadow:0 0 18px 5px rgba(192,57,43,.15)}}
  @keyframes pulse    {0%,100%{opacity:1}50%{opacity:.45}}
  @keyframes stampIn  {0%{transform:scale(1.5) rotate(-8deg);opacity:0}60%{transform:scale(.94) rotate(1deg);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
  @keyframes slideUp  {from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

  .exp-line::before{
    content:'';position:absolute;left:9px;top:24px;bottom:-2.2rem;
    width:2px;
    background:repeating-linear-gradient(180deg,rgba(26,20,8,.28) 0,rgba(26,20,8,.28) 6px,transparent 6px,transparent 14px);
  }
`;

/* ─────────────────────── HOOKS ─────────────────────────────── */
function useInView(threshold=.12){
  const ref=useRef(null);
  const [vis,setVis]=useState(false);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setVis(true);obs.disconnect();}},{threshold});
    if(ref.current)obs.observe(ref.current);
    return()=>obs.disconnect();
  },[threshold]);
  return [ref,vis];
}

function useCounter(target,active,suffix="+"){
  const [val,setVal]=useState(0);
  useEffect(()=>{
    if(!active)return;
    let cur=0;const step=target/55;
    const iv=setInterval(()=>{
      cur=Math.min(cur+step,target);setVal(Math.floor(cur));
      if(cur>=target){setVal(target);clearInterval(iv);}
    },16);
    return()=>clearInterval(iv);
  },[active,target]);
  return val+suffix;
}

function useTilt(str=7){
  const ref=useRef(null);
  const [t,setT]=useState({x:0,y:0});
  useEffect(()=>{
    const el=ref.current;if(!el)return;
    const mv=e=>{const r=el.getBoundingClientRect();setT({x:((e.clientY-r.top-r.height/2)/r.height)*str,y:-((e.clientX-r.left-r.width/2)/r.width)*str});};
    const lv=()=>setT({x:0,y:0});
    el.addEventListener("mousemove",mv);el.addEventListener("mouseleave",lv);
    return()=>{el.removeEventListener("mousemove",mv);el.removeEventListener("mouseleave",lv);};
  },[str]);
  return [ref,t];
}

/* ─────────────────────── CURSOR ────────────────────────────── */
function Cursor(){
  const [pos,setPos]=useState({x:-200,y:-200});
  const [hov,setHov]=useState(false);
  const [down,setDown]=useState(false);
  const [tr,setTr]=useState([]);
  const trRef=useRef([]);

  useEffect(()=>{
    const mv=e=>{
      setPos({x:e.clientX,y:e.clientY});
      trRef.current=[{x:e.clientX,y:e.clientY,t:Date.now()},...trRef.current].slice(0,10);
      setTr([...trRef.current]);
    };
    const ov=e=>{if(e.target.closest("a,button,[data-h]"))setHov(true);};
    const ou=()=>setHov(false);
    const md=()=>setDown(true);
    const mu=()=>setDown(false);
    window.addEventListener("mousemove",mv);
    document.addEventListener("mouseover",ov);
    document.addEventListener("mouseout",ou);
    document.addEventListener("mousedown",md);
    document.addEventListener("mouseup",mu);
    return()=>{
      window.removeEventListener("mousemove",mv);
      document.removeEventListener("mouseover",ov);
      document.removeEventListener("mouseout",ou);
      document.removeEventListener("mousedown",md);
      document.removeEventListener("mouseup",mu);
    };
  },[]);

  return(
    <>
      {tr.map((p,i)=>(
        <div key={p.t} style={{position:"fixed",left:p.x,top:p.y,width:Math.max(1,4-i*.35),height:Math.max(1,4-i*.35),borderRadius:"50%",background:"rgba(192,57,43,.28)",pointerEvents:"none",zIndex:9997,transform:"translate(-50%,-50%)",opacity:Math.max(0,1-i*.11)}}/>
      ))}
      {/* pencil */}
      <div style={{position:"fixed",left:pos.x,top:pos.y,pointerEvents:"none",zIndex:10000,transform:`translate(-50%,-50%) rotate(35deg) scale(${down?.8:hov?1.45:1})`,transition:"transform .18s",transformOrigin:"bottom center"}}>
        <div style={{width:4,height:hov?36:28,background:"#1a1408",borderRadius:"2px 2px 4px 4px",position:"relative",transition:"height .2s"}}>
          <div style={{position:"absolute",top:0,left:0,right:0,height:8,background:"#c05c1a",borderRadius:"2px 2px 0 0"}}/>
          <div style={{position:"absolute",bottom:-8,left:"50%",transform:"translateX(-50%)",borderLeft:"2.5px solid transparent",borderRight:"2.5px solid transparent",borderTop:"9px solid #f5f0e8"}}/>
          <div style={{position:"absolute",bottom:-14,left:"50%",transform:"translateX(-50%)",borderLeft:"2px solid transparent",borderRight:"2px solid transparent",borderTop:"6px solid #c0392b"}}/>
        </div>
      </div>
      <div style={{position:"fixed",left:pos.x+13,top:pos.y+27,width:down?5:3,height:down?5:3,background:"#c0392b",borderRadius:"50%",pointerEvents:"none",zIndex:10001,transform:"translate(-50%,-50%)",transition:"width .1s,height .1s",animation:hov?"glowRed 1.2s ease-in-out infinite":"none"}}/>
    </>
  );
}

/* ─────────────────────── PROGRESS BAR ─────────────────────── */
function ProgressBar(){
  const [p,setP]=useState(0);
  useEffect(()=>{
    const fn=()=>setP(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100);
    window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn);
  },[]);
  return(
    <div style={{position:"fixed",top:0,left:0,right:0,height:3,zIndex:9999,background:"rgba(26,20,8,.08)"}}>
      <div style={{height:"100%",width:`${p}%`,background:"linear-gradient(90deg,#c0392b,#1a4a7a,#1a5c2e)",transition:"width .08s linear",boxShadow:"0 0 8px rgba(192,57,43,.5)"}}/>
    </div>
  );
}

/* ─────────────────────── NAV ──────────────────────────────── */
function Nav({active}){
  const [sc,setSc]=useState(false);
  useEffect(()=>{const fn=()=>setSc(window.scrollY>50);window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn);},[]);
  const links=["skills","experience","projects","achievements","contact"];
  return(
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:500,background:sc?"rgba(237,232,216,.97)":"#ede8d8",borderBottom:"2px solid #1a1408",padding:"0.85rem 3rem",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:sc?"0 4px 22px rgba(26,20,8,.13)":"0 3px 0 rgba(26,20,8,.08)",backdropFilter:"blur(10px)",transition:"box-shadow .3s,background .3s"}}>
      <a href="#hero" data-h style={{fontFamily:"Caveat,cursive",fontWeight:700,fontSize:"1.5rem",color:"#1a1408",textDecoration:"underline",textDecorationColor:"#c0392b",textDecorationThickness:2,textUnderlineOffset:4}}>Shivam.dev</a>
      <ul style={{display:"flex",gap:"2rem",listStyle:"none"}}>
        {links.map(l=>(
          <li key={l}>
            <a href={`#${l}`} data-h style={{fontFamily:"Caveat,cursive",fontSize:"1rem",fontWeight:600,color:active===l?"#1a4a7a":"rgba(26,20,8,.5)",textDecoration:"none",letterSpacing:".04em",transition:"color .25s",borderBottom:active===l?"2.5px solid #1a4a7a":"2.5px solid transparent",paddingBottom:2,display:"inline-block"}}>
              {l[0].toUpperCase()+l.slice(1)}
            </a>
          </li>
        ))}
      </ul>
      <div style={{display:"flex",gap:".75rem",alignItems:"center"}}>
        <a href={RESUME} target="_blank" rel="noreferrer" data-h
          style={{fontFamily:"Caveat,cursive",fontWeight:700,fontSize:".9rem",background:"#1a1408",color:"#f5f0e8",padding:".38rem .95rem",textDecoration:"none",border:"2px solid #1a1408",transition:"background .2s,transform .2s,box-shadow .2s",display:"inline-flex",alignItems:"center",gap:".35rem"}}
          onMouseEnter={e=>{e.currentTarget.style.background="#c0392b";e.currentTarget.style.borderColor="#c0392b";e.currentTarget.style.transform="translate(-2px,-2px)";e.currentTarget.style.boxShadow="3px 3px 0 #1a1408";}}
          onMouseLeave={e=>{e.currentTarget.style.background="#1a1408";e.currentTarget.style.borderColor="#1a1408";e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
          ⬇ Resume
        </a>
        <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:".66rem",background:"#fef08a",border:"1px solid #ca8a04",padding:".2rem .6rem",transform:"rotate(2deg)",boxShadow:"2px 2px 0 rgba(0,0,0,.12)",display:"inline-block"}}>Open to Work ✓</span>
      </div>
    </nav>
  );
}

/* ─────────────────────── SECTION HEADER ───────────────────── */
function SecHeader({num,title,center=false}){
  const [ref,vis]=useInView(.1);
  return(
    <div ref={ref} style={{display:"flex",alignItems:"center",gap:"1rem",marginBottom:"3rem",justifyContent:center?"center":"flex-start",opacity:vis?1:0,transform:vis?"none":"translateX(-26px)",transition:"opacity .65s,transform .65s"}}>
      <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:".7rem",color:"#c0392b",letterSpacing:".15em",background:"#ede8d8",border:"1px solid #c0392b",padding:".2rem .5rem",transform:"rotate(-1deg)",display:"inline-block"}}>{num}</span>
      <h2 style={{fontFamily:"Caveat,cursive",fontSize:"2.4rem",fontWeight:700,position:"relative",lineHeight:1}}>
        {title}
        <span style={{position:"absolute",bottom:-4,left:0,right:0,height:3,background:"linear-gradient(90deg,#c0392b,#1a4a7a)",display:"block",borderRadius:2,transform:"rotate(-.5deg)"}}/>
      </h2>
      {!center&&<div style={{flex:1,borderBottom:"2px dashed rgba(26,20,8,.1)",marginLeft:"1rem"}}/>}
    </div>
  );
}

/* ─────────────────────── TYPEWRITER ───────────────────────── */
function Typewriter({words}){
  const [wi,setWi]=useState(0);
  const [ci,setCi]=useState(0);
  const [del,setDel]=useState(false);
  const [blink,setBlink]=useState(true);
  useEffect(()=>{
    const w=words[wi];
    const spd=del?55:115;
    const delay=(!del&&ci===w.length)?1300:(del&&ci===0)?350:spd;
    const t=setTimeout(()=>{
      if(!del){if(ci<w.length)setCi(c=>c+1);else setDel(true);}
      else{if(ci>0)setCi(c=>c-1);else{setDel(false);setWi(i=>(i+1)%words.length);}}
    },delay);
    return()=>clearTimeout(t);
  },[ci,del,wi,words]);
  useEffect(()=>{const iv=setInterval(()=>setBlink(b=>!b),520);return()=>clearInterval(iv);},[]);
  return(
    <span style={{color:"#1a4a7a"}}>
      {words[wi].slice(0,ci)}
      <span style={{opacity:blink?1:0,transition:"opacity .1s"}}>|</span>
    </span>
  );
}

/* ─────────────────────── HERO ─────────────────────────────── */
function Hero(){
  const [ref,vis]=useInView(.2);
  const c1=useCounter(3,vis);
  const c2=useCounter(300,vis);
  const c3=useCounter(95,vis,"%");
  const [mp,setMp]=useState({x:0,y:0});
  useEffect(()=>{const fn=e=>setMp({x:e.clientX/window.innerWidth-.5,y:e.clientY/window.innerHeight-.5});window.addEventListener("mousemove",fn);return()=>window.removeEventListener("mousemove",fn);},[]);
  return(
    <section id="hero" ref={ref} style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"7rem 3rem 4rem",position:"relative",overflow:"hidden"}}>
      {/* Parallax orbit rings */}
      <div style={{position:"absolute",right:-100,top:"50%",width:620,height:620,border:"3px solid rgba(26,20,8,.05)",borderRadius:"50%",animation:"spinCW 38s linear infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",right:20,top:"50%",width:490,height:490,border:"1.5px dashed rgba(26,20,8,.07)",borderRadius:"50%",animation:"spinCCW 24s linear infinite",pointerEvents:"none"}}/>
      <div style={{position:"absolute",right:75,top:"50%",width:350,height:350,border:"1px solid rgba(192,57,43,.07)",borderRadius:"50%",animation:"spinCW 16s linear infinite",pointerEvents:"none"}}/>

      {/* Floating blobs */}
      {[...Array(7)].map((_,i)=>(
        <div key={i} style={{position:"absolute",width:8+i*4,height:8+i*4,borderRadius:"50%",background:i%3===0?"rgba(192,57,43,.07)":i%3===1?"rgba(26,74,122,.06)":"rgba(26,92,46,.06)",top:`${12+i*11}%`,left:`${3+i*7}%`,animation:`wiggle ${2.2+i*.5}s ease-in-out infinite alternate`,pointerEvents:"none"}}/>
      ))}

      <div style={{position:"relative",zIndex:2,maxWidth:700}}>
        <div style={{display:"inline-block",fontFamily:"'Special Elite',serif",fontSize:".78rem",letterSpacing:".14em",background:"linear-gradient(180deg,transparent 40%,rgba(254,240,138,.85) 40%)",color:"#1a5c2e",padding:".1rem .3rem",marginBottom:"1.5rem",animation:"fadeUp .7s .1s both"}}>
          ✦ AVAILABLE FOR FULL-TIME ROLES — 2026
        </div>
        <h1 style={{fontFamily:"Caveat,cursive",fontWeight:700,fontSize:"clamp(2.8rem,7.5vw,5.8rem)",lineHeight:1,letterSpacing:"-.02em",marginBottom:".6rem",animation:"fadeUp .7s .25s both"}}>
          Shivam Kumar<br/>
          <span style={{position:"relative",display:"inline-block"}}>
            Sharma
            <span style={{position:"absolute",bottom:6,left:-4,right:-4,height:4,background:"linear-gradient(90deg,#c0392b,#1a4a7a)",display:"block",borderRadius:2,transform:"rotate(-1deg)"}}/>
          </span>
        </h1>
        <div style={{fontFamily:"'Special Elite',serif",fontSize:"1.15rem",color:"#8b7355",marginBottom:"1.4rem",animation:"fadeUp .7s .4s both",display:"flex",alignItems:"center",gap:".7rem",minHeight:"1.8rem"}}>
          <span style={{color:"#c0392b",fontSize:"1.3rem"}}>→</span>
          <Typewriter words={["Full Stack Developer","MERN Specialist","Backend Engineer","React Developer","API Architect"]}/>
        </div>
        <p style={{fontSize:"1rem",lineHeight:1.85,color:"#2d2416",maxWidth:580,marginBottom:"2rem",borderLeft:"3px solid #c0392b",paddingLeft:"1rem",animation:"fadeUp .7s .5s both",fontWeight:300}}>
          Building <mark>production-grade web systems</mark> with clean architecture, real-time features, and measurable performance outcomes. 3 internships across the MERN stack — graduating 2026, based in Greater Noida, India.
        </p>
        <div style={{display:"flex",gap:"1rem",flexWrap:"wrap",animation:"fadeUp .7s .6s both"}}>
          {[
            {label:"View Projects ↗",href:"#projects",bg:"#1a1408",col:"#f5f0e8",sh:"#c0392b"},
            {label:"⬇ Download Resume",href:RESUME,bg:"transparent",col:"#1a4a7a",sh:"#1a4a7a",border:"#1a4a7a"},
            {label:"Get In Touch ✉",href:"#contact",bg:"transparent",col:"#1a5c2e",sh:"#1a5c2e",border:"#1a5c2e"},
          ].map(b=>(
            <a key={b.label} href={b.href} target={b.href.startsWith("http")?"_blank":undefined} rel="noreferrer" data-h
              style={{display:"inline-flex",alignItems:"center",gap:".5rem",padding:".75rem 1.55rem",fontFamily:"Caveat,cursive",fontWeight:700,fontSize:"1.05rem",textDecoration:"none",color:b.col,background:b.bg,border:`2px solid ${b.border||b.bg}`,transition:"transform .2s,box-shadow .2s,background .2s,color .2s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translate(-3px,-3px)";e.currentTarget.style.boxShadow=`5px 5px 0 ${b.sh}`;if(b.bg==="#1a1408"){e.currentTarget.style.background="#c0392b";e.currentTarget.style.borderColor="#c0392b";}}}
              onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";e.currentTarget.style.background=b.bg;e.currentTarget.style.borderColor=b.border||b.bg;}}>
              {b.label}
            </a>
          ))}
        </div>
        {/* Scroll cue */}
        <div style={{marginTop:"3.5rem",display:"flex",flexDirection:"column",alignItems:"flex-start",gap:6,animation:"fadeUp .7s 1.1s both"}}>
          <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:".58rem",color:"rgba(26,20,8,.35)",letterSpacing:".12em"}}>SCROLL</span>
          <div style={{width:1,height:30,background:"linear-gradient(180deg,rgba(26,20,8,.3),transparent)",animation:"scrollDot 1.6s ease-in-out infinite"}}/>
        </div>
      </div>

      {/* Floating stats card */}
      <div style={{position:"absolute",right:"3rem",top:"50%",width:235,background:"#fffde8",border:"1.5px solid #d4a82e",padding:"1.6rem",boxShadow:"4px 4px 0 rgba(0,0,0,.10),9px 9px 0 rgba(0,0,0,.05)",animation:"floatCard 4.5s ease-in-out infinite, fadeUp .8s .9s both",fontFamily:"Caveat,cursive",transform:"translateY(-50%) rotate(2deg)"}}>
        <div style={{position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",width:20,height:20,background:"#c0392b",borderRadius:"50%",boxShadow:"0 2px 8px rgba(0,0,0,.22)",animation:"glowRed 2s ease-in-out infinite"}}/>
        {[{num:c1,label:"Internships Completed",icon:"💼"},{num:c2,label:"DSA Problems Solved",icon:"🧩"},{num:c3,label:"Uptime Maintained",icon:"📈"}].map(({num,label,icon})=>(
          <div key={label} style={{marginBottom:"1rem",paddingBottom:".8rem",borderBottom:"1px solid rgba(26,20,8,.1)"}}>
            <div style={{fontSize:"1.85rem",fontWeight:700,color:"#1a4a7a",lineHeight:1,display:"flex",alignItems:"center",gap:".4rem"}}>
              <span style={{fontSize:"1.1rem"}}>{icon}</span>{num}
            </div>
            <div style={{fontSize:".72rem",color:"#8b7355",marginTop:2}}>{label}</div>
          </div>
        ))}
        <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:".58rem",color:"rgba(26,20,8,.28)",textAlign:"center"}}>// Greater Noida, UP</div>
      </div>
    </section>
  );
}

/* ─────────────────────── SKILLS ────────────────────────────── */
const PAL={yellow:{bg:"#fef9c3",top:"#fde047"},blue:{bg:"#dbeafe",top:"#60a5fa"},green:{bg:"#dcfce7",top:"#4ade80"},pink:{bg:"#fce7f3",top:"#f9a8d4"},orange:{bg:"#ffedd5",top:"#fb923c"},purple:{bg:"#f3e8ff",top:"#c084fc"}};

function Sticky({skill,idx,show}){
  const [fixed,setFixed]=useState(null);
  const [drag,setDrag]=useState(null);
  const [rot,setRot]=useState(idx%2===0?-2:1.5);
  const [flip,setFlip]=useState(false);
  const c=PAL[skill.color];

  const onDown=useCallback(e=>{
    const r=e.currentTarget.getBoundingClientRect();
    setDrag({ox:e.clientX-r.left,oy:e.clientY-r.top,sx:e.clientX});
    setFixed({x:r.left,y:r.top});
  },[]);

  useEffect(()=>{
    if(!drag)return;
    const mv=e=>setFixed({x:e.clientX-drag.ox,y:e.clientY-drag.oy});
    const up=e=>{setDrag(null);setRot((e.clientX-drag.sx)*.045+(idx%2===0?-2:1.5));};
    window.addEventListener("mousemove",mv);window.addEventListener("mouseup",up);
    return()=>{window.removeEventListener("mousemove",mv);window.removeEventListener("mouseup",up);};
  },[drag,idx]);

  return(
    <div data-h
      style={{width:168,minHeight:152,padding:"1rem",fontFamily:"Caveat,cursive",background:flip?c.top:c.bg,borderTop:`30px solid ${c.top}`,boxShadow:"3px 3px 0 rgba(0,0,0,.11),7px 7px 0 rgba(0,0,0,.05)",position:fixed?"fixed":"relative",left:fixed?fixed.x:undefined,top:fixed?fixed.y:undefined,transform:`rotate(${rot}deg) scale(${show?1:.76})`,opacity:show?1:0,transition:drag?"none":`transform .35s,box-shadow .25s,opacity .4s ${idx*70}ms,background .3s`,zIndex:drag?300:10,userSelect:"none",animation:show?`popIn .5s cubic-bezier(.34,1.56,.64,1) ${idx*70}ms both`:"none"}}
      onMouseDown={onDown}
      onDoubleClick={()=>setFlip(f=>!f)}
      onMouseEnter={e=>{if(!drag){e.currentTarget.style.transform=`rotate(0deg) scale(1.09) translateY(-7px)`;e.currentTarget.style.boxShadow="8px 12px 0 rgba(0,0,0,.14)";e.currentTarget.style.zIndex=80;}}}
      onMouseLeave={e=>{if(!drag){e.currentTarget.style.transform=`rotate(${rot}deg) scale(1)`;e.currentTarget.style.boxShadow="3px 3px 0 rgba(0,0,0,.11),7px 7px 0 rgba(0,0,0,.05)";e.currentTarget.style.zIndex=10;}}}
      title="Drag me! Double-click to flip"
    >
      <div style={{position:"absolute",top:-22,left:"50%",transform:"translateX(-50%)",width:11,height:11,background:"rgba(0,0,0,.35)",borderRadius:"50%",boxShadow:"0 1px 4px rgba(0,0,0,.35)"}}/>
      <div style={{fontWeight:700,fontSize:".9rem",marginBottom:".6rem",color:"#1a1408"}}>{flip?"✓ Proficient":skill.title}</div>
      <ul style={{listStyle:"none"}}>
        {skill.items.map(it=>(
          <li key={it} style={{fontSize:".8rem",color:"#2d2416",lineHeight:1.65,paddingLeft:".9rem",position:"relative"}}>
            <span style={{position:"absolute",left:0,color:"#1a5c2e",fontSize:".7rem"}}>✓</span>{it}
          </li>
        ))}
      </ul>
      <div style={{position:"absolute",bottom:4,right:6,fontSize:".52rem",color:"rgba(26,20,8,.22)",fontFamily:"'Share Tech Mono',monospace"}}>drag·flip</div>
    </div>
  );
}

function Skills(){
  const [ref,show]=useInView(.1);
  return(
    <section id="skills" ref={ref} style={{padding:"5rem 3rem",background:"#ede8d8",position:"relative"}}>
      <div style={{position:"absolute",top:"2rem",right:"2rem",fontFamily:"Caveat,cursive",fontSize:"1rem",color:"rgba(26,20,8,.18)",transform:"rotate(-8deg)",fontStyle:"italic"}}>/* drag & double-click to flip! */</div>
      <SecHeader num="//01" title="Skills & Stack"/>
      <div style={{display:"flex",flexWrap:"wrap",gap:"1.3rem"}}>
        {SKILLS.map((s,i)=><Sticky key={s.title} skill={s} idx={i} show={show}/>)}
      </div>
    </section>
  );
}

/* ─────────────────────── EXPERIENCE ───────────────────────── */
function ExpCard({exp,idx,show}){
  const [open,setOpen]=useState(false);
  const [tRef,tilt]=useTilt(5);
  return(
    <div className="exp-line" style={{display:"flex",gap:"1.5rem",alignItems:"flex-start",opacity:show?1:0,transform:show?"none":"translateY(34px)",transition:`opacity .55s ${idx*140}ms,transform .55s ${idx*140}ms`,position:"relative"}}>
      <div data-h onClick={()=>setOpen(o=>!o)}
        style={{flexShrink:0,width:20,height:20,borderRadius:"50%",border:`3px solid ${exp.accent}`,background:open?exp.accent:"#f5f0e8",marginTop:"1.5rem",zIndex:1,boxShadow:`0 0 0 4px #f5f0e8`,transition:"background .3s,transform .25s",transform:open?"scale(1.25)":"scale(1)"}}/>
      <div ref={tRef} data-h style={{flex:1,background:"#f5f0e8",border:"2px solid #1a1408",padding:"1.4rem 1.5rem",position:"relative",transform:`perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,transition:"transform .25s,box-shadow .25s",boxShadow:`${-tilt.y*1.5}px ${tilt.x*1.5+2}px 0 rgba(26,20,8,.1)`}}>
        <div style={{position:"absolute",left:-11,top:"1.5rem",borderTop:"8px solid transparent",borderBottom:"8px solid transparent",borderRight:`11px solid #1a1408`}}/>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",flexWrap:"wrap",gap:".5rem",marginBottom:".4rem"}}>
          <div>
            <span style={{display:"inline-block",fontFamily:"'Share Tech Mono',monospace",fontSize:".62rem",letterSpacing:".1em",textTransform:"uppercase",padding:".18rem .55rem",border:"1px solid",marginBottom:".5rem",transform:"rotate(-.5deg)",color:exp.tagClass==="edu"?"#1a5c2e":"#1a4a7a",borderColor:exp.tagClass==="edu"?"#1a5c2e":"#1a4a7a",background:exp.tagClass==="edu"?"rgba(26,92,46,.06)":"rgba(26,74,122,.06)"}}>{exp.tag}</span>
            <div style={{fontFamily:"Caveat,cursive",fontSize:"1.4rem",fontWeight:700}}>{exp.role}</div>
            <div style={{fontFamily:"Caveat,cursive",fontSize:"1.05rem",color:exp.accent,fontWeight:600}}>{exp.company}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:".66rem",color:"#8b7355",marginBottom:4}}>{exp.date}</div>
            <button data-h onClick={()=>setOpen(o=>!o)}
              style={{fontFamily:"Caveat,cursive",fontSize:".8rem",background:"transparent",border:`1.5px solid ${exp.accent}`,color:exp.accent,padding:".15rem .5rem",transition:"background .2s,color .2s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=exp.accent;e.currentTarget.style.color="#f5f0e8";}}
              onMouseLeave={e=>{e.currentTarget.style.background="transparent";e.currentTarget.style.color=exp.accent;}}>
              {open?"▲ Less":"▼ Details"}
            </button>
          </div>
        </div>
        <div style={{maxHeight:open?"520px":0,overflow:"hidden",transition:"max-height .52s cubic-bezier(.4,0,.2,1)",marginTop:open?".8rem":0}}>
          <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:".45rem",paddingTop:".5rem",borderTop:"1px dashed rgba(26,20,8,.15)"}}>
            {exp.points.map((p,i)=>(
              <li key={i} style={{fontSize:".9rem",color:"#2d2416",lineHeight:1.65,paddingLeft:"1.2rem",position:"relative",fontWeight:300}}>
                <span style={{position:"absolute",left:0,color:exp.accent,fontWeight:700}}>→</span>
                <span dangerouslySetInnerHTML={{__html:p}}/>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Experience(){
  const [ref,show]=useInView(.05);
  return(
    <section id="experience" ref={ref} style={{padding:"5rem 3rem",position:"relative"}}>
      <div style={{position:"absolute",top:"3rem",right:"2rem",fontFamily:"Caveat,cursive",fontSize:"4.5rem",fontWeight:700,color:"rgba(26,20,8,.05)",transform:"rotate(-8deg)",pointerEvents:"none",userSelect:"none"}}>[ Work History ]</div>
      <SecHeader num="//02" title="Experience"/>
      <div style={{display:"flex",flexDirection:"column",gap:"2rem",paddingLeft:".5rem"}}>
        {EXPERIENCES.map((e,i)=><ExpCard key={e.company} exp={e} idx={i} show={show}/>)}
      </div>
      <div style={{marginTop:"1.5rem",fontFamily:"'Share Tech Mono',monospace",fontSize:".62rem",color:"rgba(26,20,8,.28)",paddingLeft:"2rem"}}>// click dot or "Details" to expand</div>
    </section>
  );
}

/* ─────────────────────── PROJECTS ─────────────────────────── */
function ProjCard({proj,idx,show}){
  const [tRef,tilt]=useTilt(6);
  const [hov,setHov]=useState(false);
  return(
    <div ref={tRef} data-h
      style={{background:"#f5f0e8",border:"2px solid #1a1408",padding:"1.6rem",position:"relative",opacity:show?1:0,transform:show?`perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`:"perspective(900px) translateY(32px)",transition:`opacity .5s ${idx*120}ms,transform .28s`,boxShadow:hov?`${-tilt.y*2}px ${tilt.x*2+5}px 0 #1a1408`:"3px 3px 0 rgba(26,20,8,.07)"}}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      {/* Corner dog-ear */}
      <div style={{position:"absolute",bottom:0,right:0,width:0,height:0,borderLeft:`${hov?34:22}px solid transparent`,borderBottom:`${hov?34:22}px solid #ede8d8`,transition:"border .3s"}}/>
      <div style={{position:"absolute",top:"1rem",right:"1rem",fontFamily:"'Share Tech Mono',monospace",fontSize:".58rem",letterSpacing:".1em",padding:".18rem .55rem",border:"1px solid",color:proj.statusClass==="done"?"#1a5c2e":"#c05c1a",borderColor:proj.statusClass==="done"?"#1a5c2e":"#c05c1a",background:proj.statusClass==="done"?"rgba(26,92,46,.07)":"rgba(192,92,26,.07)",transform:"rotate(1deg)",animation:proj.statusClass==="wip"?"pulse 2s ease-in-out infinite":"none"}}>
        {proj.statusClass==="done"?"✓ ":"⟳ "}{proj.status}
      </div>
      <div style={{fontFamily:"Caveat,cursive",fontSize:"1.55rem",fontWeight:700,marginBottom:".6rem",color:"#1a1408"}}>{proj.name}</div>
      <p style={{fontSize:".88rem",color:"#2d2416",lineHeight:1.75,marginBottom:"1rem",fontWeight:300}}>{proj.desc}</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:".4rem",marginBottom:"1.2rem"}}>
        {proj.tech.map(t=>(
          <span key={t} data-h style={{fontFamily:"'Share Tech Mono',monospace",fontSize:".62rem",padding:".2rem .5rem",background:"#ede8d8",border:"1px solid rgba(26,20,8,.18)",color:"#1a4a7a",transition:"background .2s,color .2s,transform .2s"}}
            onMouseEnter={e=>{e.currentTarget.style.background="#1a4a7a";e.currentTarget.style.color="#f5f0e8";e.currentTarget.style.transform="translateY(-2px)";}}
            onMouseLeave={e=>{e.currentTarget.style.background="#ede8d8";e.currentTarget.style.color="#1a4a7a";e.currentTarget.style.transform="";}}>
            {t}
          </span>
        ))}
      </div>
      <a href={proj.link} target="_blank" rel="noreferrer" data-h
        style={{fontFamily:"Caveat,cursive",fontSize:".95rem",color:"#c0392b",textDecoration:"none",fontWeight:700,borderBottom:"1.5px solid #c0392b",paddingBottom:2,transition:"color .2s,border-color .2s"}}
        onMouseEnter={e=>{e.currentTarget.style.color="#1a4a7a";e.currentTarget.style.borderColor="#1a4a7a";}}
        onMouseLeave={e=>{e.currentTarget.style.color="#c0392b";e.currentTarget.style.borderColor="#c0392b";}}>
        {proj.linkLabel}
      </a>
    </div>
  );
}

function Projects(){
  const [ref,show]=useInView(.05);
  return(
    <section id="projects" ref={ref} style={{padding:"5rem 3rem",background:"#ede8d8"}}>
      <SecHeader num="//03" title="Key Projects"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"1.6rem"}}>
        {PROJECTS.map((p,i)=><ProjCard key={p.name} proj={p} idx={i} show={show}/>)}
      </div>
    </section>
  );
}

/* ─────────────────────── ACHIEVEMENTS ─────────────────────── */
function AchCard({ach,idx,show}){
  const [hov,setHov]=useState(false);
  return(
    <div data-h
      style={{background:"#f5f0e8",border:"2px solid #1a1408",padding:"1.6rem",position:"relative",opacity:show?1:0,transform:show?(hov?"translateY(-7px) scale(1.03)":"scale(1)"):"scale(.84)",transition:`opacity .4s ${idx*90}ms,transform .3s`,boxShadow:hov?"6px 6px 0 #1a4a7a":"3px 3px 0 rgba(26,20,8,.07)"}}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div style={{position:"absolute",top:-1,right:20,fontFamily:"'Share Tech Mono',monospace",fontSize:".53rem",letterSpacing:".15em",background:hov?"#c0392b":"#1a4a7a",color:"#f5f0e8",padding:".14rem .62rem",transition:"background .3s"}}>{ach.ribbon}</div>
      <div style={{fontSize:"2.2rem",marginBottom:".6rem",transform:hov?"scale(1.22) rotate(12deg)":"scale(1)",transition:"transform .35s",display:"inline-block"}}>{ach.icon}</div>
      <div style={{fontFamily:"Caveat,cursive",fontSize:"1.15rem",fontWeight:700,marginBottom:".4rem"}}>{ach.title}</div>
      <div style={{fontSize:".85rem",color:"#2d2416",lineHeight:1.65,fontWeight:300}}>{ach.desc}</div>
    </div>
  );
}

function Achievements(){
  const [ref,show]=useInView(.1);
  return(
    <section id="achievements" ref={ref} style={{padding:"5rem 3rem"}}>
      <SecHeader num="//04" title="Achievements"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"1.5rem"}}>
        {ACHIEVEMENTS.map((a,i)=><AchCard key={a.title} ach={a} idx={i} show={show}/>)}
      </div>
    </section>
  );
}

/* ─────────────────────── CONTACT ───────────────────────────── */
function Contact(){
  const [ref,show]=useInView(.1);
  const chips=[
    {label:"✉ Email",          href:"mailto:shivambhardwaj750000@gmail.com"},
    {label:"☏ +91 75056 11192",href:"tel:+917505611192"},
    {label:"⌥ GitHub",         href:"https://github.com/Aiden781Xx"},
    {label:"in LinkedIn",       href:"https://www.linkedin.com/in/shivam-sharma-193226311"},
    {label:"{ } LeetCode",      href:"https://leetcode.com/u/Shivamsharma750"},
  ];
  return(
    <section id="contact" ref={ref} style={{padding:"5rem 3rem",background:"#ede8d8"}}>
      <SecHeader num="//05" title="Get In Touch" center/>
      <div style={{maxWidth:630,margin:"0 auto",background:"#f5f0e8",border:"2px solid #1a1408",padding:"2.8rem",textAlign:"center",opacity:show?1:0,transform:show?"none":"translateY(26px)",transition:"opacity .65s,transform .65s",boxShadow:"8px 8px 0 rgba(26,20,8,.1)",position:"relative"}}>
        {[["top","left"],["top","right"],["bottom","left"],["bottom","right"]].map(([v,h])=>(
          <div key={v+h} style={{position:"absolute",[v]:-2,[h]:-2,width:18,height:18,borderTop:v==="top"?"3px solid #c0392b":"none",borderBottom:v==="bottom"?"3px solid #c0392b":"none",borderLeft:h==="left"?"3px solid #c0392b":"none",borderRight:h==="right"?"3px solid #c0392b":"none"}}/>
        ))}
        <div style={{fontFamily:"Caveat,cursive",fontSize:"2.6rem",fontWeight:700,marginBottom:"1rem"}}>
          Let's work <span style={{color:"#c0392b",textDecoration:"underline",textDecorationThickness:3}}>together</span>
        </div>
        <p style={{fontWeight:300,color:"#2d2416",lineHeight:1.85,marginBottom:"2rem",fontSize:"1rem"}}>
          Actively seeking full-time SDE roles (remote · hybrid · on-site).<br/>Graduating 2026 — available immediately.
        </p>
        <div style={{display:"flex",flexWrap:"wrap",gap:".75rem",justifyContent:"center",marginBottom:"1.6rem"}}>
          {chips.map(c=>(
            <a key={c.label} href={c.href} target={c.href.startsWith("http")?"_blank":undefined} rel="noreferrer" data-h
              style={{fontFamily:"Caveat,cursive",fontSize:".95rem",padding:".5rem 1.1rem",border:"1.5px solid #1a1408",textDecoration:"none",color:"#1a1408",transition:"background .2s,color .2s,transform .2s,box-shadow .2s"}}
              onMouseEnter={e=>{e.currentTarget.style.background="#1a1408";e.currentTarget.style.color="#f5f0e8";e.currentTarget.style.transform="translate(-2px,-2px)";e.currentTarget.style.boxShadow="3px 3px 0 #c0392b";}}
              onMouseLeave={e=>{e.currentTarget.style.background="";e.currentTarget.style.color="#1a1408";e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
              {c.label}
            </a>
          ))}
        </div>
        <a href={RESUME} target="_blank" rel="noreferrer" data-h
          style={{display:"inline-flex",alignItems:"center",gap:".5rem",fontFamily:"Caveat,cursive",fontWeight:700,fontSize:"1rem",background:"#1a1408",color:"#f5f0e8",padding:".7rem 1.8rem",textDecoration:"none",border:"2px solid #1a1408",transition:"background .2s,transform .2s,box-shadow .2s"}}
          onMouseEnter={e=>{e.currentTarget.style.background="#c0392b";e.currentTarget.style.borderColor="#c0392b";e.currentTarget.style.transform="translate(-2px,-2px)";e.currentTarget.style.boxShadow="4px 4px 0 #1a1408";}}
          onMouseLeave={e=>{e.currentTarget.style.background="#1a1408";e.currentTarget.style.borderColor="#1a1408";e.currentTarget.style.transform="";e.currentTarget.style.boxShadow="";}}>
          ⬇ Download Resume
        </a>
      </div>
    </section>
  );
}

/* ─────────────────────── FOOTER ────────────────────────────── */
function Footer(){
  return(
    <footer style={{borderTop:"2px solid #1a1408",padding:"1.5rem 3rem",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:".5rem",background:"#ede8d8",fontFamily:"'Share Tech Mono',monospace",fontSize:".72rem",color:"rgba(26,20,8,.45)"}}>
      <span>© 2026 Shivam Kumar Sharma</span>
      <span style={{fontFamily:"Caveat,cursive",fontSize:"1rem",color:"rgba(26,20,8,.55)"}}>Made with ☕ + lots of commits</span>
      <span>Greater Noida, UP · India</span>
    </footer>
  );
}

/* ─────────────────────── APP ───────────────────────────────── */
export default function App(){
  const [active,setActive]=useState("hero");
  useEffect(()=>{
    const ids=["hero","skills","experience","projects","achievements","contact"];
    const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id);});},{threshold:.35});
    ids.forEach(id=>{const el=document.getElementById(id);if(el)obs.observe(el);});
    return()=>obs.disconnect();
  },[]);
  return(
    <>
      <style>{G}</style>
      <ProgressBar/>
      <Cursor/>
      <Nav active={active}/>
      <main>
        <Hero/>
        <Skills/>
        <Experience/>
        <Projects/>
        <Achievements/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}
