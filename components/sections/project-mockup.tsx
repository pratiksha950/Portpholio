import { MessageSquare, Mic, ShoppingBag, Upload, Video } from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-paper/10 bg-[#111] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
      <div className="flex items-center gap-2 border-b border-paper/10 px-4 py-3">
        <span className="size-2 rounded-full bg-paper/20" />
        <span className="size-2 rounded-full bg-paper/20" />
        <span className="size-2 rounded-full bg-paper/20" />
        <span className="ml-3 truncate rounded-full bg-paper/5 px-3 py-1 font-mono text-[10px] text-paper/40">{url}</span>
      </div>
      <div className="p-4 md:p-5">{children}</div>
    </div>
  )
}

const bar = 'rounded-full bg-paper/10'

function AlumniMock() {
  return (
    <BrowserFrame url="alumni-nexus / mentors">
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-1 flex flex-col gap-2 rounded-lg bg-paper/5 p-3">
          {['Mentorship', 'Jobs', 'Referrals', 'Events'].map((t, i) => (
            <span key={t} className={`rounded-md px-2 py-1.5 font-mono text-[10px] ${i === 0 ? 'bg-ember text-ink' : 'text-paper/50'}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="col-span-2 flex flex-col gap-2">
          {[0.9, 0.7, 0.8].map((w, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-paper/10 p-2.5">
              <span className="size-7 shrink-0 rounded-full bg-beige/70" />
              <div className="flex flex-1 flex-col gap-1.5">
                <span className={`${bar} h-1.5`} style={{ width: `${w * 100}%` }} />
                <span className="h-1.5 w-1/2 rounded-full bg-paper/5" />
              </div>
              <span className="rounded-full border border-ember/60 px-2 py-0.5 font-mono text-[9px] text-ember">Connect</span>
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  )
}

function CampusMock() {
  return (
    <BrowserFrame url="smart-campus / dashboard">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 flex items-end gap-1.5 rounded-lg bg-paper/5 p-3">
          {[62, 80, 74, 92, 58, 86, 95].map((h, i) => (
            <span key={i} className={`flex-1 rounded-sm ${i === 6 ? 'bg-ember' : 'bg-paper/15'}`} style={{ height: `${h * 0.6}px` }} />
          ))}
          <span className="ml-2 font-mono text-[10px] text-paper/50">attendance</span>
        </div>
        <div className="flex flex-col gap-2 rounded-lg border border-paper/10 p-3">
          <span className="font-mono text-[10px] text-paper/50">Question papers</span>
          {['DBMS 2024', 'OS 2023', 'CN 2023'].map((p) => (
            <span key={p} className="rounded bg-paper/5 px-2 py-1 font-mono text-[10px] text-paper/70">
              {p}
            </span>
          ))}
        </div>
        <div className="flex flex-col justify-between rounded-lg border border-paper/10 p-3">
          <span className="font-mono text-[10px] text-paper/50">Stationery</span>
          <ShoppingBag aria-hidden="true" className="size-6 text-beige" strokeWidth={1.25} />
          <span className="rounded-full bg-ember px-2 py-1 text-center font-mono text-[10px] text-ink">Add to cart</span>
        </div>
      </div>
    </BrowserFrame>
  )
}

function MeetMock() {
  return (
    <BrowserFrame url="connectmeet / room">
      <div className="flex gap-3">
        <div className="grid flex-1 grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`flex aspect-video items-end rounded-lg p-2 ${i === 0 ? 'bg-beige/25 ring-1 ring-ember' : 'bg-paper/8'}`}>
              <span className={`${bar} h-1.5 w-10`} />
            </div>
          ))}
          <div className="col-span-2 flex items-center justify-center gap-2 pt-1">
            {[Mic, Video, MessageSquare].map((Icon, i) => (
              <span key={i} className="flex size-7 items-center justify-center rounded-full bg-paper/10">
                <Icon aria-hidden="true" className="size-3.5 text-paper/70" />
              </span>
            ))}
            <span className="rounded-full bg-ember px-3 py-1.5 font-mono text-[10px] text-ink">Leave</span>
          </div>
        </div>
        <div className="hidden w-28 flex-col gap-2 rounded-lg bg-paper/5 p-2 sm:flex">
          <span className="font-mono text-[10px] text-paper/50">Chat</span>
          <span className="self-start rounded-md bg-paper/10 px-2 py-1 text-[9px] text-paper/70">Hi all!</span>
          <span className="self-end rounded-md bg-ember/80 px-2 py-1 text-[9px] text-ink">Joining now</span>
          <span className="self-start rounded-md bg-paper/10 px-2 py-1 text-[9px] text-paper/70">Sharing screen</span>
        </div>
      </div>
    </BrowserFrame>
  )
}

function GiftMock() {
  return (
    <BrowserFrame url="gift-shop / customize">
      <div className="grid grid-cols-5 gap-3">
        <div className="col-span-3 flex aspect-square flex-col items-center justify-center gap-2 rounded-lg bg-beige/20">
          <div className="flex size-20 items-center justify-center rounded-md border border-dashed border-ember/70">
            <Upload aria-hidden="true" className="size-5 text-ember" />
          </div>
          <span className="font-mono text-[10px] text-paper/60">Preview: Custom mug</span>
        </div>
        <div className="col-span-2 flex flex-col gap-2">
          <span className="font-mono text-[10px] text-paper/50">Text</span>
          <span className="rounded bg-paper/10 px-2 py-1.5 font-serif text-sm italic text-paper/80">For you</span>
          <span className="font-mono text-[10px] text-paper/50">Color</span>
          <div className="flex gap-1.5">
            <span className="size-4 rounded-full bg-ember" />
            <span className="size-4 rounded-full bg-beige" />
            <span className="size-4 rounded-full bg-paper" />
          </div>
          <span className="mt-auto rounded-full bg-ember px-2 py-1.5 text-center font-mono text-[10px] text-ink">Cart · 2</span>
        </div>
      </div>
    </BrowserFrame>
  )
}

export function ProjectMockup({ type }: { type: Project['mockup'] }) {
  switch (type) {
    case 'alumni':
      return <AlumniMock />
    case 'campus':
      return <CampusMock />
    case 'meet':
      return <MeetMock />
    case 'gift':
      return <GiftMock />
  }
}
