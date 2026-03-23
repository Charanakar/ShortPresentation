import React, { useState, useEffect, useRef, useCallback, memo } from 'react'
import { Shield, MapPin, Wifi, Battery, Clock, Users, ArrowRight, ArrowLeft,
  CheckCircle2, Zap, Globe, Lock, Cpu, Radio, ChevronRight, X, Send,
  Sparkles, Download, Star, Server, Database, Smartphone, TrendingUp } from 'lucide-react'

const C = {
  r:'#E8232A', g:'#10B981', b:'#3B82F6',
  gold:'#F59E0B', pur:'#8B5CF6', teal:'#0D9488',
  dark:'#0A0E1A', card:'rgba(255,255,255,0.04)', bdr:'rgba(255,255,255,0.08)',
}

const Tag = ({ c=C.r, children }) => (
  <span style={{ display:'inline-block', padding:'3px 10px', borderRadius:99,
    fontSize:10, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase',
    border:`1px solid ${c}40`, color:c, background:`${c}15` }}>{children}</span>
)
const Hdr = ({ tag, title, sub, c=C.r }) => (
  <div style={{ marginBottom:16 }}>
    {tag && <Tag c={c}>{tag}</Tag>}
    <h2 style={{ fontSize:'clamp(22px,3.2vw,36px)', fontWeight:900, color:'#fff',
      fontFamily:'Georgia,serif', letterSpacing:'-1.5px', margin:'6px 0 4px', lineHeight:1.1 }}>{title}</h2>
    {sub && <p style={{ fontSize:12, color:'#94A3B8', margin:0, lineHeight:1.5 }}>{sub}</p>}
  </div>
)
const Ck = ({ t, delay=0, color=C.g }) => (
  <div style={{ display:'flex', gap:7, alignItems:'flex-start',
    animation:`fadeUp 0.4s ease ${delay}ms both`, marginBottom:3 }}>
    <CheckCircle2 size={12} color={color} style={{ flexShrink:0, marginTop:2 }} />
    <span style={{ fontSize:11, color:'#CBD5E1', lineHeight:1.45 }}>{t}</span>
  </div>
)

const SLIDES = [
  { id:'cover' },{ id:'problem' },{ id:'how' },{ id:'tech' },
  { id:'smart' },{ id:'market' },{ id:'usecases' },{ id:'biz' },{ id:'closing' },
]
const LABELS = ['Cover','Problem & Solution','How It Works','Technical Architecture',
  'Smart Features v1.1','Market & Competition','Use Cases & Roadmap','Business Model','Closing']

function Slide({ id }) {

  if (id === 'cover') return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', height:'100%', textAlign:'center' }}>
      <div style={{ width:80, height:80, borderRadius:'50%', marginBottom:18,
        background:`${C.r}18`, border:`2px solid ${C.r}40`,
        display:'flex', alignItems:'center', justifyContent:'center',
        animation:'pulse 3s ease-in-out infinite' }}>
        <Shield size={36} color={C.r} />
      </div>
      <div style={{ animation:'fadeUp 0.6s ease 0.1s both' }}>
        <div style={{ fontSize:10, letterSpacing:'0.18em', color:C.r, fontWeight:700,
          textTransform:'uppercase', marginBottom:6 }}>Personal Emergency Safety Device · India · 2026</div>
        <h1 style={{ fontSize:'clamp(48px,8vw,84px)', fontWeight:900, color:'#fff',
          fontFamily:'Georgia,serif', letterSpacing:'-4px', margin:'0 0 8px', lineHeight:0.9 }}>M-Button</h1>
        <p style={{ fontSize:16, color:'#94A3B8', margin:'0 0 4px', fontStyle:'italic' }}>Press. Locate. Alert. Stay Safe.</p>
        <p style={{ fontSize:12.5, color:'#64748B', margin:'0 0 26px' }}>
          One press. Five people alerted. Under 20 seconds. No phone required. Ever.</p>
      </div>
      <div style={{ display:'flex', gap:8, flexWrap:'wrap', justifyContent:'center',
        animation:'fadeUp 0.6s ease 0.35s both', marginBottom:20 }}>
        {[['< 20s','Alert delivery'],['9.5 Days','Battery proven'],
          ['IP67 + IK06','Protection rating'],['AES-256','Security'],
          ['500M+','Target users India'],['₹1,999','Retail price'],
        ].map(([v,l]) => (
          <div key={l} style={{ padding:'7px 13px', borderRadius:99, background:C.card,
            border:`1px solid ${C.bdr}`, textAlign:'center' }}>
            <div style={{ fontSize:13, fontWeight:800, color:'#fff' }}>{v}</div>
            <div style={{ fontSize:9, color:'#64748B', marginTop:1 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize:11, color:'#334155', animation:'fadeUp 0.6s ease 0.55s both' }}>
        S V N Charanakar Yandrapragada · contact@mbutton.in · Strictly Confidential</div>
    </div>
  )

  if (id === 'problem') return (
    <div>
      <Hdr tag="Slide 1 of 7" title="The Problem. The Solution." c={C.r}
        sub="Every existing safety tool fails at the critical moment. M-Button fixes all three failures simultaneously." />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.07em', marginBottom:8 }}>Three compounding failures</div>
          {[
            { c:C.r, n:'8–15s', l:'unlock delay', icon:<Clock size={17}/>,
              d:'Unlocking phone + opening SOS app takes 8–15 seconds. In a real attack, hands are grabbed. Phone stolen. App is useless at the exact moment you need it.' },
            { c:C.gold, n:'120ft', l:'Bluetooth range', icon:<Wifi size={17}/>,
              d:'Smart trackers need a phone nearby. Empty street, dead zones, buildings — device is present but completely non-functional.' },
            { c:C.pur, n:'0', l:'WhatsApp SOS devices', icon:<Smartphone size={17}/>,
              d:'500M+ Indians use WhatsApp daily. No existing SOS hardware sends to WhatsApp. Every existing solution requires an app or a phone.' },
          ].map((p,i) => (
            <div key={i} style={{ display:'flex', gap:10, padding:'9px 12px', marginBottom:7,
              background:C.card, borderLeft:`3px solid ${p.c}`, borderRadius:'0 11px 11px 0',
              border:`1px solid ${p.c}20`, animation:`slideRight 0.4s ease ${i*80}ms both` }}>
              <div style={{ color:p.c, flexShrink:0, marginTop:1 }}>{p.icon}</div>
              <div>
                <div style={{ display:'flex', alignItems:'baseline', gap:5, marginBottom:2 }}>
                  <span style={{ fontSize:19, fontWeight:900, color:p.c,
                    fontFamily:'Georgia,serif' }}>{p.n}</span>
                  <span style={{ fontSize:9, color:'#64748B', textTransform:'uppercase' }}>{p.l}</span>
                </div>
                <div style={{ fontSize:11, color:'#94A3B8', lineHeight:1.45 }}>{p.d}</div>
              </div>
            </div>
          ))}
          <div style={{ padding:'9px 12px', borderRadius:10,
            background:`${C.g}08`, border:`1px solid ${C.g}25`, marginTop:4 }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.g, marginBottom:3 }}>India context</div>
            <div style={{ fontSize:11, color:'#94A3B8', lineHeight:1.5 }}>
              67% of women feel unsafe commuting · 43M daily urban commuters ·
              500M+ WhatsApp users · 35M+ elderly living alone · 120M+ college students
            </div>
          </div>
        </div>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.07em', marginBottom:8 }}>M-Button solves all three</div>
          <div style={{ background:C.card, border:`1px solid ${C.r}30`, borderRadius:16,
            padding:18, display:'flex', flexDirection:'column', alignItems:'center',
            gap:12, animation:'scaleIn 0.5s ease 0.3s both', marginBottom:10 }}>
            <div style={{ width:76, height:105, borderRadius:18,
              background:'linear-gradient(145deg,#1E3050,#0A0E1A)',
              border:`2px solid ${C.r}50`, boxShadow:`0 0 28px ${C.r}18`,
              display:'flex', flexDirection:'column', alignItems:'center',
              justifyContent:'center', position:'relative' }}>
              <div style={{ width:42, height:42, borderRadius:'50%',
                background:`radial-gradient(circle,${C.r},#8B0000)`,
                border:`2px solid ${C.r}`, boxShadow:`0 0 14px ${C.r}60`,
                display:'flex', alignItems:'center', justifyContent:'center', marginBottom:5 }}>
                <span style={{ fontSize:8, fontWeight:900, color:'#fff' }}>SOS</span>
              </div>
              <div style={{ fontSize:7, color:'#64748B', textTransform:'uppercase',
                letterSpacing:'0.1em', textAlign:'center' }}>Bag Strap<br/>80×50×18mm</div>
              <div style={{ position:'absolute', top:8, width:18, height:4, borderRadius:2,
                background:C.g, boxShadow:`0 0 6px ${C.g}` }} />
            </div>
            {[
              [C.r,  <Zap size={12}/>,   'Hold 3s → SOS fires. No phone. No unlock.'],
              [C.g,  <MapPin size={12}/>, 'GPS + WhatsApp to 5 contacts in < 20s'],
              [C.b,  <Globe size={12}/>,  'Own 4G SIM. Works phone-dead or stolen.'],
              [C.gold,<Lock size={12}/>,  'IP67 + IK06 · 9.5-day battery · AES-256'],
            ].map(([col,icon,txt],i) => (
              <div key={i} style={{ display:'flex', gap:8, alignItems:'center', width:'100%',
                padding:'6px 10px', borderRadius:8, background:`${col}10`, border:`1px solid ${col}20` }}>
                <div style={{ color:col, flexShrink:0 }}>{icon}</div>
                <span style={{ fontSize:11, color:'#CBD5E1' }}>{txt}</span>
              </div>
            ))}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6 }}>
            {[
              [C.g, 'End-to-end tested', 'March 2026 · live proof'],
              [C.b, '₹3,024 build cost', 'POC · all 15 components'],
            ].map(([col,k,v]) => (
              <div key={k} style={{ padding:'8px 10px', borderRadius:10,
                background:C.card, border:`1px solid ${col}25`, textAlign:'center' }}>
                <div style={{ fontSize:11, fontWeight:700, color:col }}>{k}</div>
                <div style={{ fontSize:10, color:'#64748B', marginTop:2 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  if (id === 'how') return (
    <div>
      <Hdr tag="Slide 2 of 7" title="How It Works" c={C.b}
        sub="Six automatic steps. No phone interaction required. Tested live — March 2026." />
      <div style={{ display:'flex', gap:5, marginBottom:14, overflowX:'auto' }}>
        {[
          { n:1, t:'Hold 3s',    s:'IP67 button',    c:C.r },
          { n:2, t:'5s Cancel',  s:'False-alert guard',c:C.gold },
          { n:3, t:'GPS Lock',   s:'Hot fix ready',   c:C.b },
          { n:4, t:'4G Wake',    s:'SIM7600G-H',      c:C.b },
          { n:5, t:'POST Alert', s:'Railway backend',  c:C.pur },
          { n:6, t:'WhatsApp',   s:'5 contacts',      c:C.g },
        ].map((s,i) => (
          <React.Fragment key={i}>
            <div style={{ flexShrink:0, textAlign:'center', width:112,
              background:C.card, border:`1px solid ${s.c}30`, borderRadius:12,
              padding:'11px 8px', animation:`fadeUp 0.4s ease ${i*80}ms both` }}>
              <div style={{ width:32, height:32, borderRadius:'50%', margin:'0 auto 6px',
                background:`${s.c}20`, border:`2px solid ${s.c}`,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:13, fontWeight:900, color:s.c }}>{s.n}</div>
              <div style={{ fontSize:11, fontWeight:700, color:'#fff', marginBottom:1 }}>{s.t}</div>
              <div style={{ fontSize:9.5, color:'#64748B' }}>{s.s}</div>
            </div>
            {i<5 && <div style={{ display:'flex', alignItems:'center', flexShrink:0 }}>
              <ChevronRight size={13} color="#334155" /></div>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
        {[
          { c:C.r, title:'Hardware', items:[
            'ESP32-WROOM-32 · 240MHz dual-core',
            'SIM7600G-H · 4G LTE + built-in GNSS',
            'WLY104050 · 2500mAh Li-Po battery',
            'IP67 waterproof + IK06 impact rated',
            'TP4056 1A charge · MT3608 boost 3.96V',
          ]},
          { c:C.g, title:'Software & Backend', items:[
            '700+ lines production firmware v1.1',
            '8-state machine · all edge cases covered',
            'Railway.app Node.js · always-on backend',
            'MongoDB Atlas · Mumbai · all alerts logged',
            'Twilio WhatsApp · delivery confirmed live',
          ]},
          { c:C.gold, title:'Proven numbers', items:[
            '9.5 days battery · 8.81mA avg draw proven',
            '< 20s button to WhatsApp · tested live',
            '3× retry + NVS flash · never loses alert',
            'Cell ID fallback · location always sent',
            'AES-256 + RSA Secure Boot · uncloneable',
          ]},
        ].map((col,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${col.c}25`,
            borderRadius:13, padding:'12px 13px',
            animation:`popIn 0.4s ease ${i*120}ms both` }}>
            <div style={{ fontSize:10, fontWeight:700, color:col.c,
              textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:7 }}>{col.title}</div>
            {col.items.map((t,j) => <Ck key={j} t={t} delay={j*35} color={col.c} />)}
          </div>
        ))}
      </div>
      <div style={{ marginTop:11, padding:'8px 14px', borderRadius:9,
        background:`${C.g}08`, border:`1px solid ${C.g}25`,
        display:'flex', gap:8, alignItems:'center' }}>
        <div style={{ width:6, height:6, borderRadius:'50%', background:C.g, flexShrink:0 }} />
        <span style={{ fontSize:11.5, color:'#CBD5E1' }}>
          <strong style={{ color:'#fff' }}>Live backend:</strong> mbutton-backend-production-0715.up.railway.app ·
          Postman → Railway → MongoDB → Twilio → WhatsApp — full chain confirmed March 2026
        </span>
      </div>
    </div>
  )

  if (id === 'tech') return (
    <div>
      <Hdr tag="Slide 3 of 7" title="Technical Architecture" c={C.pur}
        sub="Every component chosen with justification. Every voltage verified from first principles." />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.06em', marginBottom:7 }}>Power chain · all verified</div>
          <div style={{ display:'flex', alignItems:'center', gap:3, marginBottom:10, flexWrap:'wrap' }}>
            {[['USB-C 5V','#475569'],['TP4056 1A','#1D4ED8'],['3.7V 2500mAh',C.g],
              ['MT3608→3.96V',C.gold],['AP2112K→3.3V',C.pur]
            ].map(([l,col],i) => (
              <React.Fragment key={i}>
                <div style={{ background:`${col}15`, border:`1px solid ${col}40`,
                  borderRadius:7, padding:'4px 8px', fontSize:10, fontWeight:700,
                  color:col, flexShrink:0 }}>{l}</div>
                {i<4 && <ChevronRight size={10} color="#334155" style={{ flexShrink:0 }} />}
              </React.Fragment>
            ))}
          </div>
          {[
            ['TP4056 charge rate','826mA = 0.33C  (max 0.5C safe)',C.g],
            ['MT3608 output',    '0.6×(1+56/10) = 3.96V',C.gold],
            ['MT3608 margin',    '766mA actual vs 2A rated = 2.6× safe',C.g],
            ['Burst capacitor',  '2.23A×50ms÷2200µF = 51mV sag only',C.g],
            ['Battery life',     '2000mAh÷8.81mA = 227h = 9.5 days',C.g],
            ['AP2112K thermal',  '49°C junction at 40°C ambient',C.g],
          ].map(([l,c,col],i) => (
            <div key={i} style={{ display:'grid', gridTemplateColumns:'110px 1fr',
              gap:8, padding:'4px 0', borderBottom:`1px solid ${C.bdr}` }}>
              <span style={{ fontSize:11, color:col, fontWeight:700 }}>{l}</span>
              <span style={{ fontSize:10, color:'#64748B', fontFamily:'monospace' }}>{c}</span>
            </div>
          ))}
          <div style={{ marginTop:10 }}>
            <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
              letterSpacing:'0.06em', marginBottom:6 }}>GPIO map (confirmed)</div>
            {[
              ['IO26 PIN-11','Push Button','Active LOW · 10kΩ pull-up · TVS',C.r],
              ['IO25 PIN-10','Buzzer',    '2N2222 NPN driver · 1N4148 flyback',C.gold],
              ['IO27/32/33', 'RGB LED',   'Red/Green/Blue · 9 states · 3 colors',C.g],
              ['GPIO16/17',  'UART2',     'SIM7600G-H TX/RX (not UART0)',C.b],
              ['IO14',       'PWRKEY',    'Pull LOW 600ms to power SIM on boot',C.pur],
            ].map(([pin,fn,note,col]) => (
              <div key={pin} style={{ display:'grid', gridTemplateColumns:'70px 60px 1fr',
                gap:6, padding:'3px 0', borderBottom:`1px solid ${C.bdr}` }}>
                <span style={{ fontSize:10, color:col, fontFamily:'monospace', fontWeight:700 }}>{pin}</span>
                <span style={{ fontSize:10, color:'#fff', fontWeight:600 }}>{fn}</span>
                <span style={{ fontSize:10, color:'#64748B' }}>{note}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.06em', marginBottom:7 }}>7-layer security · anti-clone</div>
          {[
            [C.r,   'AES-256 Flash Encryption',   'Chip removal = encrypted garbage'],
            [C.r,   'RSA-3072 Secure Boot V2',    'Unsigned firmware refused at boot'],
            [C.r,   'eFuse JTAG + UART disable',  'Permanent · no debugger ever'],
            [C.gold,'NVS Partition Encryption',   'Credentials double-encrypted'],
            [C.gold,'HMAC-SHA256 Device Token',   'Backend rejects unsigned calls'],
            [C.b,   'Anti-Rollback eFuse',        'Old firmware permanently blocked'],
            [C.b,   'Code Obfuscation',           'Functions renamed + dead code injected'],
          ].map(([col,title,desc],i) => (
            <div key={i} style={{ display:'flex', gap:7, padding:'5px 0',
              borderBottom:`1px solid ${C.bdr}`, animation:`slideRight 0.35s ease ${i*45}ms both` }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:col,
                marginTop:3, flexShrink:0 }} />
              <div>
                <span style={{ fontSize:11, fontWeight:700, color:col }}>{title} · </span>
                <span style={{ fontSize:10.5, color:'#94A3B8' }}>{desc}</span>
              </div>
            </div>
          ))}
          <div style={{ marginTop:10 }}>
            <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
              letterSpacing:'0.06em', marginBottom:6 }}>Firmware architecture</div>
            {[
              [C.b,   'STATE_BOOTING',       'PWRKEY 600ms · SIM init · retry pending alerts'],
              [C.g,   'STATE_READY',         'Green pulse · heartbeat every 25min · button watch'],
              [C.r,   'STATE_COUNTDOWN',     '5s cancel window · double-tap to abort SOS'],
              [C.r,   'STATE_SENDING_ALERT', 'GPS → 4G wake → HTTP POST → 3× retry'],
              [C.gold,'STATE_LOW_BATTERY',   'Yellow 3 blinks/10s · normal operation continues'],
              ['#475569','STATE_SLEEPING',   '3 red blinks → deep sleep → wake on IO26'],
            ].map(([col,state,desc]) => (
              <div key={state} style={{ display:'flex', gap:7, padding:'3px 0',
                borderBottom:`1px solid ${C.bdr}` }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:col,
                  marginTop:3, flexShrink:0 }} />
                <span style={{ fontSize:10, color:col, fontFamily:'monospace', fontWeight:700,
                  width:145, flexShrink:0 }}>{state}</span>
                <span style={{ fontSize:10, color:'#64748B' }}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  if (id === 'smart') return (
    <div>
      <Hdr tag="Slide 4 of 7" title="Smart Features — v1.1" c={C.g}
        sub="Two new intelligent capabilities. Zero extra hardware cost. Pure software value." />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div>
          <div style={{ padding:'12px 14px', borderRadius:13, background:`${C.g}08`,
            border:`1px solid ${C.g}30`, marginBottom:10 }}>
            <div style={{ fontSize:13, fontWeight:800, color:C.g, marginBottom:5 }}>
              Feature A — Battery WhatsApp alerts to owner</div>
            <div style={{ fontSize:11, color:'#94A3B8', marginBottom:9, lineHeight:1.45 }}>
              Device proactively messages the owner about battery status.
              Sent to owner only — never to the 5 emergency contacts.</div>
            {[
              { c:C.g,    e:'✅', p:'100% fully charged',  m:'Ready to protect you!' },
              { c:C.b,    e:'🔋', p:'50% heads up',        m:'No action needed yet.' },
              { c:C.gold, e:'⚠️', p:'25% charge today',    m:'Please charge today.' },
              { c:C.r,    e:'🔴', p:'10% charge now',      m:'Charge IMMEDIATELY!' },
              { c:'#7C3AED',e:'💀',p:'Dead — every 1 hour',m:'Charge NOW — shutting down.' },
            ].map((n,i) => (
              <div key={i} style={{ display:'flex', gap:8, padding:'5px 0',
                borderBottom:`1px solid ${C.bdr}` }}>
                <span style={{ fontSize:13, flexShrink:0 }}>{n.e}</span>
                <div>
                  <span style={{ fontSize:11, fontWeight:700, color:n.c }}>{n.p} · </span>
                  <span style={{ fontSize:11, color:'#94A3B8', fontStyle:'italic' }}>{n.m}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ padding:'10px 12px', borderRadius:11,
            background:`${C.b}08`, border:`1px solid ${C.b}20` }}>
            <Ck t="Each threshold fires ONCE per cycle — zero spam" color={C.g} />
            <Ck t="NVS flash flags survive deep sleep and reboots" color={C.g} delay={50} />
            <Ck t="Flags auto-reset as battery charges back through thresholds" color={C.g} delay={100} />
            <Ck t="Dual channel: LED visual on device + WhatsApp on phone" color={C.g} delay={150} />
          </div>
        </div>
        <div>
          <div style={{ padding:'12px 14px', borderRadius:13, background:`${C.b}08`,
            border:`1px solid ${C.b}30`, marginBottom:10 }}>
            <div style={{ fontSize:13, fontWeight:800, color:C.b, marginBottom:5 }}>
              Feature B — Location pull by contacts (V2)</div>
            <div style={{ fontSize:11, color:'#94A3B8', marginBottom:10, lineHeight:1.45 }}>
              What if the user is unconscious and cannot press the button?
              Any registered contact can request live location without the user doing anything.</div>
            {[
              { step:'Contact', desc:'Opens web portal → clicks Request Location', c:C.b },
              { step:'Backend', desc:'Verifies contact is registered → sends SMS to device SIM', c:C.pur },
              { step:'Device',  desc:'Parses SMS command → reads GPS → responds instantly', c:C.gold },
              { step:'Result',  desc:'Google Maps link sent to requesting contact in 30–60s', c:C.g },
            ].map((s,i) => (
              <div key={i} style={{ display:'flex', gap:8, alignItems:'flex-start',
                padding:'5px 0', borderBottom:`1px solid ${C.bdr}`,
                animation:`slideRight 0.35s ease ${i*60}ms both` }}>
                <div style={{ width:55, fontSize:9, fontWeight:700, color:s.c,
                  textTransform:'uppercase', letterSpacing:'0.05em', flexShrink:0,
                  marginTop:1 }}>{s.step}</div>
                <div style={{ fontSize:11, color:'#94A3B8' }}>{s.desc}</div>
              </div>
            ))}
            <div style={{ marginTop:8 }}>
              <Ck t="Works with current hardware — zero extra cost for V1" color={C.b} />
              <Ck t="Only the 5 registered contacts can request — verified by backend" color={C.b} delay={60} />
              <Ck t="V2: MQTT for near-instant response + live tracking web map" color={C.b} delay={120} />
            </div>
          </div>
          <div style={{ padding:'10px 12px', borderRadius:10,
            background:`${C.gold}08`, border:`1px solid ${C.gold}25` }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.gold, marginBottom:4 }}>
              Privacy first</div>
            <div style={{ fontSize:11, color:'#94A3B8', lineHeight:1.5 }}>
              Owner opts-in at registration. Full request log in MongoDB.
              Owner can see who requested and when. Disable anytime via web portal.</div>
          </div>
        </div>
      </div>
    </div>
  )

  if (id === 'market') return (
    <div>
      <Hdr tag="Slide 5 of 7" title="Market Opportunity" c={C.gold}
        sub="Massive addressable market. Zero direct competitors in our exact category." />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:12 }}>
        {[
          { l:'TAM', sub:'Total Market India', v:'₹42,000 Cr', n:'500M users × ₹840 ARPU', c:C.b },
          { l:'SAM', sub:'Serviceable Market', v:'₹8,400 Cr',  n:'Urban India · WhatsApp users', c:C.pur },
          { l:'SOM', sub:'3-Year Target',      v:'₹168 Cr',    n:'2% SAM · ~84,000 devices', c:C.g },
        ].map((m,i) => (
          <div key={i} style={{ background:C.card, border:`1px solid ${m.c}30`,
            borderRadius:14, padding:14, textAlign:'center',
            animation:`popIn 0.45s ease ${i*110}ms both` }}>
            <div style={{ fontSize:11, fontWeight:900, color:m.c,
              letterSpacing:'0.1em', marginBottom:2 }}>{m.l}</div>
            <div style={{ fontSize:9, color:'#64748B', marginBottom:7,
              textTransform:'uppercase', letterSpacing:'0.05em' }}>{m.sub}</div>
            <div style={{ fontSize:26, fontWeight:900, color:'#fff',
              fontFamily:'Georgia,serif', letterSpacing:'-1px', margin:'0 0 3px' }}>{m.v}</div>
            <div style={{ fontSize:10, color:'#94A3B8' }}>{m.n}</div>
          </div>
        ))}
      </div>
      <div style={{ overflowX:'auto', marginBottom:10 }}>
        <table style={{ width:'100%', borderCollapse:'collapse', fontSize:11 }}>
          <thead>
            <tr style={{ background:'rgba(255,255,255,0.04)' }}>
              {['Solution','Needs Phone?','WhatsApp SOS','Independent','Price','Major Drawback'].map((h,i) => (
                <th key={i} style={{ padding:'7px 9px', textAlign:'left', fontSize:10,
                  fontWeight:700, color:'#64748B', textTransform:'uppercase',
                  letterSpacing:'0.04em', borderBottom:`1px solid ${C.bdr}`,
                  whiteSpace:'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ['Apple Watch Ultra','No','No','Yes','Rs 80,000+','Too expensive for 99% of India'],
              ['Safety Apps (Nirbhaya)','Yes - needs it','No','No','Free','Useless without phone in hand'],
              ['GPS Trackers (JioTag)','Yes - BT only','No','No','Rs 2,000','120ft range, not for emergencies'],
              ['Silent Beacon','Yes - BT only','No','No','Not in India','Not available, needs phone'],
              ['Personal Alarms','No','No','Yes','Rs 200','Only makes noise, no location sent'],
              ['DrRing India','Yes - needs app','Partial','No','Subscription','Elder-only, phone-dependent'],
              ['M-Button ✦','NO','YES','YES','Rs 1,999','None — purpose-built for this gap'],
            ].map((row,ri) => {
              const isMB = ri === 6;
              return (
                <tr key={ri} style={{ borderBottom: isMB ? `1px solid ${C.r}40` : `1px solid ${C.bdr}`,
                  borderTop: isMB ? `1px solid ${C.r}40` : 'none',
                  background: isMB ? `${C.r}10` : (ri%2===0?'transparent':C.card) }}>
                  {row.map((cell,ci) => (
                    <td key={ci} style={{ padding:'6px 9px',
                      color: isMB ? (ci===0 ? C.r : C.g) : (ci===0 ? '#CBD5E1' : '#94A3B8'),
                      fontWeight: isMB ? 700 : (ci===0 ? 600 : 400),
                      fontSize:11 }}>{cell}</td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div style={{ padding:'8px 13px', borderRadius:9,
        background:`${C.r}08`, border:`1px solid ${C.r}25`,
        display:'flex', gap:8, alignItems:'center' }}>
        <Star size={13} color={C.gold} style={{ flexShrink:0 }} />
        <p style={{ margin:0, fontSize:11.5, color:'#CBD5E1' }}>
          <strong style={{ color:'#fff' }}>The white space:</strong> No competitor is simultaneously
          phone-independent + WhatsApp-native + affordable + India-first + bag-strap form factor.
          Market growing at 11.5% CAGR through 2035.
        </p>
      </div>
    </div>
  )

  if (id === 'usecases') return (
    <div>
      <Hdr tag="Slide 6 of 7" title="Use Cases & Roadmap" c={C.teal}
        sub="V1 is the bag-strap. The platform scales to every safety vertical in India and beyond." />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.07em', marginBottom:8 }}>Deployment verticals</div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:10 }}>
            {[
              { c:C.r,   e:'👜', t:'Personal',
                i:['Bag-strap V1','Women commuters','Students & hostels','Elderly living alone'] },
              { c:C.b,   e:'🚗', t:'Vehicles',
                i:['EV crash auto-alert','School van tracking','Auto / cab safety','Delivery rider fleet'] },
              { c:C.gold,e:'🏫', t:'Institutional',
                i:['School panic button','Hospital patient alert','Factory lone worker','Bank teller panic'] },
              { c:C.g,   e:'🌾', t:'Field Workers',
                i:['Farmers alone in fields','Forest rangers','Mining workers','Electricity linemen'] },
            ].map((seg,i) => (
              <div key={i} style={{ background:C.card, border:`1px solid ${seg.c}25`,
                borderRadius:11, padding:'9px 11px',
                animation:`popIn 0.4s ease ${i*80}ms both` }}>
                <div style={{ display:'flex', gap:5, alignItems:'center', marginBottom:6 }}>
                  <span style={{ fontSize:15 }}>{seg.e}</span>
                  <span style={{ fontSize:11, fontWeight:800, color:'#fff' }}>{seg.t}</span>
                </div>
                {seg.i.map((t,j) => (
                  <div key={j} style={{ display:'flex', gap:5, marginBottom:2 }}>
                    <div style={{ width:4, height:4, borderRadius:'50%', background:seg.c,
                      marginTop:4, flexShrink:0 }} />
                    <span style={{ fontSize:10, color:'#94A3B8' }}>{t}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ padding:'9px 12px', borderRadius:10,
            background:`${C.pur}08`, border:`1px solid ${C.pur}25` }}>
            <div style={{ fontSize:11, fontWeight:700, color:C.pur, marginBottom:4 }}>
              B2B platform play</div>
            <div style={{ fontSize:11, color:'#94A3B8', lineHeight:1.5 }}>
              White-label to HDFC Ergo / Star Health as policy add-on ·
              Corporate employee safety compliance · Municipal women safety schemes ·
              Insurance mandatory IoT tracker</div>
          </div>
        </div>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.07em', marginBottom:8 }}>Product evolution</div>
          {[
            { v:'V1 · Now', c:C.r, s:'POC Complete',
              i:['Bag-strap · 4G + GPS · IP67 + IK06',
                 '9.5-day battery · WhatsApp SOS',
                 'Battery alerts to owner (v1.1)',
                 'AES-256 + RSA Secure Boot'] },
            { v:'V2 · Month 8', c:C.gold, s:'In Design',
              i:['eSIM — no physical SIM needed',
                 'NB-IoT — ₹5–15/mo (vs ₹39/mo now)',
                 'Location pull by contacts (MQTT)',
                 'Fall detection · Flutter app'] },
            { v:'V3 · Year 2+', c:C.g, s:'Roadmap',
              i:['Vehicle crash auto-alert integration',
                 'AI anomaly detection (stillness = alert)',
                 'Starlink Direct-to-Cell (India 2027?)',
                 'Custom ASIC · B2B platform API'] },
          ].map((ph,i) => (
            <div key={i} style={{ display:'grid', gridTemplateColumns:'85px 1fr',
              background:C.card, border:`1px solid ${ph.c}25`,
              borderRadius:12, overflow:'hidden', marginBottom:8,
              animation:`slideRight 0.4s ease ${i*120}ms both` }}>
              <div style={{ background:`${ph.c}15`, borderRight:`1px solid ${ph.c}25`,
                padding:'10px 8px', display:'flex', flexDirection:'column',
                justifyContent:'center', alignItems:'center', textAlign:'center', gap:4 }}>
                <Tag c={ph.c}>{ph.v}</Tag>
                <div style={{ fontSize:9, color:ph.c, marginTop:2 }}>{ph.s}</div>
              </div>
              <div style={{ padding:'8px 11px',
                display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2px 10px' }}>
                {ph.i.map((item,j) => (
                  <div key={j} style={{ display:'flex', gap:5, alignItems:'flex-start' }}>
                    <div style={{ width:4, height:4, borderRadius:'50%', background:ph.c,
                      marginTop:4, flexShrink:0 }} />
                    <span style={{ fontSize:10, color:'#94A3B8', lineHeight:1.4 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div style={{ padding:'8px 11px', borderRadius:9,
            background:`${C.b}08`, border:`1px solid ${C.b}25` }}>
            <div style={{ fontSize:10, fontWeight:700, color:C.b, marginBottom:3 }}>
              Communication evolution</div>
            <div style={{ fontSize:10, color:'#94A3B8', lineHeight:1.5 }}>
              V1: Jio 4G SIM ₹39/mo · V2: NB-IoT ₹5–15/mo + eSIM auto-switch ·
              V3: Starlink Direct-to-Cell (no dead zones anywhere on earth)</div>
          </div>
        </div>
      </div>
    </div>
  )

  if (id === 'biz') return (
    <div>
      <Hdr tag="Slide 7 of 7" title="Business Model & Team" c={C.pur}
        sub="Hardware-first with recurring revenue. High margins at scale. Lean founding team." />
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.06em', marginBottom:7 }}>Unit economics</div>
          {[
            { l:'POC cost (1 unit)',         v:'₹3,024',    n:'All 15 components hand-assembled', c:C.bdr },
            { l:'Production at 1,000+ units',v:'₹1,100–1,400',n:'BOM optimisation + PCB scale', c:C.bdr },
            { l:'Production at 10,000+ units',v:'₹800–1,000',n:'JLCPCB SMT + bulk BOM',        c:C.bdr },
            { l:'Target retail price',       v:'₹1,999',    n:'D2C launch · introductory',     c:C.r },
            { l:'Gross margin at 10k+ units',v:'~55–60%',   n:'₹1,199 gross per device',       c:C.g },
          ].map((row,i) => (
            <div key={i} style={{ display:'flex', justifyContent:'space-between',
              alignItems:'flex-start', padding:'6px 9px', borderRadius:8,
              background:i%2===0?C.card:'transparent', marginBottom:3 }}>
              <div>
                <div style={{ fontSize:11.5, color:'#CBD5E1' }}>{row.l}</div>
                <div style={{ fontSize:9.5, color:'#475569' }}>{row.n}</div>
              </div>
              <div style={{ fontSize:13, fontWeight:800,
                color:row.c===C.g?C.g:row.c===C.r?C.r:'#fff',
                flexShrink:0, marginLeft:10 }}>{row.v}</div>
            </div>
          ))}
          <div style={{ marginTop:8 }}>
            <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
              letterSpacing:'0.06em', marginBottom:6 }}>Revenue streams</div>
            {[
              [C.r,   'Hardware sales',    '₹1,999/unit · D2C + B2B bulk orders'],
              [C.g,   'SIM / NB-IoT data', '₹5–39/mo · user pays Jio directly'],
              [C.gold,'24/7 Monitoring',   '₹99/mo optional · V2 feature'],
              [C.b,   'B2B white-label',   '₹800–1,200/unit · schools, hospitals'],
              [C.pur, 'API platform',      'Revenue share · V3+ third-party apps'],
            ].map(([col,t,v]) => (
              <div key={t} style={{ display:'flex', gap:8, alignItems:'center',
                padding:'5px 0', borderBottom:`1px solid ${C.bdr}` }}>
                <div style={{ width:5, height:5, borderRadius:'50%', background:col, flexShrink:0 }} />
                <span style={{ fontSize:11, fontWeight:700, color:'#fff', width:125 }}>{t}</span>
                <span style={{ fontSize:11, color:'#94A3B8' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize:10, fontWeight:700, color:'#64748B', textTransform:'uppercase',
            letterSpacing:'0.06em', marginBottom:7 }}>3-year projections</div>
          {[
            { yr:'Year 1', c:C.b,   u:'5,000 units',   r:'₹99.9L',  g:'₹35L',   n:'D2C launch · BIS cert · break-even approaching' },
            { yr:'Year 2', c:C.gold,u:'30,000 units',  r:'₹5.99 Cr',g:'₹2.4 Cr',n:'B2B push · Flutter app · break-even Q2' },
            { yr:'Year 3', c:C.g,   u:'1,00,000 units',r:'₹19.99 Cr',g:'₹9 Cr', n:'Pan-India · OEM licensing · Series A ready' },
          ].map((yr,i) => (
            <div key={i} style={{ background:C.card, border:`1px solid ${yr.c}25`,
              borderRadius:12, padding:'10px 13px', marginBottom:7,
              animation:`popIn 0.4s ease ${i*110}ms both` }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                <Tag c={yr.c}>{yr.yr}</Tag>
                <span style={{ fontSize:10, color:'#64748B' }}>{yr.u}</span>
              </div>
              <div style={{ display:'flex', gap:14, marginBottom:4 }}>
                <div>
                  <div style={{ fontSize:20, fontWeight:900, color:yr.c,
                    fontFamily:'Georgia,serif' }}>{yr.r}</div>
                  <div style={{ fontSize:9, color:'#64748B' }}>Revenue</div>
                </div>
                <div>
                  <div style={{ fontSize:20, fontWeight:900, color:C.g,
                    fontFamily:'Georgia,serif' }}>{yr.g}</div>
                  <div style={{ fontSize:9, color:'#64748B' }}>Gross profit</div>
                </div>
              </div>
              <div style={{ fontSize:10, color:yr.c, fontStyle:'italic' }}>{yr.n}</div>
            </div>
          ))}
          <div style={{ padding:'12px 14px', borderRadius:12,
            background:`${C.r}08`, border:`1px solid ${C.r}25` }}>
            <div style={{ fontSize:10, fontWeight:700, color:'#64748B',
              textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:8 }}>Team</div>
            <div style={{ display:'flex', gap:10, alignItems:'center' }}>
              <div style={{ width:42, height:42, borderRadius:'50%',
                background:`${C.r}20`, border:`2px solid ${C.r}40`,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:14, fontWeight:800, color:C.r, flexShrink:0 }}>CK</div>
              <div>
                <div style={{ fontSize:13, fontWeight:800, color:'#fff' }}>
                  S V N Charanakar Yandrapragada</div>
                <div style={{ fontSize:10, color:C.r, marginBottom:2 }}>Idea by · Built entire system from scratch</div>
                <div style={{ fontSize:10, color:'#94A3B8' }}>
                  Firmware · Backend · Hardware design · Documentation</div>
                <div style={{ fontSize:10, color:'#64748B', marginTop:1 }}>contact@mbutton.in</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (id === 'closing') return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', height:'100%', textAlign:'center' }}>
      <div style={{ animation:'fadeUp 0.6s ease 0.1s both' }}>
        <div style={{ width:58, height:58, borderRadius:'50%', margin:'0 auto 18px',
          background:`${C.g}15`, border:`2px solid ${C.g}40`,
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          <CheckCircle2 size={26} color={C.g} />
        </div>
        <h1 style={{ fontSize:'clamp(34px,5.5vw,62px)', fontWeight:900, color:'#fff',
          fontFamily:'Georgia,serif', letterSpacing:'-3px', margin:'0 0 8px' }}>One Goal.</h1>
        <h2 style={{ fontSize:'clamp(22px,3.8vw,42px)', fontWeight:900, color:C.r,
          fontFamily:'Georgia,serif', letterSpacing:'-1.5px', margin:'0 0 14px' }}>
          Keep Everyone Safe.</h2>
        <div style={{ width:44, height:2, background:C.r, margin:'0 auto 14px' }} />
        <p style={{ fontSize:12.5, color:'#94A3B8', maxWidth:520,
          margin:'0 auto 22px', lineHeight:1.6 }}>
          M-Button is not a concept. It is a working device with a live backend, proven battery life,
          production firmware, and a clear path to 1,00,000 users.
          The technology works. The problem is real. The market is massive.</p>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:7,
          maxWidth:520, margin:'0 auto 22px' }}>
          {[
            [C.g,  'POC tested live',   'March 2026 end-to-end confirmed'],
            [C.g,  '9.5 days battery', 'Mathematically proven at 8.81mA'],
            [C.g,  'Backend live',     'Railway + MongoDB + Twilio'],
            [C.r,  'IP67 + IK06',      'Ruggedised for real daily life'],
            [C.b,  'AES-256 secure',   '7-layer anti-clone protection'],
            [C.gold,'₹1,999 retail',  'Accessible to all of India'],
          ].map(([col,k,v]) => (
            <div key={k} style={{ background:C.card, border:`1px solid ${col}25`,
              borderRadius:10, padding:'8px 11px', textAlign:'left' }}>
              <div style={{ fontSize:10, fontWeight:700, color:col,
                textTransform:'uppercase', letterSpacing:'0.05em', marginBottom:2 }}>{k}</div>
              <div style={{ fontSize:10.5, color:'#CBD5E1' }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', gap:9, justifyContent:'center', flexWrap:'wrap' }}>
          {[['Idea by','S V N Charanakar Yandrapragada'],
            ['Email','contact@mbutton.in'],['Date','March 2026']
          ].map(([l,v]) => (
            <div key={l} style={{ padding:'6px 13px', borderRadius:99,
              background:C.card, border:`1px solid ${C.bdr}` }}>
              <div style={{ fontSize:9, color:'#475569', textTransform:'uppercase',
                letterSpacing:'0.08em' }}>{l}</div>
              <div style={{ fontSize:12, fontWeight:700, color:'#fff' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return null
}

// ── AI ASSISTANT ─────────────────────────────────────────────────────
const AI = memo(({ open, onClose }) => {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [msgs, setMsgs] = useState([{ role:'ai', text:'Hi! I am the M-Button AI. Ask me anything about the problem we solve, our technology, market opportunity, smart features, roadmap, or business model.' }])
  const endRef = useRef(null)
  useEffect(() => { endRef.current?.scrollIntoView({ behavior:'smooth' }) }, [msgs])

  const send = async () => {
    if (!input.trim() || loading) return
    const q = input.trim(); setInput('')
    setMsgs(p => [...p, { role:'user', text:q }])
    setLoading(true)
    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=', {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ contents:[{ parts:[{ text:`You are the M-Button AI product expert. Answer questions about this emergency safety device concisely and accurately.

KEY FACTS: ESP32-WROOM-32 + SIM7600G-H + 2500mAh Li-Po. IP67+IK06. 9.5 days battery (8.81mA avg). < 20s button to WhatsApp. 3x retry + NVS flash. GPS + cell ID fallback. AES-256 + RSA Secure Boot + eFuse security. Battery WhatsApp alerts to owner at 100%/50%/25%/10%/dead (v1.1). Location pull by contacts via SMS/MQTT (V2). NB-IoT Rs5-15/mo planned. eSIM for V2. TAM Rs42000 Cr. SAM Rs8400 Cr. Rs1999 retail. Rs3024 POC cost. 55-60% margin at 10k units. V2: eSIM+NB-IoT+fall detection+app. V3: vehicle crash+AI+satellite+ASIC. Use cases: personal bags, EVs, schools, hospitals, farmers, elderly. Idea by S V N Charanakar Yandrapragada.

Question: ${q}` }] }] })
      })
      const d = await res.json()
      setMsgs(p => [...p, { role:'ai', text: d?.candidates?.[0]?.content?.parts?.[0]?.text || 'Contact: contact@mbutton.in' }])
    } catch {
      setMsgs(p => [...p, { role:'ai', text:'Connection issue — try again.' }])
    }
    setLoading(false)
  }

  return (
    <div style={{ position:'fixed', top:0, right:0, height:'100%', width:330,
      background:'rgba(10,14,26,0.97)', backdropFilter:'blur(20px)',
      borderLeft:`1px solid ${C.bdr}`, zIndex:100,
      display:'flex', flexDirection:'column',
      transform:open?'translateX(0)':'translateX(100%)',
      transition:'transform 0.4s cubic-bezier(0.16,1,0.3,1)' }}>
      <div style={{ padding:'13px 16px', borderBottom:`1px solid ${C.bdr}`,
        display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ display:'flex', gap:9, alignItems:'center' }}>
          <div style={{ width:34, height:34, borderRadius:9, background:`${C.r}20`,
            border:`1px solid ${C.r}40`, display:'flex', alignItems:'center',
            justifyContent:'center' }}><Sparkles size={16} color={C.r} /></div>
          <div>
            <div style={{ fontSize:13, fontWeight:700, color:'#fff' }}>M-Button AI</div>
            <div style={{ fontSize:10, color:'#64748B' }}>Ask anything about the project</div>
          </div>
        </div>
        <button onClick={onClose} style={{ background:'none', border:'none',
          color:'#64748B', cursor:'pointer' }}><X size={17}/></button>
      </div>
      <div style={{ flex:1, overflowY:'auto', padding:13, display:'flex',
        flexDirection:'column', gap:8 }}>
        {msgs.map((m,i) => (
          <div key={i} style={{ display:'flex', justifyContent:m.role==='user'?'flex-end':'flex-start' }}>
            <div style={{ maxWidth:'86%', padding:'9px 12px', fontSize:12.5, lineHeight:1.5,
              borderRadius:m.role==='user'?'12px 12px 2px 12px':'12px 12px 12px 2px',
              background:m.role==='user'?C.r:C.card,
              border:m.role==='ai'?`1px solid ${C.bdr}`:'none', color:'#E2E8F0' }}>{m.text}</div>
          </div>
        ))}
        {loading && (
          <div style={{ display:'flex', gap:4, padding:'10px 12px', background:C.card,
            border:`1px solid ${C.bdr}`, borderRadius:'12px 12px 12px 2px', width:'fit-content' }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width:6, height:6, borderRadius:'50%', background:C.r,
                animation:`bounce 1.4s ease ${i*0.16}s infinite` }}/>
            ))}
          </div>
        )}
        <div ref={endRef}/>
      </div>
      <div style={{ padding:10, borderTop:`1px solid ${C.bdr}`, display:'flex', gap:6 }}>
        <input value={input} onChange={e=>setInput(e.target.value)}
          onKeyDown={e=>e.key==='Enter'&&send()}
          placeholder="Ask about tech, market, features..."
          disabled={loading}
          style={{ flex:1, background:C.card, border:`1px solid ${C.bdr}`,
            borderRadius:99, padding:'8px 14px', fontSize:12, color:'#fff', outline:'none' }}/>
        <button onClick={send} disabled={loading||!input.trim()} style={{
          width:34, height:34, borderRadius:'50%', background:C.r, border:'none',
          cursor:'pointer', opacity:loading||!input.trim()?0.4:1,
          display:'flex', alignItems:'center', justifyContent:'center' }}>
          <Send size={14} color="#fff"/>
        </button>
      </div>
    </div>
  )
})

// ── MAIN EXPORT ──────────────────────────────────────────────────────
export default function MasterDeck({ onBack }) {
  const [slide, setSlide] = useState(0)
  const [ai, setAi] = useState(false)
  const total = SLIDES.length
  const next = useCallback(() => setSlide(s => Math.min(s+1,total-1)), [total])
  const prev = useCallback(() => setSlide(s => Math.max(s-1,0)), [])

  useEffect(() => {
    const fit = () => {
      const el = document.getElementById('mdroot')
      if (!el) return
      const sc = Math.min(window.innerWidth/1280, window.innerHeight/720, 1)
      el.style.transform = `scale(${sc})`
    }
    fit(); window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  useEffect(() => {
    const fn = e => {
      if (e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA') return
      if (e.key==='ArrowRight'||e.key==='ArrowDown') next()
      if (e.key==='ArrowLeft'||e.key==='ArrowUp') prev()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [next, prev])

  return (
    <>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;600;700;800;900&display=swap"/>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        body{background:${C.dark};font-family:'DM Sans',system-ui,sans-serif;color:#fff;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideRight{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}}
        @keyframes popIn{0%{opacity:0;transform:scale(0.88)}70%{transform:scale(1.02)}100%{opacity:1;transform:scale(1)}}
        @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(232,35,42,0.4)}50%{box-shadow:0 0 0 14px rgba(232,35,42,0)}}
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
        @keyframes drift{0%{transform:translate(0,0)}50%{transform:translate(25px,-45px)}100%{transform:translate(0,0)}}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.08);border-radius:2px}
        input::placeholder{color:#475569}
      `}</style>
      <div style={{ position:'fixed', inset:0, overflow:'hidden', pointerEvents:'none', zIndex:0 }}>
        <div style={{ position:'absolute', top:'-20%', left:'-10%', width:'50%', height:'50%',
          background:'rgba(232,35,42,0.08)', filter:'blur(120px)', borderRadius:'50%',
          animation:'drift 22s ease-in-out infinite' }}/>
        <div style={{ position:'absolute', bottom:'-20%', right:'-10%', width:'45%', height:'45%',
          background:'rgba(59,130,246,0.07)', filter:'blur(120px)', borderRadius:'50%',
          animation:'drift 28s ease-in-out infinite reverse' }}/>
      </div>
      {onBack && (
        <button onClick={onBack} style={{ position:'fixed', top:16, left:16, zIndex:300,
          padding:'7px 14px', borderRadius:99, fontSize:12, fontWeight:700,
          background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
          color:'#94A3B8', cursor:'pointer' }}>← Decks</button>
      )}
      <div id="mdroot" style={{ transformOrigin:'top center', position:'relative', zIndex:1,
        minHeight:'100vh', display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center',
        padding:'20px 20px 80px', paddingRight:ai?350:20,
        transition:'padding-right 0.4s ease' }}>
        <div style={{ width:'100%', maxWidth:980, background:'rgba(13,27,42,0.88)',
          backdropFilter:'blur(24px)', border:`1px solid ${C.bdr}`,
          borderRadius:28, overflow:'hidden',
          boxShadow:'0 28px 72px rgba(0,0,0,0.6)', minHeight:560 }}>
          <div style={{ height:3, background:'rgba(255,255,255,0.05)', display:'flex' }}>
            {SLIDES.map((_,i) => (
              <div key={i} style={{ flex:1, background:i<=slide?C.r:'transparent',
                transition:'background 0.3s' }}/>
            ))}
          </div>
          <div style={{ padding:'13px 24px', display:'flex', alignItems:'center',
            justifyContent:'space-between', borderBottom:`1px solid ${C.bdr}` }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <Shield size={18} color={C.r}/>
              <span style={{ fontWeight:900, fontSize:15, letterSpacing:'-0.5px', color:'#fff' }}>M-BUTTON</span>
              <span style={{ fontSize:11, color:'#334155' }}>·</span>
              <span style={{ fontSize:11, color:'#94A3B8' }}>{LABELS[slide]}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:9 }}>
              <span style={{ fontSize:10, color:'#475569', fontFamily:'monospace' }}>
                {String(slide+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</span>
              <button onClick={()=>window.print()} style={{ padding:'5px 10px', borderRadius:99,
                background:C.card, border:`1px solid ${C.bdr}`, color:'#94A3B8',
                cursor:'pointer', fontSize:10, display:'flex', alignItems:'center', gap:4 }}>
                <Download size={11}/> Export</button>
            </div>
          </div>
          <div key={slide} style={{ padding:'22px 28px', minHeight:480 }}>
            <Slide id={SLIDES[slide].id}/>
          </div>
        </div>
        <div style={{ position:'fixed', bottom:0, left:0, right:ai?330:0,
          padding:'10px 0', display:'flex', alignItems:'center',
          justifyContent:'center', gap:11,
          background:'linear-gradient(to top,rgba(10,14,26,0.96) 60%,transparent)',
          zIndex:50, transition:'right 0.4s ease' }}>
          <button onClick={prev} disabled={slide===0} style={{ width:36, height:36,
            borderRadius:'50%', background:C.card, border:`1px solid ${C.bdr}`,
            color:slide===0?'#334155':'#fff', cursor:slide===0?'not-allowed':'pointer',
            display:'flex', alignItems:'center', justifyContent:'center' }}>
            <ArrowLeft size={14}/></button>
          <div style={{ display:'flex', gap:4.5, alignItems:'center' }}>
            {SLIDES.map((_,i) => (
              <button key={i} onClick={()=>setSlide(i)} style={{ height:6, borderRadius:99,
                cursor:'pointer', border:'none',
                background:i===slide?C.r:'rgba(255,255,255,0.12)',
                width:i===slide?22:6, transition:'all 0.3s ease',
                boxShadow:i===slide?`0 0 8px ${C.r}80`:'none' }}/>
            ))}
          </div>
          <button onClick={next} disabled={slide===total-1} style={{ padding:'8px 17px',
            borderRadius:99, background:slide===total-1?C.card:C.r,
            border:`1px solid ${slide===total-1?C.bdr:'transparent'}`,
            color:'#fff', cursor:slide===total-1?'not-allowed':'pointer',
            fontSize:12, fontWeight:700, display:'flex', alignItems:'center', gap:5,
            boxShadow:slide<total-1?`0 0 18px ${C.r}40`:'none' }}>
            {slide===total-1?'Restart':'Next'}<ArrowRight size={13}/></button>
        </div>
      </div>
      <button onClick={()=>setAi(o=>!o)} style={{ position:'fixed', bottom:22, right:22,
        zIndex:200, width:50, height:50, borderRadius:'50%', border:'none',
        background:ai?'#1E293B':`linear-gradient(135deg,${C.r},#FF6B35)`,
        color:'#fff', cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow:ai?'none':`0 6px 22px ${C.r}50`, transition:'all 0.3s' }}>
        {ai?<X size={21}/>:<Sparkles size={21}/>}
      </button>
      <AI open={ai} onClose={()=>setAi(false)}/>
    </>
  )
}