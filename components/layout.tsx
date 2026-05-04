import Link from 'next/link';
import { site } from '@/lib/site';

export function Header(){const nav=[['Ana Sayfa','/'],['Hizmetler','/hizmetler'],['Fiyat Hesapla','/fiyat-hesapla'],['Kurumsal','/kurumsal'],['Referanslar','/referanslar'],['Blog','/blog'],['İletişim','/iletisim']];
return <header className='border-b bg-white sticky top-0 z-40'><div className='bg-text text-white text-xs'><div className='container-x py-2 flex gap-4 justify-between'><span>{site.hours}</span><a href={`tel:${site.phoneRaw}`}>{site.phoneDisplay}</a><a href={`https://wa.me/${site.whatsappRaw}?text=${encodeURIComponent(site.whatsappText)}`}>WhatsApp</a></div></div><div className='container-x py-4 flex items-center justify-between'><Link href='/' className='font-bold'>Tertemiz Antalya</Link><nav className='hidden md:flex gap-4'>{nav.map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</nav><div className='flex gap-2 text-sm'><Link href='/fiyat-hesapla' className='px-3 py-2 rounded bg-primary text-white'>Fiyat Hesapla</Link></div></div></header>}

export function Footer(){const legal=[['KVKK','/kvkk'],['Gizlilik Politikası','/gizlilik-politikasi'],['Çerez Politikası','/cerez-politikasi'],['Mesafeli Satış Sözleşmesi','/mesafeli-satis-sozlesmesi'],['İptal ve İade','/iptal-ve-iade-kosullari'],['Hizmet Kapsamı ve Garanti','/hizmet-kapsami-ve-garanti']];
return <footer className='border-t mt-16 bg-white'><div className='container-x py-8 text-sm'><p className='font-semibold'>{site.name}</p><p>{site.address} • {site.phoneDisplay}</p><div className='flex flex-wrap gap-4 mt-4'>{legal.map(([t,h])=><Link key={h} href={h}>{t}</Link>)}</div></div></footer>}

export function StickyCta(){return <div className='md:hidden fixed bottom-0 inset-x-0 bg-white border-t p-2 grid grid-cols-3 gap-2 z-50 text-xs'>
<a className='bg-primary text-white rounded p-2 text-center' href='/fiyat-hesapla'>Fiyat Hesapla</a>
<a className='bg-secondary text-white rounded p-2 text-center' href={`https://wa.me/${site.whatsappRaw}?text=${encodeURIComponent(site.whatsappText)}`}>WhatsApp</a>
<a className='bg-text text-white rounded p-2 text-center' href={`tel:${site.phoneRaw}`}>Hemen Ara</a>
</div>}
