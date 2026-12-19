import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode, Ref } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router'
import { parcelService, activityService } from './firebase/firestore'
import type { Parcel } from './firebase/types'

const icons = {
  today: 'M3 10l9-7 9 7v10H3zm6 10v-7h6v7',
  box: 'M12 22 3 17V7l9-5 9 5v10l-9 5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
  scan: 'M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5M7 12h10',
  settings: 'M4 7h16M4 17h16M8 5v4m8 6v4',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  down: 'm6 9 6 6 6-6', right: 'm9 6 6 6-6 6', arrow: 'M4 12h15m-6-6 6 6-6 6',
  plus: 'M12 5v14M5 12h14', check: 'm5 12 4 4L19 6', close: 'm6 6 12 12M18 6 6 18',
  clock: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-10-5v5l3 2',
  search: 'M16 16l5 5m-3-10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  wallet: 'M20 8V5H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V7m18 6h-5v4h5',
  logout: 'M11 4H4v16h7m-1-8h11m-4-4 4 4-4 4',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10h.01',
}
type IconName = keyof typeof icons
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d={icons[name]}/></svg>
}

// TODO: Replace with API calls to fetch real branch data
const branches = [
  { name: 'Ikeja Hub', address: '18 Allen Avenue, Ikeja' },
  { name: 'Lekki Hub', address: '24 Admiralty Way, Lekki' },
  { name: 'Yaba Station', address: '12 Herbert Macaulay Way, Yaba' },
] as const
const roles = {
  counter: { label: 'Counter officer', name: 'Amina Yusuf', initials: 'AY' },
  manager: { label: 'Branch manager', name: 'Daniel Okon', initials: 'DO' },
}
type Branch = typeof branches[number]['name']
type Role = keyof typeof roles
type Parcel = {
  code: string; name: string; shelf: string; branch: Branch; fee: number
  paid: boolean; received: number; collected?: number; operator?: string
}
type Activity = { parcel: Parcel; title: string; actor: string; time: number; icon: IconName }
type Filter = 'all' | 'ready' | 'hold' | 'collected'
const filters: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' }, { key: 'ready', label: 'Ready' },
  { key: 'hold', label: 'On hold' }, { key: 'collected', label: 'Collected' },
]
const tabs: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Today', icon: 'today' }, { to: '/parcels', label: 'Parcels', icon: 'box' },
  { to: '/pickup', label: 'Pickup', icon: 'scan' }, { to: '/settings', label: 'Settings', icon: 'settings' },
]
const hour = 3_600_000
const day = 24 * hour
const timezone = 'Africa/Lagos'
const todayKey = (time: number) => new Intl.DateTimeFormat('en-NG', { timeZone: timezone, dateStyle: 'short' }).format(time)
const longDate = (time: number) => new Intl.DateTimeFormat('en-NG', { timeZone: timezone, weekday: 'long', month: 'long', day: 'numeric' }).format(time)
const stamp = (time: number) => new Intl.DateTimeFormat('en-NG', { timeZone: timezone, dateStyle: 'medium', timeStyle: 'short' }).format(time)
const money = (value: number) => `₦${value.toLocaleString('en-NG')}`
const normalizeCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, '')
const stateOf = (p: Parcel) => p.collected ? 'collected' : p.paid ? 'ready' : 'hold'
const statusText = { collected: 'Collected', ready: 'Ready', hold: 'Payment due' }

const card = 'rounded-2xl border border-line bg-white shadow-[0_1px_2px_#132d1908]'
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-action px-4 font-bold text-white hover:bg-pine disabled:cursor-not-allowed disabled:bg-[#dfe8e0] disabled:text-[#4e6558]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-3.5 font-semibold text-ink hover:bg-mint'
const field = 'min-h-12 w-full rounded-xl border border-[#bacbbe] bg-white px-3 text-base text-ink placeholder:text-quiet'
const textLink = 'inline-flex min-h-11 items-center gap-1 rounded-lg px-1 font-bold text-action hover:underline'

function Mark() {
  return <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-pine text-lime">
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d="M5.5 4v16m13-16v16M5.5 8.5h7l-2-2m2 2-2 2m8 5h-7l2-2m-2 2 2 2"/></svg>
  </span>
}
function Brand() {
  return <span className="flex items-center gap-2"><Mark/><span className="font-display text-[25px] leading-none font-extrabold tracking-[-.065em]">H2H</span></span>
}
function Heading({ title, description, aside }: { title: string; description: string; aside?: ReactNode }) {
  return <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
    <div><h1 className="text-[34px] leading-[1.13] font-extrabold tracking-[-.055em]">{title}</h1><p className="mt-2 text-quiet">{description}</p></div>
    {aside}
  </div>
}
function Status({ parcel }: { parcel: Parcel }) {
  const state = stateOf(parcel)
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${state === 'hold' ? 'bg-hold text-hold-ink' : state === 'collected' ? 'bg-[#edf0ec] text-quiet' : 'bg-mint text-action'}`}><span className="size-1.5 rounded-full bg-current"/>{statusText[state]}</span>
}
function ParcelRows({ parcels, onOpen, empty }: { parcels: Parcel[]; onOpen: (parcel: Parcel) => void; empty: string }) {
  if (!parcels.length) return <div className={card+' p-5 text-quiet'}>{empty}</div>
  return <ul className={card+' divide-y divide-line'}>
    {parcels.map(parcel => <li key={parcel.code}><button className="flex min-h-[70px] w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left hover:bg-desk min-[380px]:px-3.5" onClick={()=>onOpen(parcel)} aria-haspopup="dialog">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-action"><Icon name="box" size={18}/></span>
      <span className="min-w-0 flex-1"><strong className="block break-words">{parcel.name}</strong><span className="mt-0.5 block break-words text-quiet"><span className="whitespace-nowrap">{parcel.code}</span> · {parcel.shelf}</span></span>
      <Status parcel={parcel}/><span className="hidden text-quiet min-[360px]:block"><Icon name="right" size={15}/></span>
    </button></li>)}
  </ul>
}
function ParcelFacts({ parcel }: { parcel: Parcel }) {
  const fields = [
    ['Recipient', parcel.name], ['Shelf', parcel.shelf], ['Branch', parcel.branch],
    ['Pickup fee', parcel.fee ? `${money(parcel.fee)} · ${parcel.paid ? 'paid' : 'due'}` : 'No fee'],
    ...(parcel.collected ? [['Collected', stamp(parcel.collected)], ['Released by', parcel.operator ?? '—']] : [['Received', stamp(parcel.received)]]),
  ]
  return <><div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-desk px-3 py-2.5"><strong className="font-display text-lg font-extrabold">{parcel.code}</strong><Status parcel={parcel}/></div>
    <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3">{fields.map(([label,value])=><div className="min-w-0" key={label}><dt className="text-quiet">{label}</dt><dd className="mt-0.5 font-semibold break-words">{value}</dd></div>)}</dl>
  </>
}
function ParcelArt() {
  return <svg aria-hidden="true" viewBox="0 0 160 160" className="pointer-events-none absolute -right-3 bottom-0 h-full w-[46%]" fill="none">
    <g stroke="#8ac49a" opacity=".24"><circle cx="101" cy="86" r="43"/><circle cx="101" cy="86" r="58"/><circle cx="101" cy="86" r="73"/><path d="M101 10v145M24 86h130" strokeDasharray="3 5"/></g>
    <g stroke="#d9f49e" strokeWidth="1.4" strokeLinejoin="round">
      <path d="m101 46 34 19v39l-34 20-34-20V65z" fill="#246048"/><path d="m67 65 34 20 34-20m-34 20v39M84 56l34 20v14" />
      <path d="m75 95 16 9m-16-3 11 6" opacity=".75"/>
      <path d="M68 39H55v13m78-13h13v13M55 116v13h13m78-13v13h-13" strokeLinecap="round"/>
    </g>
    <circle cx="53" cy="87" r="2.5" fill="#d9f49e"/><circle cx="138" cy="117" r="2" fill="#d9f49e"/>
  </svg>
}
function Sheet({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const dialog = ref.current
    const opener = document.activeElement
    dialog?.showModal()
    return ()=>{dialog?.close(); if (opener instanceof HTMLElement && opener.isConnected) opener.focus()}
  },[])
  return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();close()}} className="inset-x-0 top-auto bottom-0 mx-auto max-h-[88dvh] w-full max-w-[440px] rounded-t-[24px] bg-white p-0 pb-[env(safe-area-inset-bottom)] text-sm text-ink backdrop:bg-[#10281d]/55">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-2"><h2 className="text-xl font-extrabold">{title}</h2><button onClick={close} aria-label="Close" autoFocus className={secondary+' size-11 px-0'}><Icon name="close"/></button></div>
    <div className="p-5">{children}</div>
  </dialog>
}

function Today({ parcels, onOpen, receive }: { parcels: Parcel[]; onOpen: (parcel: Parcel) => void; receive: () => void }) {
  const now = Date.now()
  const ready = parcels.filter(p=>stateOf(p)==='ready')
  const hold = parcels.filter(p=>stateOf(p)==='hold')
  const done = parcels.filter(p=>p.collected && todayKey(p.collected)===todayKey(now))
  const stats = [
    { label: 'Ready now', value: ready.length, filter: 'ready', icon: 'box' },
    { label: 'On hold', value: hold.length, filter: 'hold', icon: 'clock' },
    { label: 'Collected today', value: done.length, filter: 'collected&when=today', icon: 'check' },
  ] as const
  return <>
    <Heading title="Pickup desk" description={longDate(now)} aside={<button className={secondary} aria-haspopup="dialog" onClick={receive}><Icon name="plus" size={18}/> Receive</button>}/>
    <section className="relative isolate overflow-hidden rounded-[20px] bg-pine px-4 py-4.5 text-white min-[380px]:px-5">
      <ParcelArt/>
      <div className="relative max-w-[64%]">
        <h2 className="text-[23px] leading-tight font-extrabold tracking-tight">Verify a pickup</h2>
        <p className="mt-1.5 text-[#e0eee3]">Check the collection code before releasing a parcel.</p>
        <Link to="/pickup" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-lime px-3 font-bold text-pine hover:bg-white"><Icon name="scan" size={17}/> Verify code</Link>
      </div>
    </section>
    <section aria-label="Counter summary" className={card+' grid grid-cols-3 divide-x divide-line'}>
      {stats.map(({label,value,filter,icon})=><Link key={label} to={`/parcels?status=${filter}`} className="min-w-0 rounded-xl px-2.5 py-3 hover:bg-mint min-[380px]:px-3.5"><span className={`mb-1.5 grid size-7 place-items-center rounded-md ${filter==='hold'?'bg-hold text-hold-ink':'bg-mint text-action'}`}><Icon name={icon} size={16}/></span><span className="block font-display text-[25px] leading-none font-extrabold tabular-nums">{value}</span><span className="mt-1 block leading-tight text-quiet">{label}</span></Link>)}
    </section>
    {hold.length > 0 && <section>
      <h2 className="mb-2 text-lg font-extrabold tracking-tight">Needs attention</h2>
      <Link to="/parcels?status=hold" className="flex min-h-[62px] items-center gap-3 rounded-xl border border-[#eadcbf] bg-[#fffaef] px-3 py-2.5 text-hold-ink hover:bg-hold"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-hold"><Icon name="wallet" size={18}/></span><span className="min-w-0 flex-1"><strong className="block">Awaiting payment</strong><span>{hold.length} {hold.length===1?'parcel':'parcels'} can't be released yet</span></span><Icon name="right" size={17}/></Link>
    </section>}
    <section>
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-extrabold tracking-tight">Ready for pickup</h2><Link to="/parcels?status=ready" className={textLink}>View queue <Icon name="arrow" size={16}/></Link></div>
      <ParcelRows parcels={ready.slice(0,3)} onOpen={onOpen} empty="No parcels are ready for pickup."/>
    </section>
  </>
}

function Directory({ parcels, onOpen, receive }: { parcels: Parcel[]; onOpen: (parcel: Parcel) => void; receive: () => void }) {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const filter = filters.find(f=>f.key===params.get('status'))?.key ?? 'all'
  const onlyToday = filter==='collected' && params.get('when')==='today'
  const q = query.trim().toLowerCase()
  const visible = parcels.filter(p=>(filter==='all' || stateOf(p)===filter) &&
    (!onlyToday || (p.collected && todayKey(p.collected)===todayKey(Date.now()))) &&
    (!q || `${p.name} ${p.code} ${p.shelf}`.toLowerCase().includes(q) ||
      (normalizeCode(q).length > 0 && normalizeCode(p.code).includes(normalizeCode(q)))))
  return <>
    <Heading title="Parcels" description="Find stock at this branch." aside={<button className={secondary} aria-haspopup="dialog" onClick={receive}><Icon name="plus" size={18}/> Receive</button>}/>
    <div className="space-y-3">
      <label className="flex min-h-12 items-center gap-2.5 rounded-xl border border-[#bacbbe] bg-white px-3 text-quiet"><Icon name="search" size={18}/><input aria-label="Search by name, code, or shelf" className="w-full min-w-0 rounded text-base text-ink placeholder:text-quiet" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, code, or shelf"/></label>
      <div className="flex flex-wrap gap-1.5" aria-label="Parcel status">{filters.map(({key,label})=><button className={`min-h-11 rounded-xl border px-2.5 font-semibold min-[380px]:px-3 ${key===filter?'border-action bg-mint text-action':'border-line bg-white text-quiet hover:bg-desk'}`} key={key} aria-pressed={filter===key} onClick={()=>setParams(key==='all'?{}:{status:key})}>{label}</button>)}</div>
    </div>
    <p aria-live="polite" className="text-quiet">{visible.length} {visible.length===1?'parcel':'parcels'}{onlyToday?' collected today':''}</p>
    <ParcelRows parcels={visible} onOpen={onOpen} empty="No parcels match this search or status."/>
  </>
}

function Pickup({ parcels, recent, onRelease, onPayment, role }: { parcels: Parcel[]; recent?: string; onRelease: (p: Parcel) => void; onPayment: (p: Parcel) => void; role: Role }) {
  const [code, setCode] = useState('')
  const [verified, setVerified] = useState('')
  const [checked, setChecked] = useState(false)
  const [receipt, setReceipt] = useState('')
  const result = verified ? parcels.find(p=>normalizeCode(p.code)===verified) : undefined
  const sampleParcel = parcels.find(p=>stateOf(p)==='ready')
  const codeInput = useRef<HTMLInputElement>(null)
  const clear = () => {setCode('');setVerified('');setChecked(false);setReceipt('');codeInput.current?.focus()}
  return <>
    <Heading title="Verify pickup" description="Ask the recipient for their collection code."/>
    <form className={card+' space-y-3 p-4'} onSubmit={e=>{e.preventDefault();setVerified(normalizeCode(code) || '?');setChecked(false);setReceipt('')}}>
      <label className="block font-semibold">Collection code<input ref={codeInput} className={field+' mt-1.5 uppercase placeholder:normal-case'} value={code} onChange={e=>{setCode(e.target.value);setVerified('');setChecked(false);setReceipt('')}} autoComplete="off" autoCapitalize="characters" required maxLength={32} placeholder="e.g. H2H-4108"/></label>
      <button className={primary+' w-full'}><Icon name="scan" size={19}/> Verify code</button>
      {sampleParcel && <button type="button" className={textLink} onClick={()=>{setCode(sampleParcel.code);setVerified('');setChecked(false);setReceipt('');codeInput.current?.focus()}}>Use a sample code <Icon name="arrow" size={16}/></button>}
      {recent && !verified && <p className="text-quiet">Selected parcel: <strong>{recent}</strong>. Enter the code supplied by the recipient.</p>}
    </form>
    {verified && !result && <p role="status" className="rounded-xl bg-hold p-4 text-hold-ink">Code not found at this branch. Check the code or confirm the pickup location.</p>}
    {result && <section className={card+' space-y-4 p-4'} aria-label={receipt===result.code?'Handover receipt':'Verified parcel'}>
      <h2 className="flex items-center gap-2 text-lg font-extrabold">{receipt===result.code?<><Icon name="check" size={19}/> Handover recorded</>:'Parcel found'}</h2>
      <ParcelFacts parcel={result}/>
      {result.collected ? <><p role="status" className="rounded-xl bg-mint p-3 text-action">{receipt===result.code?'Collection is recorded in this demo session.':'Already collected. Do not release this parcel again.'}</p><button className={secondary+' w-full'} onClick={clear}>Verify another pickup <Icon name="arrow" size={18}/></button></> :
        !result.paid ? <div className="space-y-3"><p className="rounded-xl bg-hold p-3 text-hold-ink">Payment hold. {role==='manager'?'Record the transfer before release.':'Ask a branch manager to confirm payment.'}</p>{role==='manager' && <button className={secondary} onClick={()=>onPayment(result)}><Icon name="wallet" size={18}/> Simulate transfer received</button>}</div> :
        <>
          <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line px-3 py-2"><input type="checkbox" checked={checked} onChange={e=>setChecked(e.target.checked)} className="size-5 shrink-0 accent-action"/><span>I matched the recipient and shelf label.</span></label>
          <button disabled={!checked} className={primary+' w-full'} onClick={()=>{onRelease(result);setReceipt(result.code);setChecked(false)}}><Icon name="check" size={19}/> Confirm handover</button>
        </>}
    </section>}
  </>
}

function Login({ onEnter, mainRef }: { onEnter: (role: Role, branch: Branch) => void; mainRef: Ref<HTMLElement> }) {
  const [role, setRole] = useState<Role>('counter')
  const [branch, setBranch] = useState<Branch>('Ikeja Hub')
  return <main ref={mainRef} tabIndex={-1} className="space-y-5 px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-8">
    <div className="flex items-center justify-between gap-2"><Brand/></div>
    <div className="relative isolate overflow-hidden rounded-[20px] bg-pine p-5 text-white"><ParcelArt/><div className="relative max-w-[64%]"><h1 className="text-[30px] leading-tight font-extrabold tracking-tight">Sign in to H2H</h1><p className="mt-2 text-[#e0eee3]">Open the pickup desk for your branch.</p></div></div>
    <form onSubmit={e=>{e.preventDefault();onEnter(role,branch)}} className={card+' space-y-4 p-4'}>
      <label className="block font-semibold">Branch<select className={field+' mt-1.5'} value={branch} onChange={e=>setBranch(e.target.value as Branch)}>{branches.map(b=><option key={b.name}>{b.name}</option>)}</select></label>
      <label className="block font-semibold">Role<select className={field+' mt-1.5'} value={role} onChange={e=>setRole(e.target.value as Role)}>{Object.entries(roles).map(([key,{label}])=><option key={key} value={key}>{label}</option>)}</select></label>
      <button className={primary+' w-full'}>Open pickup desk <Icon name="arrow" size={18}/></button>
    </form>
  </main>
}

export default function StoreCounter() {
  const { pathname, state } = useLocation()
  const navigate = useNavigate()
  const path = pathname.replace(/\/+$/, '') || '/'
  const [parcels, setParcels] = useState<Parcel[]>([])
  const [activity, setActivity] = useState<Activity[]>([])
  const [branch, setBranch] = useState<Branch>('Ikeja Hub')
  const [role, setRole] = useState<Role>('counter')
  const [signedIn, setSignedIn] = useState(true)
  const [sheet, setSheet] = useState<'branch'|'receive'|'detail'|null>(null)
  const [selected, setSelected] = useState('')
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const main = useRef<HTMLElement>(null)
  const person = roles[role]
  const login = !signedIn || path==='/login'
  const scoped = parcels.filter(p=>p.branch===branch)
  const detail = scoped.find(p=>p.code===selected)

  // Fetch parcels from Firestore
  useEffect(() => {
    async function fetchParcels() {
      if (!branch) return
      
      try {
        const branchParcels = await parcelService.getByBranch(branch)
        setParcels(branchParcels)
        
        // Fetch activity logs for this branch
        const branchActivity = await activityService.getByBranch(branch)
        setActivity(branchActivity.map(log => ({
          parcel: { code: log.parcelId, name: 'Parcel', shelf: '', branch: log.branch, fee: 0, paid: true, received: log.time } as Parcel,
          title: log.title,
          actor: log.actor,
          time: log.time,
          icon: log.icon as any
        })))
      } catch (error) {
        console.error('Error fetching parcels:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchParcels()
  }, [branch])
  const site = branches.find(b=>b.name===branch)!

  useEffect(()=>{setSheet(null);window.scrollTo(0,0);main.current?.focus({preventScroll:true})},[path,login])
  useEffect(()=>{if (notice) { const timer = setTimeout(()=>setNotice(''),3500); return ()=>clearTimeout(timer) }},[notice])
  const openReceive = () => {setError('');setSheet('receive')}
  const openParcel = (parcel: Parcel) => {setSelected(parcel.code);setSheet('detail')}
  const addActivity = async (title:string, parcel:Parcel, icon:IconName, time = Date.now()) => {
    await activityService.create({
      parcelId: parcel.id,
      title,
      actor: person.name,
      time,
      icon,
      branch
    })
    setActivity(old=>[{parcel,title,actor:person.name,time,icon},...old])
  }
  function release(parcel: Parcel) {
    if (parcel.collected || !parcel.paid || parcel.branch!==branch) return
    const now = Date.now()
    parcelService.update(parcel.id, { collected: now, operator: person.name, status: 'collected' })
    setParcels(old=>old.map(p=>p.id===parcel.id?{...p,collected:now,operator:person.name}:p))
    addActivity('Handover recorded',parcel,'check',now)
  }
  function payment(parcel: Parcel) {
    if (role!=='manager' || parcel.paid || parcel.collected || parcel.branch!==branch) return
    parcelService.update(parcel.id, { paid: true, status: 'ready' })
    setParcels(old=>old.map(p=>p.id===parcel.id?{...p,paid:true}:p))
    addActivity('Transfer confirmed',parcel,'wallet')
    setNotice('Payment confirmed.')
  }
  async function receive(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    const name = String(values.get('name')).trim()
    const shelf = String(values.get('shelf')).trim().toUpperCase()
    const fee = Number(values.get('fee'))
    if (!name || !shelf || !Number.isSafeInteger(fee) || fee<0) {setError('Enter a recipient, shelf, and valid pickup fee.');return}
    
    try {
      const newParcel = await parcelService.create({
        name,
        shelf,
        branch,
        fee,
        paid: fee === 0,
        received: Date.now(),
        status: fee === 0 ? 'ready' : 'hold'
      })
      setParcels(old=>[newParcel,...old])
      await addActivity('Parcel received',newParcel,'box')
      setSheet(null)
      setNotice(`${newParcel.code} received at shelf ${newParcel.shelf}.`)
      void navigate('/parcels')
    } catch (error) {
      setError('Failed to create parcel. Please try again.')
    }
  }

  return <div className="min-h-dvh bg-[#e8ede6] text-sm text-ink">
    <div className="mx-auto min-h-dvh w-full max-w-[440px] bg-desk shadow-[0_0_44px_#203a2218]">
      {login ? <Login mainRef={main} onEnter={(nextRole,nextBranch)=>{setRole(nextRole);setBranch(nextBranch);setSignedIn(true);void navigate('/',{replace:true})}}/> : <>
        <header className="sticky top-0 z-20 border-b border-line bg-desk pt-[env(safe-area-inset-top)]">
          <div className="flex min-h-16 items-center justify-between gap-2 px-4 min-[380px]:px-5"><Link to="/" aria-label="H2H Today" className="flex min-h-11 items-center rounded-xl"><Brand/></Link>
            <button onClick={()=>setSheet('branch')} aria-haspopup="dialog" aria-label={`Switch branch, currently ${branch}`} className={secondary+' gap-1.5 rounded-full text-action'}><Icon name="pin" size={16}/>{branch}<Icon name="down" size={15}/></button>
          </div>
        </header>
        <main ref={main} tabIndex={-1} className="space-y-4 px-4 pt-5 pb-[calc(5.75rem+env(safe-area-inset-bottom))] outline-none min-[380px]:px-5">
          {path==='/' && <Today parcels={scoped} onOpen={openParcel} receive={openReceive}/>}
          {path==='/parcels' && <Directory key={branch} parcels={scoped} onOpen={openParcel} receive={openReceive}/>}
          {path==='/pickup' && <Pickup key={branch} parcels={scoped} role={role} recent={typeof state?.parcel==='string' ? state.parcel : undefined} onRelease={release} onPayment={payment}/>}
          {path==='/settings' && <>
            <Heading title="Settings" description="Manage your workspace."/>
            <section className={card+' flex items-center gap-3 p-4'} aria-label="Desk profile"><span className="grid size-11 place-items-center rounded-xl bg-mint font-bold text-action">{person.initials}</span><div><h2 className="text-lg font-extrabold">{person.name}</h2><p className="text-quiet">{person.label}</p></div></section>
            <section className={card+' divide-y divide-line'}>
              <h2 className="px-4 py-3 text-lg font-extrabold">Workspace</h2>
              <button onClick={()=>setSheet('branch')} aria-haspopup="dialog" className="flex min-h-14 w-full items-center gap-3 px-4 py-2 text-left hover:bg-mint"><Icon name="pin" size={19}/><span className="flex-1"><strong className="block">{branch}</strong><span className="text-quiet">{site.address}</span></span><Icon name="right" size={17}/></button>
              <button onClick={()=>{setNotice('');setSignedIn(false);void navigate('/login',{replace:true})}} className="flex min-h-14 w-full items-center gap-3 rounded-b-2xl px-4 font-semibold text-action hover:bg-mint"><Icon name="logout" size={19}/> Sign out <span className="ml-auto"><Icon name="right" size={17}/></span></button>
            </section>
          </>}
          {path==='/activity' && <>
            <Heading title="Activity" description="Receipts, payments, and handovers at this branch."/>
            <ul className={card+' divide-y divide-line'}>{activity.filter(a=>a.parcel.branch===branch).map((a,i)=><li key={`${a.parcel.code}-${a.time}-${i}`} className="flex items-start gap-3 p-3.5"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-mint text-action"><Icon name={a.icon} size={18}/></span><div className="min-w-0"><h2 className="font-extrabold">{a.title}</h2><p className="break-words text-quiet">{a.parcel.code} · {a.parcel.name}</p><p className="mt-1 text-quiet">{a.actor} · {stamp(a.time)}</p></div></li>)}</ul>
          </>}
          {!['/','/parcels','/pickup','/settings','/activity'].includes(path) && <><Heading title="Page not found" description="Return to the pickup desk to continue."/><Link to="/" className={primary}>Back to Today</Link></>}
        </main>
        <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-20 mx-auto grid w-full max-w-[440px] grid-cols-4 border-t border-line bg-white px-2 pt-1.5 pb-[calc(.35rem+env(safe-area-inset-bottom))] shadow-[0_-4px_14px_#152d160b]">
          {tabs.map(({to,label,icon})=><Link key={to} to={to} aria-current={path===to?'page':undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl font-semibold ${path===to?'text-action':'text-quiet hover:bg-desk'}`}><span className={`grid h-7 w-11 place-items-center rounded-lg ${path===to?'bg-mint':''}`}><Icon name={icon} size={20}/></span>{label}</Link>)}
        </nav>
        {sheet==='branch' && <Sheet title="Switch branch" close={()=>setSheet(null)}><div className="space-y-2">{branches.map(b=><button key={b.name} className={secondary+' min-h-14 w-full justify-between text-left'} aria-pressed={b.name===branch} onClick={()=>{setBranch(b.name);setSheet(null);setNotice(`Viewing ${b.name}.`)}}><span><strong className="block">{b.name}</strong><span className="text-quiet">{b.address}</span></span><Icon name={b.name===branch?'check':'right'} size={18}/></button>)}</div></Sheet>}
        {sheet==='detail' && detail && <Sheet title="Parcel details" close={()=>setSheet(null)}><div className="space-y-4"><ParcelFacts parcel={detail}/>{!detail.collected && (detail.paid?<button className={primary+' w-full'} onClick={()=>{setSheet(null);void navigate('/pickup',{state:{parcel:detail.code}})}}>Go to verification <Icon name="arrow" size={18}/></button>:role==='manager'?<button className={secondary} onClick={()=>payment(detail)}><Icon name="wallet" size={18}/> Simulate transfer received</button>:<p className="rounded-xl bg-hold p-3 text-hold-ink">Ask a branch manager to confirm payment before pickup.</p>)}</div></Sheet>}
        {sheet==='receive' && <Sheet title="Receive a parcel" close={()=>setSheet(null)}><form onSubmit={receive} className="space-y-3"><p className="text-quiet">Register stock arriving at {branch}.</p><label className="block font-semibold">Recipient name<input name="name" required maxLength={80} className={field+' mt-1'}/></label><label className="block font-semibold">Shelf label<input name="shelf" required maxLength={16} className={field+' mt-1'} placeholder="e.g. B-05"/></label><label className="block font-semibold">Pickup fee (₦)<input name="fee" type="number" required min="0" max="10000000" step="1" defaultValue="0" className={field+' mt-1'}/></label>{error && <p role="alert" className="text-hold-ink">{error}</p>}<button className={primary+' w-full'}>Register arrival <Icon name="plus" size={18}/></button></form></Sheet>}
        {notice && <div role="status" className="fixed inset-x-4 bottom-[calc(4.85rem+env(safe-area-inset-bottom))] z-30 mx-auto w-fit max-w-[calc(100vw-2rem)] rounded-xl bg-pine px-4 py-3 font-semibold text-white shadow-lg">{notice}</div>}
      </>}
    </div>
  </div>
}
