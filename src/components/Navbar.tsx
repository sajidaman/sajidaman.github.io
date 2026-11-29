import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X, House, UserRound, BriefcaseBusiness, Trophy, FolderKanban, BookOpen, Archive, Camera, Mail } from 'lucide-react';
import type { PageId } from '../types/portfolio';
import { PAGE_DEFINITIONS } from '../utils/portfolioLogic';

interface NavbarProps { currentPage: PageId; onNavigate: (page: PageId) => void; theme: 'dark' | 'light'; onToggleTheme: () => void; onOpenPdf: () => void; }
const icons: Record<string, typeof House> = { home:House, about:UserRound, experience:BriefcaseBusiness, awards:Trophy, archive:Archive, projects:FolderKanban, publication:BookOpen, fun:Camera, contact:Mail };
export function Navbar({ currentPage, onNavigate, theme, onToggleTheme, onOpenPdf }: NavbarProps) {
 const [mobileOpen,setMobileOpen]=useState(false);
 useEffect(()=>{const handle=(event:KeyboardEvent)=>{if(event.key==='Escape')setMobileOpen(false)};window.addEventListener('keydown',handle);return()=>window.removeEventListener('keydown',handle)},[]);
 const select=(page:PageId)=>{setMobileOpen(false);onNavigate(page)};
 const light=theme==='light';
 return <header className={`site-navbar sticky top-3 z-40 mx-auto w-[calc(100%-24px)] max-w-[1480px] rounded-full border shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-colors ${light?'border-black/10 bg-white/95 text-black':'border-white/15 bg-[#f8f8f8]/[0.97] text-black'}`}>
 <div className="mx-auto flex min-h-[58px] items-center justify-between gap-4 px-5 md:px-7">
 <a href="/" onClick={e=>{e.preventDefault();select('home')}} className="shrink-0 rounded-sm text-xl font-semibold tracking-tight text-black whitespace-nowrap focus-visible:ring-2 focus-visible:ring-black" style={{fontFamily:"'Oswald',sans-serif"}}>Sajid<span className="font-light"> Aman</span><span className="ml-1 text-neutral-400">/</span></a>
 <nav aria-label="Portfolio pages" className="hidden min-w-0 flex-1 items-center justify-center gap-x-5 overflow-x-auto py-2 text-[13px] font-medium text-neutral-800 xl:flex">
 {PAGE_DEFINITIONS.map(item=>{const active=currentPage===item.id;const Icon=icons[item.id]||House;return <a key={item.id} href={item.path} onClick={e=>{e.preventDefault();select(item.id)}} aria-current={active?'page':undefined} className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-2.5 py-2 transition-colors ${active?'text-black':'text-neutral-700 hover:bg-black/5 hover:text-black'}`}><Icon className="h-[15px] w-[15px]" strokeWidth={2}/><span>{item.label}</span>{active&&<span className="absolute -bottom-1 h-[2px] w-4 bg-black"/>}</a>})}
 <a href="/resume.pdf" onClick={e=>{e.preventDefault();onOpenPdf()}} className="flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-neutral-700 hover:bg-black/5"><ArrowUpRight className="h-4 w-4"/>Resume</a>
 </nav>
 <div className="flex shrink-0 items-center gap-3">
 <button type="button" onClick={onToggleTheme} aria-label={`Switch to ${light?'dark':'light'} theme`} title={`Switch to ${light?'dark':'light'} theme`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-black transition-colors hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-black">{light?<Moon className="h-4 w-4"/>:<Sun className="h-4 w-4"/>}</button>
 <button type="button" onClick={()=>setMobileOpen(v=>!v)} aria-label={mobileOpen?'Close menu':'Open menu'} aria-expanded={mobileOpen} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-black hover:bg-black/5 xl:hidden">{mobileOpen?<X className="h-5 w-5"/>:<Menu className="h-5 w-5"/>}</button>
 </div></div>
 {mobileOpen&&<nav aria-label="Mobile portfolio pages" className="border-t border-black/10 px-5 py-4 xl:hidden"><div className="grid gap-1">{PAGE_DEFINITIONS.map(item=>{const Icon=icons[item.id]||House;const active=currentPage===item.id;return <a key={item.id} href={item.path} onClick={e=>{e.preventDefault();select(item.id)}} className={`flex min-h-11 items-center gap-3 rounded-xl px-4 py-2.5 text-sm ${active?'bg-black text-white':'text-black hover:bg-black/5'}`}><Icon className="h-4 w-4"/>{item.label}</a>})}<a href="/resume.pdf" onClick={e=>{e.preventDefault();setMobileOpen(false);onOpenPdf()}} className="flex min-h-11 items-center gap-3 rounded-xl px-4 py-2.5 text-sm hover:bg-black/5"><ArrowUpRight className="h-4 w-4"/>Resume</a></div></nav>}
 </header>;
}
