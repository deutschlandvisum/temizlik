export const services=[
{slug:'ev-temizligi-antalya',title:'Ev Temizliği',summary:'Düzenli ve detaylı ev temizliği.',scope:['Mutfak, banyo, salon temizliği','Toz alma ve yüzey silme'],exclusions:['Ağır tadilat kalıntıları'],duration:'3-6 saat',fit:'Düzenli bakım isteyen haneler'},
{slug:'ofis-temizligi-antalya',title:'Ofis Temizliği',summary:'Çalışma alanlarında hijyen standardı.',scope:['Masa ve ortak alanlar','Zemin ve cam silimi'],exclusions:['Yüksekte dış cephe'],duration:'2-5 saat',fit:'KOBİ ve kurumsal ofisler'},
{slug:'villa-temizligi-antalya',title:'Villa Temizliği',summary:'Geniş alanlarda planlı temizlik.',scope:['Kat bazlı checklist','Detaylı banyo/mutfak'],exclusions:['Havuz bakımı'],duration:'1 gün',fit:'Sezonluk/haftalık villa kullanıcıları'},
{slug:'insaat-sonrasi-temizlik-antalya',title:'İnşaat Sonrası Temizlik',summary:'Teslim öncesi kalıntı temizliği.',scope:['İnce toz temizliği','Leke ve bant izi giderme'],exclusions:['Moloz taşıma'],duration:'1-2 gün',fit:'Yeni teslim daire/ofis sahipleri'},
{slug:'cam-dis-cephe-temizligi-antalya',title:'Cam & Dış Cephe Temizliği',summary:'Güvenli ekipmanla profesyonel uygulama.',scope:['Cam silimi','Ulaşılabilir cephe temizliği'],exclusions:['Riskli endüstriyel tırmanış'],duration:'2-8 saat',fit:'Site, plaza, mağaza'},
{slug:'kurumsal-temizlik-antalya',title:'Kurumsal Temizlik',summary:'SLA odaklı düzenli temizlik planı.',scope:['Aylık planlama','Raporlama ve kontrol'],exclusions:['İlaçlama'],duration:'Sözleşmeye göre',fit:'Kurumsal tesis ve işletmeler'}
];
export const districts=['konyaalti-temizlik','muratpasa-temizlik','kepez-temizlik','lara-temizlik'];
export const blog=[1,2,3,4,5,6].map(i=>({slug:`antalya-temizlik-rehberi-${i}`,title:`Antalya Temizlik Rehberi ${i}`,category:i%2?'Ev':'Ofis',excerpt:'Temizlik planı, maliyet ve kontrol listesi üzerine kısa rehber.'}));
