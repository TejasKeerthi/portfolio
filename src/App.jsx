import { useEffect, useMemo, useRef, useState } from 'react'
import { projects, skills, certifications, initialRepos, github, contactEmail, linkedin } from './content'

const nav = [{id:'projects',label:'Work'}, {id:'about',label:'About'}, {id:'skills',label:'Skills'}, {id:'contact',label:'Contact'}]
const categories = ['All projects', 'AI / ML', 'Full-stack', 'Web']
const source = p => github + '/' + p.repo
const featured = projects.slice(0,3)
const currentYear = new Date().getFullYear()

function External({href, children, className = '', ...props}) {
  return <a href={href} target="_blank" rel="noreferrer noopener" className={className} {...props}>{children}<span aria-hidden="true" className="external-arrow">↗</span></a>
}
function Logo() { return <span className="logo-mark" aria-hidden="true">TK<span>.</span></span> }
function Arrow({direction = 'right'}) { return <span aria-hidden="true">{direction === 'down' ? '↓' : '→'}</span> }
function Tag({children}) { return <span className="tag">{children}</span> }
function trackPointer(event) {
  if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = event.currentTarget
  const {left,top,width,height} = el.getBoundingClientRect()
  const x = event.clientX-left, y = event.clientY-top
  const dx = Math.max(-1,Math.min(1,(x/width-.5)*2))
  const dy = Math.max(-1,Math.min(1,(y/height-.5)*2))
  el.style.setProperty('--pointer-x',x+'px')
  el.style.setProperty('--pointer-y',y+'px')
  el.style.setProperty('--tilt-x',(-dy*4.2)+'deg')
  el.style.setProperty('--tilt-y',(dx*5.2)+'deg')
  el.style.setProperty('--card-rx',(-dy*1.5)+'deg')
  el.style.setProperty('--card-ry',(dx*2)+'deg')
  el.style.setProperty('--media-x',(-dx*3)+'px')
  el.style.setProperty('--media-y',(-dy*3)+'px')
}
function resetPointer(event) {
  ['--tilt-x','--tilt-y','--card-rx','--card-ry','--media-x','--media-y'].forEach(key=>event.currentTarget.style.removeProperty(key))
}

// Decorative, procedural network: bounded work, high-DPI aware, and no animation
// when the hero is off screen, the document is hidden, or reduced motion is enabled.
function HeroField(){
  const canvasRef=useRef(null)
  useEffect(()=>{
    const canvas=canvasRef.current, hero=canvas.parentElement
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    let w=0,h=0,nodes=[],frame=0,last=0,visible=true
    const mouse={x:0,y:0,active:false}
    let seed=72
    const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
    const resize=()=>{
      const rect=canvas.getBoundingClientRect()
      w=rect.width;h=rect.height
      const dpr=Math.min(window.devicePixelRatio||1,1.5)
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
      ctx.setTransform(dpr,0,0,dpr,0,0)
      seed=72
      const count=w<600?34:64
      nodes=Array.from({length:count},()=>({
        x:(w<600?.08:.23)+random()*(w<600?.84:.73),y:.05+random()*.9,
        phase:random()*Math.PI*2, speed:.35+random()*.6, radius:.8+random()*1.6
      }))
      if(motion.matches)draw(0)
    }
    const draw=(time)=>{
      ctx.clearRect(0,0,w,h)
      if(!w||!h)return
      const t=time*.001
      if(mouse.active&&!motion.matches){
        const glow=ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,190)
        glow.addColorStop(0,'rgba(62,153,255,.15)');glow.addColorStop(1,'rgba(62,153,255,0)')
        ctx.fillStyle=glow;ctx.fillRect(0,0,w,h)
      }
      const pts=nodes.map(n=>{
        let x=n.x*w+Math.sin(t*n.speed+n.phase)*13
        let y=n.y*h+Math.cos(t*n.speed*.85+n.phase)*11
        if(mouse.active&&!motion.matches){
          const dx=mouse.x-x,dy=mouse.y-y,d=Math.hypot(dx,dy)
          if(d<170&&d>1){const pull=(1-d/170)*.15;x+=dx*pull;y+=dy*pull}
        }
        return {...n,x,y}
      })
      const distance=w<600?95:144
      for(let i=0;i<pts.length;i++){
        const a=pts[i]
        for(let j=i+1;j<pts.length;j++){
          const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y)
          if(d<distance){
            ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y)
            ctx.strokeStyle='rgba(102,174,255,'+((1-d/distance)*.24)+')'
            ctx.lineWidth=.65;ctx.stroke()
          }
        }
        const pulse=.45+.35*Math.sin(t*.9+a.phase)
        ctx.beginPath();ctx.arc(a.x,a.y,a.radius,0,Math.PI*2)
        ctx.fillStyle='rgba(151,213,255,'+pulse+')';ctx.fill()
        if(i%9===0){ctx.beginPath();ctx.arc(a.x,a.y,a.radius*3+Math.sin(t+a.phase)*.8,0,Math.PI*2);ctx.strokeStyle='rgba(106,182,255,.18)';ctx.lineWidth=.7;ctx.stroke()}
      }
    }
    const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0}
    const running=()=>visible&&document.visibilityState!=='hidden'&&!motion.matches
    const loop=(time)=>{frame=0;if(!running())return;if(time-last>=33){draw(time);last=time}frame=requestAnimationFrame(loop)}
    const sync=()=>{if(running()){if(!frame)frame=requestAnimationFrame(loop)}else{stop();draw(0)}}
    const move=e=>{if(e.pointerType==='touch')return;const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;mouse.active=true}
    const leave=()=>{mouse.active=false}
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null
    ro?.observe(hero)
    if(!ro)window.addEventListener('resize',resize)
    const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}):null
    observer?.observe(hero)
    hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',leave)
    motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync)
    resize();draw(0);sync()
    return()=>{stop();ro?.disconnect();observer?.disconnect();window.removeEventListener('resize',resize);hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);motion.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
  },[])
  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true"/>
}
function hasRelatedProject(skill) { return projects.some(p=>p.stack.some(t=>t.toLowerCase()===skill.toLowerCase())) }

function MiniVisual({project, compact = false}) {
  const {visual, color, name} = project
  return <div className={'mini-visual visual-' + visual + (compact ? ' compact' : '')} style={{'--project-color':color}} aria-hidden="true">
    <div className="visual-grid"/>
    {visual === 'map' ? <>
      <div className="map-grid"/>
      <div className="map-path path-one"/><div className="map-path path-two"/>
      <div className="map-pin pin-one"><i/>Jaipur</div><div className="map-pin pin-two"><i/>Goa</div><div className="map-pin pin-three"><i/>Kochi</div>
      <div className="map-stat"><strong>257</strong><small>attractions</small></div>
    </> : visual === 'trace' ? <>
      <div className="trace-layout"><div className="trace-head"><span>Agent A</span><span>Agent B</span></div><div className="trace-pane"><div><i/>Prompt</div><div><i/>Tools</div><div className="trace-alert"><i/>Retrieval</div><div><i/>Output</div></div><div className="trace-footer"><span>↳</span> Compare → replay</div></div>
      <span className="trace-orbit orbit-one"/><span className="trace-orbit orbit-two"/>
    </> : visual === 'chart' ? <>
      <div className="chart-layout"><div className="chart-title">{name === 'Sentinel-Net' ? 'Risk signals' : 'Regression model'}</div><div className="chart-bars">{[25,45,36,58,44,78,62,86,54,67,46,58].map((h,i)=><i key={i} style={{height:h+'%',opacity:0.44+i*0.04}}/>)}</div><div className="chart-baseline"><span>Signals</span><span>Trend analysis</span></div></div>
      <div className="chart-dot"/>
    </> : visual === 'graph' ? <>
      <div className="graph-line g-line-1"/><div className="graph-line g-line-2"/><div className="graph-line g-line-3"/><div className="graph-line g-line-4"/><div className="graph-node g-main">Notes</div><div className="graph-node g-n1">AI</div><div className="graph-node g-n2">CS</div><div className="graph-node g-n3">Data</div><div className="graph-node g-n4">Math</div>
    </> : visual === 'gallery' ? <>
      <div className="gallery-frame"><div className="gallery-top"><i/><i/><i/></div><div className="gallery-art"><i/><i/><i/></div><div className="gallery-label">{name === 'ArtVault' ? 'Art collection' : 'Image classes'}</div></div>
    </> : <>
      <div className="doc-stack"><div className="paper paper-back"/><div className="paper paper-front"><span>DOCUMENT</span><i/><i/><i/><i/><small>Analysis ready</small></div></div><div className="doc-result">NLP <span>Extract</span></div>
    </>}
  </div>
}

function Spotlight({onOpen}) {
  const [active,setActive] = useState(0)
  const [playing,setPlaying] = useState(false)
  useEffect(()=>{
    if(!playing)return
    const timer=setInterval(()=>setActive(i=>(i+1)%featured.length),4400)
    const visibility=()=>{if(document.hidden)setPlaying(false)}
    document.addEventListener('visibilitychange',visibility)
    return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',visibility)}
  },[playing])
  const select=i=>{setPlaying(false);setActive(i)}
  const step=direction=>{setPlaying(false);setActive(i=>(i+direction+featured.length)%featured.length)}
  const p = featured[active]
  return <div className="spotlight" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
    <div className="spotlight-top"><span className="spotlight-label"><i/> PROJECT SPOTLIGHT</span><span className="spotlight-count">{'0'+(active+1)} / 03</span></div>
    <div className="spotlight-tabs" aria-label="Featured project">
      {featured.map((f,i)=><button key={f.id} className={i===active?'selected':''} aria-pressed={i===active} onClick={()=>select(i)}>{f.name}</button>)}
    </div>
    <div className="spotlight-preview" key={p.id}><MiniVisual project={p}/>{playing&&<span className="spotlight-timer" aria-hidden="true"/>}</div>
    <div className="spotlight-footer" aria-live="polite">
      <div><span className="small-uppercase" style={{color:p.color}}>{p.label}</span><h2>{p.title}</h2></div>
      <button className="circle-arrow" onClick={()=>{setPlaying(false);onOpen(p)}} aria-label={'Explore '+p.name}><Arrow/></button>
    </div>
    <div className="spotlight-bottom"><span>Concept preview · {p.name}</span><div className="spotlight-controls"><button type="button" onClick={()=>step(-1)} aria-label="Previous featured project">←</button><button type="button" className="spotlight-play" aria-label={playing?'Pause project spotlight':'Play project spotlight'} onClick={()=>setPlaying(v=>!v)}>{playing?'Ⅱ':'▶'}</button><button type="button" onClick={()=>step(1)} aria-label="Next featured project">→</button></div></div>
  </div>
}

function ProjectCard({project,onOpen,index,featuredCard}) {
  return <article className="project-card" style={{'--card-index':index}} onPointerMove={trackPointer} onPointerLeave={resetPointer}>
    <button className="project-visual-btn" onClick={()=>onOpen(project)} aria-label={'View '+project.name+' details'}><MiniVisual project={project} compact/><span className="visual-open" aria-hidden="true">↗</span></button>
    <div className="project-body">
      <div className="project-meta"><span>{project.type}</span><span>{project.label}</span></div>
      <h3><button onClick={()=>onOpen(project)}>{project.name}</button></h3>
      <p>{project.summary}</p>
      {featuredCard&&<ul className="featured-features">{project.features.slice(1,3).map(feature=><li key={feature}>{feature}</li>)}</ul>}
      <div className="tags">{project.stack.map(t=><Tag key={t}>{t}</Tag>)}</div>
      <div className="project-actions">
        <button className="text-action" onClick={()=>onOpen(project)}>Case study <Arrow/></button>
        <div className="project-links"><External href={source(project)}>Code</External>{project.live&&<External href={project.live}>Demo</External>}</div>
      </div>
    </div>
  </article>
}

function ProjectDialog({project,onClose}) {
  const ref = useRef(null)
  const [step,setStep] = useState(0)
  useEffect(()=>{
    if (!project) return
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
    const bodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return ()=>{document.body.style.overflow=bodyOverflow; if(dialog.open)dialog.close()}
  },[project])
  if (!project) return null
  return <dialog className="case-dialog" ref={ref} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} aria-labelledby="case-title">
    <div className="dialog-inner">
      <header className="dialog-header"><span className="small-uppercase">{project.type} · {project.label}</span><button className="icon-button close-button" onClick={onClose} aria-label="Close case study" autoFocus>×</button></header>
      <h2 id="case-title">{project.name}</h2><h3 className="dialog-subtitle">{project.title}</h3>
      <p>{project.description}</p>
      <MiniVisual project={project}/>
      <div className="dialog-section"><h3>What it does</h3><ul>{project.features.map(f=><li key={f}>{f}</li>)}</ul></div>
      <div className="dialog-section"><h3>Explore the workflow</h3><div className="workflow-steps">{project.steps.map((s,i)=><button key={s} aria-pressed={step===i} className={step===i?'active':''} onClick={()=>setStep(i)}><span>{i+1}</span>{s}</button>)}</div><p className="workflow-details" key={step} aria-live="polite">{project.stepDetails[step]}</p></div>
      <div className="dialog-section"><h3>Built with</h3><div className="tags">{project.stack.map(t=><Tag key={t}>{t}</Tag>)}</div></div>
      <p className="project-note">{project.note}</p>
      <div className="dialog-actions"><External href={source(project)} className="button primary">View source</External>{project.live&&<External href={project.live} className="button secondary">Open demo</External>}</div>
    </div>
  </dialog>
}

function RepositoryIndex() {
  const [open,setOpen] = useState(false)
  const [repos,setRepos] = useState(initialRepos)
  const [status,setStatus] = useState('snapshot')
  const [filter,setFilter] = useState('')
  async function refresh(){
    setStatus('loading')
    try{
      const response=await fetch('https://api.github.com/users/TejasKeerthi/repos?per_page=100&sort=pushed',{headers:{Accept:'application/vnd.github+json'}})
      if(!response.ok)throw new Error('GitHub unavailable')
      const data=await response.json()
      if(!Array.isArray(data))throw new Error('Unexpected GitHub response')
      setRepos(data.filter(r=>!r.private).map(r=>({name:r.name,language:r.language,pushed_at:r.pushed_at,fork:r.fork})))
      setStatus('live')
    }catch{setStatus('error')}
  }
  const result=repos.filter(r=>r.name.toLowerCase().includes(filter.toLowerCase()))
  return <div className="repo-panel">
    <button className="repo-toggle" aria-expanded={open} aria-controls="repo-index" onClick={()=>setOpen(!open)}><div><span className="small-uppercase muted">GITHUB REPOSITORIES</span><strong>Browse all repositories.</strong><span>Explore all {repos.length} public repositories, including experiments.</span></div><span className="repo-toggle-arrow" aria-hidden="true">{open?'−':'+'}</span></button>
    {open&&<div id="repo-index" className="repo-content"><div className="repo-controls"><label className="search-field"><span aria-hidden="true">⌕</span><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Find a repository" aria-label="Find a repository"/></label><button className="button secondary refresh-button" onClick={refresh} disabled={status==='loading'}>{status==='loading'?'Refreshing…':'Refresh from GitHub'}</button></div><p className="repo-status" aria-live="polite">{status==='live'?'Live GitHub repository list.':status==='error'?'GitHub could not be reached. Showing the existing list.':status==='loading'?'Requesting your public repository list…':'Repository snapshot · December 18, 2026'}</p>
    <div className="repo-list">{result.length?result.map(r=><External className="repo-row" href={github+'/'+encodeURIComponent(r.name)} key={r.name}><span><strong>{r.name}</strong>{r.fork&&<small>Fork</small>}</span><span className="repo-language">{r.language||'Repository'}</span>{r.pushed_at&&<time dateTime={r.pushed_at}>{new Date(r.pushed_at).toLocaleDateString('en-GB',{month:'short',year:'numeric',timeZone:'UTC'})}</time>}</External>):<p className="empty-state">No repository matches this search.</p>}</div>
    </div>}
  </div>
}

function App(){
  const [theme,setTheme] = useState(()=>{try{return localStorage.getItem('tk-theme')==='light'?'light':'dark'}catch{return 'dark'}})
  const [activeNav,setActiveNav] = useState('')
  const [menuOpen,setMenuOpen] = useState(false)
  const [category,setCategory] = useState('All projects')
  const [query,setQuery] = useState('')
  const [skillFilter,setSkillFilter] = useState('')
  const [expanded,setExpanded] = useState(false)
  const [sort,setSort] = useState('featured')
  const [selected,setSelected] = useState(null)
  const [copied,setCopied] = useState('')
  const [showBackTop,setShowBackTop] = useState(false)
  const searchRef = useRef(null)
  const previousFocus=useRef(null)
  const copiedTimer=useRef(null)
  const matches= useMemo(()=>{
    const q=query.trim().toLowerCase()
    const result=projects.filter(p=>(category==='All projects'||category===p.type)&&(skillFilter?p.stack.some(t=>t.toLowerCase()===skillFilter.toLowerCase()):[p.name,p.repo,p.title,p.summary,p.label,p.type,...p.stack].join(' ').toLowerCase().includes(q)))
    return sort==='name'?[...result].sort((a,b)=>a.name.localeCompare(b.name)):result
  },[category,query,sort,skillFilter])
  const showAll = expanded || !!query.trim() || category!=='All projects' || sort!=='featured'
  const displayed = showAll?matches:matches.slice(0,5)
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('tk-theme',theme)}catch{};document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='dark'?'#080c13':'#f4f8fc')},[theme])
  useEffect(()=>{
    const onKey=e=>{
      if(e.key==='/'&&!selected&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){e.preventDefault();searchRef.current?.focus()}
      if(e.key==='Escape')setMenuOpen(false)
    }
    window.addEventListener('keydown',onKey)
    return()=>window.removeEventListener('keydown',onKey)
  },[selected])
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(x=>x.isIntersecting)
      if(visible.length)setActiveNav(visible[0].target.id==='home'?'':visible[0].target.id)
    },{rootMargin:'-20% 0px -50% 0px'})
    for(const id of ['home',...nav.map(n=>n.id)]){const el=document.getElementById(id);if(el)observer.observe(el)}
    return()=>observer.disconnect()
  },[])
  useEffect(()=>{
    let frame = 0
    const update = ()=>{
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--scroll-progress', max > 0 ? Math.min(1,Math.max(0,window.scrollY/max)) : 0)
      const hero=document.getElementById('home')
      document.documentElement.style.setProperty('--hero-scroll',hero?Math.min(1,Math.max(0,window.scrollY/hero.offsetHeight)):0)
      setShowBackTop(window.scrollY > 650)
      frame = 0
    }
    const queue = ()=>{if(!frame)frame=requestAnimationFrame(update)}
    window.addEventListener('scroll',queue,{passive:true})
    window.addEventListener('resize',queue)
    // The filtered project list can change the page height without a window resize.
    const resize = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(queue) : null
    resize?.observe(document.getElementById('main'))
    update()
    return()=>{window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue);resize?.disconnect();if(frame)cancelAnimationFrame(frame)}
  },[])
  useEffect(()=>{
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = document.querySelectorAll('.highlights,.section-heading,.about-main,.about-card,.skill-card,.credentials,.activity,.contact-section')
    const observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('is-revealed');observer.unobserve(entry.target)}
      })
    },{threshold:.08})
    targets.forEach(el=>{
      // Never hide something already in view, e.g. during a refresh or anchor navigation.
      if(el.getBoundingClientRect().top > window.innerHeight){el.classList.add('scroll-reveal');observer.observe(el)}
    })
    return()=>{observer.disconnect();targets.forEach(el=>el.classList.remove('scroll-reveal','is-revealed'))}
  },[])
  useEffect(()=>{
    const cards=Array.from(document.querySelectorAll('.project-card'))
    if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const io=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.remove('card-pending')
          entry.target.classList.add('card-visible')
          io.unobserve(entry.target)
        }
      })
    },{threshold:.05})
    cards.forEach(card=>{
      if(card.classList.contains('card-visible'))return
      card.classList.add('card-pending')
      io.observe(card)
    })
    return()=>{io.disconnect();cards.forEach(card=>card.classList.remove('card-pending'))}
  },[category,query,skillFilter,sort,expanded])
  useEffect(()=>{return()=>clearTimeout(copiedTimer.current)},[])
  function openProject(project){previousFocus.current=document.activeElement;setSelected(project)}
  function closeProject(){setSelected(null);requestAnimationFrame(()=>previousFocus.current?.focus())}
  function filterBySkill(skill){setCategory('All projects');setQuery(skill);setSkillFilter(skill);setExpanded(true);document.getElementById('projects')?.scrollIntoView({behavior:'smooth'});searchRef.current?.focus({preventScroll:true})}
  async function copyGitHub(){
    try{await navigator.clipboard.writeText(github);setCopied('GitHub link copied.')}
    catch{setCopied('Could not copy. Use the GitHub link instead.')}
    clearTimeout(copiedTimer.current);copiedTimer.current=setTimeout(()=>setCopied(''),3000)
  }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <nav className="nav-wrap wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={()=>setMenuOpen(false)}><Logo/><span>Tejas Keerthi</span></a>
        <div className={'nav-links'+(menuOpen?' nav-open':'')} id="nav-links">{nav.map(n=><a onClick={()=>setMenuOpen(false)} href={'#'+n.id} key={n.id} className={activeNav===n.id?'nav-active':''} aria-current={activeNav===n.id?'location':undefined}>{n.label}</a>)}</div>
        <div className="nav-right"><button className="icon-button theme-toggle" onClick={()=>setTheme(theme==='light'?'dark':'light')} aria-label={theme==='light'?'Switch to dark theme':'Switch to light theme'} title={theme==='light'?'Dark mode':'Light mode'}>{theme==='light'?'☾':'☼'}</button><External className="nav-github" href={github}>GitHub</External><button className="icon-button menu-toggle" aria-label={menuOpen?'Close menu':'Open menu'} aria-controls="nav-links" aria-expanded={menuOpen} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'×':'☰'}</button></div>
      </nav>
      <div className="scroll-progress" aria-hidden="true"/>
    </header>
    <main id="main" className="wrap">
      <section id="home" className="hero">
        <HeroField/>
        <div className="hero-copy">
          <p className="eyebrow"><span className="availability-dot"/> OPEN TO SOFTWARE & AI INTERNSHIPS</p>
          <h1><span className="hero-title-line"><span className="title-motion">Hey, I’m Tejas<span className="period">.</span></span></span><span className="hero-title-line"><span className="title-motion"><span className="hero-accent">I build for the real world.</span></span></span></h1>
          <p className="hero-description">Computer Science Engineering student focused on applied AI, developer tools, and end-to-end products that solve real problems.</p>
          <div className="hero-actions"><a href="#projects" className="button primary">Explore my work <Arrow/></a><a href="#contact" className="button secondary">Get in touch <span aria-hidden="true">↗</span></a></div>
          <div className="hero-meta"><span><span className="meta-symbol">⌖</span> Hyderabad, India</span><span><span className="meta-symbol">▣</span> B.Tech CSE · 2028</span></div>
        </div>
        <div className="hero-stage"><Spotlight onOpen={openProject}/></div>
      </section>
      <div className="highlights"><div><strong>{projects.length}</strong><span>curated projects & experiments</span></div><div><strong>9.4<span className="metric-unit">/10</span></strong><span>current CGPA</span></div><div><strong>2028</strong><span>expected graduation</span></div><a href="#projects">View selected work <Arrow direction="down"/></a></div>

      <section id="projects" className="section projects-section">
        <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Ideas into applications.</h2></div><p>Explore my GitHub projects by domain, technology, or name. Open a case study to see the workflow and source code.</p></div>
        <div className="project-controls"><div className="filters" aria-label="Filter projects">{categories.map(cat=><button key={cat} aria-pressed={category===cat} className={category===cat?'active':''} onClick={()=>setCategory(cat)}>{cat}</button>)}</div><div className="search-sort"><label className="search-field"><span aria-hidden="true">⌕</span><input type="search" ref={searchRef} value={query} onChange={e=>{setQuery(e.target.value);setSkillFilter('')}} placeholder="Search projects" aria-label="Search projects"/><kbd aria-hidden="true">/</kbd></label><select aria-label="Sort projects" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="name">Name A–Z</option></select></div></div>
        <div className="result-summary"><span aria-live="polite">Showing {displayed.length} of {matches.length} projects</span>{(query||category!=='All projects'||sort!=='featured')&&<button onClick={()=>{setQuery('');setSkillFilter('');setCategory('All projects');setSort('featured')}}>Clear filters ×</button>}</div>
        {displayed.length?<div className={'projects-grid'+(!showAll?' featured-grid':'')}>{displayed.map((p,i)=><ProjectCard key={p.id} project={p} index={i} featuredCard={!showAll&&i===0} onOpen={openProject}/>)}</div>:<div className="empty-state"><h3>No matching projects</h3><p>Try another search or choose All projects.</p><button className="button secondary" onClick={()=>{setQuery('');setSkillFilter('');setCategory('All projects')}}>Reset search</button></div>}
        {!showAll&&matches.length>displayed.length&&<div className="view-all"><button className="button secondary" onClick={()=>setExpanded(true)}>Show all {matches.length} projects <Arrow direction="down"/></button></div>}
        {expanded&&category==='All projects'&&!query&&sort==='featured'&&<div className="view-all"><button className="button secondary" onClick={()=>{setExpanded(false);document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}}>Show selected projects ↑</button></div>}
        <RepositoryIndex/>
      </section>

      <section id="about" className="section about-section">
        <div className="about-main"><p className="eyebrow">ABOUT ME</p><h2>Curious by nature.<br/>Practical by design.</h2><p>I'm a third-year B.Tech Computer Science and Engineering student at KL University, Hyderabad. I'm interested in building useful AI systems, dependable APIs and web experiences that are easy to understand.</p><p>I learn by building — from small machine-learning experiments to full-stack applications. My current focus is generative AI, agent evaluation and shipping projects with clear interfaces and reproducible workflows.</p><button className="button secondary" onClick={()=>window.print()}>Print / save profile <span aria-hidden="true">↗</span></button></div>
        <div className="about-side"><div className="about-card" onPointerMove={trackPointer} onPointerLeave={resetPointer}><div className="about-card-head"><span className="about-icon">⌘</span><span className="small-uppercase muted">EDUCATION</span></div><h3>KL University, Hyderabad</h3><p>B.Tech · Computer Science & Engineering</p><div className="about-card-meta"><span>2024–2028 (expected)</span><strong>9.4/10 CGPA</strong></div></div><div className="about-card" onPointerMove={trackPointer} onPointerLeave={resetPointer}><div className="about-card-head"><span className="about-icon">✳</span><span className="small-uppercase muted">WHAT I CARE ABOUT</span></div><h3>AI × software engineering</h3><p>Agentic systems, model evaluation, data products, and end-to-end development.</p><div className="tags"><Tag>Applied AI</Tag><Tag>Full-stack</Tag><Tag>Developer tools</Tag></div></div></div>
      </section>
      <section id="skills" className="section">
        <div className="section-heading"><div><p className="eyebrow">TECH STACK</p><h2>Tools I work with.</h2></div><p>Select highlighted technologies to find matching projects.</p></div>
        <div className="skill-grid">{skills.map((group,i)=><article className="skill-card" key={group.name} onPointerMove={trackPointer} onPointerLeave={resetPointer}><div className="skill-symbol" aria-hidden="true">{['✳','⌘','▤'][i]}</div><h3>{group.name}</h3><p>{group.intro}</p><div className="tags skill-tags">{group.tags.map(t=>hasRelatedProject(t)?<button className="tag linked-skill" key={t} onClick={()=>filterBySkill(t)} title={'Find projects using '+t}>{t} ↗</button>:<Tag key={t}>{t}</Tag>)}</div></article>)}</div>
        <div className="credentials"><div><p className="eyebrow">CERTIFICATIONS</p><h3>Continuous learning.</h3></div><div className="credential-list">{certifications.map(c=><div className="credential" key={c.title}><span>{c.issuer}</span><strong>{c.title}</strong></div>)}</div></div>
        <div className="activity"><div><p className="eyebrow">HACKATHONS</p><h3>Building with others.</h3></div><ul><li>Participant, National-Level MongoDB Hackathon · KLH University</li><li>Automation & Gen AI Hackathon 2025 · KLH University</li><li>OpenSourceX 2025 Hackathon · KLH University, Red Hat & Prodevans</li></ul></div>
      </section>

      <section id="contact" className="contact-section"><div><p className="eyebrow"><span className="availability-dot"/> AVAILABLE FOR OPPORTUNITIES</p><h2>Let's build<br/>something useful<span className="period">.</span></h2><p>I'm open to software engineering and applied AI internships, collaborative projects, and conversations about developer tools.</p></div><div className="contact-actions">{contactEmail&&<a className="button primary" href={'mailto:'+contactEmail}>Email me ↗</a>}<External className="button primary" href={github}>Visit GitHub</External>{linkedin&&<External className="button secondary" href={linkedin}>LinkedIn</External>}<button className="button secondary" onClick={copyGitHub}>Copy GitHub link <span aria-hidden="true">⧉</span></button><span className="copy-status" role="status">{copied}</span></div></section>
      <footer className="footer"><div><Logo/><span>© {currentYear} Tejas Keerthi</span></div><span>Software engineering & applied AI</span><a href="#home">Back to top ↑</a></footer>
    </main>
    {showBackTop&&!selected&&<button className="back-top" aria-label="Back to top" title="Back to top" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}>↑</button>}
    {selected&&<ProjectDialog key={selected.id} project={selected} onClose={closeProject}/>}
    <div className="print-profile"><h1>Tejas Keerthi</h1><p>Computer Science Engineering Student · Software Engineering & Applied AI</p><p>Hyderabad, India · {github}{contactEmail?' · '+contactEmail:''}</p><h2>Education</h2><p>KL University, Hyderabad · B.Tech CSE · 2024–2028 (expected) · CGPA: 9.4/10</p><h2>Selected projects</h2>{projects.slice(0,5).map(p=><div key={p.id}><h3>{p.name} — {p.label}</h3><p>{p.summary}</p><p>{p.stack.join(' · ')} · {source(p)}</p></div>)}<h2>Technical skills</h2>{skills.map(s=><p key={s.name}><strong>{s.name}: </strong>{s.tags.join(', ')}</p>)}<h2>Certifications</h2>{certifications.map(c=><p key={c.title}>{c.title} — {c.issuer}</p>)}<h2>Hackathons &amp; activities</h2><p>Participant, National-Level MongoDB Hackathon — KLH University</p><p>Participant, Automation &amp; Gen AI Hackathon 2025 — KLH University</p><p>Participant, OpenSourceX 2025 Hackathon — KLH University (Red Hat &amp; Prodevans)</p></div>
  </>
}
export default App
