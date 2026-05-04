import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Footer, Header, StickyCta } from '@/components/layout';
import { JsonLd } from '@/components/jsonld';
import { site } from '@/lib/site';
const inter=Inter({subsets:['latin']});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Tertemiz Antalya',template:'%s | Tertemiz Antalya'},description:'Antalya profesyonel temizlik hizmetleri.',openGraph:{title:'Tertemiz Antalya',description:'Antalya profesyonel temizlik',url:site.url,siteName:site.name,type:'website'},twitter:{card:'summary_large_image'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang='tr'><body className={inter.className}><Header/>{children}<Footer/><StickyCta/><a aria-label='WhatsApp hızlı iletişim' className='fixed bottom-20 right-4 bg-secondary text-white rounded-full px-4 py-3 text-sm' href={`https://wa.me/${site.whatsappRaw}?text=${encodeURIComponent(site.whatsappText)}`}>WhatsApp</a><JsonLd data={{'@context':'https://schema.org','@type':'LocalBusiness',name:site.name,telephone:site.phoneDisplay,address:site.address,areaServed:['Konyaaltı','Muratpaşa','Kepez','Lara'],openingHours:'Mo-Sa 08:00-20:00'}}/></body></html>}
