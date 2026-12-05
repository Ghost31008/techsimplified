const imageSources = {
  pc: 'https://static.chillblast.com/images/shopblocks/CB-GAM-CORE-VERT_UV_01%20new.png?width=900',
  laptop: 'https://img.pccomponentes.com/articles/28/284300/asus-tuf-gaming-fx505dt-bq051-amd-ryzen-5-3550h-8gb-512-ssd-gtx1650-156-comprar.jpg',
  monitor: 'https://www.officecrave.com/image/cache/data/product_image/I9877158-850x850-0.jpg',
  mouse: 'https://images.ctfassets.net/hmm5mo4qf4mf/6JeTt3A36dChpcazQKyHbB/ad71640570dea931c42f1114b92d9993/rival_3_gen_2_black_pdp_img_buy_02.png',
  headset: 'https://files.pccasegear.com/images/1685338712-727A8AA-thb.jpg'
};

const baseProducts = [
  {id:'acer-nitro',category:'laptop',brand:'Acer',name:'Nitro V 15',price:879,oldPrice:1099,details:['RTX 4060','16GB RAM','144Hz FHD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'144Hz FHD',use:['light','moderate'],score:94,tag:'Best value',bestFor:'1080p gaming + school',image:imageSources.laptop,url:'https://www.bestbuy.com/product/acer-nitro-15-6-fhd-ips-144hz-gaming-laptop-13th-gen-intel-core-i7-nvidia-geforce-rtx-4060-16gb-ddr5-512gb-ssd-obsidian-black/JJ8V8H74LZ'},
  {id:'msi-crosshair',category:'laptop',brand:'MSI',name:'Crosshair 16',price:1119,oldPrice:1399,details:['RTX 4070','16GB RAM','144Hz FHD+'],gpu:'RTX 4070',ram:'16GB RAM',screen:'144Hz FHD+',use:['moderate','hardcore'],score:92,tag:'Sweet spot',bestFor:'High-settings gaming',image:imageSources.laptop,url:'https://www.bestbuy.com/product/msi-crosshair-16-144hz-fhd-gaming-laptop-intel-14th-gen-core-i7-with-16gb-memory-rtx-4070-1tb-ssd-cosmo-gray/J3P7TXPW4C'},
  {id:'msi-titan-18',category:'laptop',brand:'MSI',name:'Titan 18 HX',price:3999,oldPrice:null,details:['RTX 4090','64GB RAM','4TB SSD'],gpu:'RTX 4090',ram:'64GB RAM',screen:'18” 4K Mini LED',use:['hardcore'],score:99,tag:'Ultimate power',bestFor:'4K gaming + heavy creation',image:imageSources.laptop,url:'https://www.bestbuy.com/site/searchpage.jsp?st=MSI+Titan+18+HX'},
  {id:'msi-titan-18-5090',category:'laptop',brand:'MSI',name:'Titan 18 HX RTX 5090',price:6399,oldPrice:null,details:['RTX 5090','64GB RAM','4TB SSD'],gpu:'RTX 5090',ram:'64GB RAM',screen:'18” UHD+ 240Hz Mini LED',use:['hardcore'],score:100,tag:'Flagship Titan',bestFor:'4K gaming + AI creation',image:imageSources.laptop,url:'https://www.bestbuy.com/product/msi-titan-18-hx-ai-18-uhd-gaming-laptop-intel-core-ultra-9-290hx-plus-2026-rtx-5090-64gb-ram-4tb-core-black/J3P7TXTTHW/sku/12731338'},
  {id:'msi-raider-18',category:'laptop',brand:'MSI',name:'Raider 18 HX',price:2799,oldPrice:null,details:['RTX 4080','32GB RAM','2TB SSD'],gpu:'RTX 4080',ram:'32GB RAM',screen:'18” QHD+ 240Hz',use:['hardcore'],score:97,tag:'Desktop-class',bestFor:'High-refresh gaming + streaming',image:imageSources.laptop,url:'https://www.bestbuy.com/product/msi-raider-18-hx-18-gaming-laptop-3840x2400-uhd-intel-14th-gen-core-i9-with-32gb-nvidia-geforce-rtx-4080-1tb-ssd-black/J3P7TXS2JQ/sku/6595457'},
  {id:'msi-raider-18-5090',category:'laptop',brand:'MSI',name:'Raider 18 HX RTX 5090',price:3999,oldPrice:null,details:['RTX 5090','64GB RAM','2TB SSD'],gpu:'RTX 5090',ram:'64GB RAM',screen:'18” QHD+ 240Hz',use:['hardcore'],score:99,tag:'Flagship Raider',bestFor:'4K gaming + streaming',image:imageSources.laptop,url:'https://www.bestbuy.com/product/msi-18-gaming-laptop-3840-x-2400--intel-core-ultra-9-285hx-with-64gb-memory-geforce-rtx-5090-2-tb-ssd-core-black-black/J3P7TX6K4K/sku/6621604'},
  {id:'msi-stealth-18',category:'laptop',brand:'MSI',name:'Stealth 18 AI Studio',price:2299,oldPrice:null,details:['RTX 4080','32GB RAM','1TB SSD'],gpu:'RTX 4080',ram:'32GB RAM',screen:'18” UHD+ 120Hz',use:['moderate','hardcore'],score:95,tag:'Slim performance',bestFor:'Gaming + creative work',image:imageSources.laptop,url:'https://www.bestbuy.com/product/msi-stealth-18-ai-18-120hz-uhd-ultra-thin-gaming-laptop-intel-core-ultra9-185h-with-32gb-memory-rtx-4080-1tb-ssd-star-blue/J3P7TXPWZP'},
  {id:'msi-stealth-18-5090',category:'laptop',brand:'MSI',name:'Stealth 18 AI Studio RTX 4080',price:1979,oldPrice:null,details:['RTX 4080','32GB RAM','1TB SSD'],gpu:'RTX 4080',ram:'32GB RAM',screen:'18” UHD+ 120Hz',use:['moderate','hardcore'],score:96,tag:'Slim performance',bestFor:'4K gaming + portable creation',image:imageSources.laptop,url:'https://www.bestbuy.com/product/msi-stealth-18-ai-18-120hz-uhd-ultra-thin-gaming-laptop-intel-core-ultra9-185h-with-32gb-memory-rtx-4080-1tb-ssd-star-blue/J3P7TXPWZP'},
  {id:'asus-tuf',category:'laptop',brand:'ASUS',name:'TUF Gaming A15',price:999,oldPrice:null,details:['RTX 4060','16GB RAM','144Hz FHD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'144Hz FHD',use:['moderate','hardcore'],score:90,tag:'Built tough',bestFor:'Gaming + daily work',image:imageSources.laptop,url:'https://www.bestbuy.com/site/searchpage.jsp?st=ASUS+TUF+RTX+4060'},
  {id:'lenovo-legion',category:'laptop',brand:'Lenovo',name:'Legion Slim 5',price:1299,oldPrice:null,details:['RTX 4070','16GB RAM','165Hz WQXGA'],gpu:'RTX 4070',ram:'16GB RAM',screen:'165Hz WQXGA',use:['moderate','hardcore'],score:89,tag:'Balanced',bestFor:'Gaming + creation',image:imageSources.laptop,url:'https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+Legion+RTX+4070'},
  {id:'hp-omen',category:'laptop',brand:'HP',name:'OMEN 16',price:1199,oldPrice:null,details:['RTX 4060','16GB RAM','165Hz QHD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'165Hz QHD',use:['light','moderate'],score:87,tag:'Quiet pick',bestFor:'Gaming + office',image:imageSources.laptop,url:'https://www.bestbuy.com/site/searchpage.jsp?st=HP+OMEN+RTX+4060'},
  {id:'alienware-m16',category:'laptop',brand:'Alienware',name:'m16 R2',price:1699,oldPrice:null,details:['RTX 4070','32GB RAM','240Hz QHD+'],gpu:'RTX 4070',ram:'32GB RAM',screen:'240Hz QHD+',use:['hardcore'],score:85,tag:'Max power',bestFor:'Competitive gaming',image:imageSources.laptop,url:'https://www.bestbuy.com/site/searchpage.jsp?st=Alienware+m16+RTX+4070'},
  {id:'asus-zephyrus',category:'laptop',brand:'ASUS',name:'ROG Zephyrus G16',price:1499,oldPrice:null,details:['RTX 4070','16GB RAM','240Hz OLED'],gpu:'RTX 4070',ram:'16GB RAM',screen:'240Hz OLED',use:['light','moderate','hardcore'],score:91,tag:'Premium all-rounder',bestFor:'Gaming + portable work',image:imageSources.laptop,url:'https://www.bestbuy.com/product/asus-rog-zephyrus-g16-16-oled-qhd-240hz-gaming-laptop-intel-core-ultra-9-16gb-lpddr5x-nvidia-rtx-4070-1tb-ssd-eclipse-gray/JJGGLRZ4R6/sku/6570222'},
  {id:'acer-aspire',category:'laptop',brand:'Acer',name:'Aspire 5',price:579,oldPrice:null,details:['Integrated graphics','16GB RAM','15.6” FHD'],gpu:'Integrated',ram:'16GB RAM',screen:'15.6” FHD',use:['light'],score:88,tag:'Office first',bestFor:'School + everyday use',image:imageSources.laptop,url:'https://www.bestbuy.com/product/acer-refurbished-aspire-5-14-touchscreen-laptop-intel-core-i5-1335u-1-3ghz-16gb-ram-512gb-ssd-windows-11-home-steel-gray/J39HR3LWJX/sku/10213020'},
  {id:'asus-rog-g22',category:'pc',brand:'ASUS',name:'ROG G22CH prebuilt',price:1499,oldPrice:null,details:['RTX 4070','32GB RAM','1TB SSD'],gpu:'RTX 4070',ram:'32GB RAM',screen:'1TB SSD',use:['moderate','hardcore'],score:93,tag:'Compact power',bestFor:'1440p gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/asus-rog-compact-10l-gaming-desktop-intel-core-i7-13700f-with-16gb-memory-nvidia-geforce-rta-4070-1tb-ssd-gray/JJGGLRY7GV/sku/6557032'},
  {id:'msi-aegis',category:'pc',brand:'MSI',name:'Aegis ZS prebuilt',price:1249,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:92,tag:'Easy start',bestFor:'1080p gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/msi-aegis-r-gaming-desktop-intel-core-i7-13700f-16gb-memory-nvidia-geforce-rtx-4060-1tb-ssd-black/6547964'},
  {id:'alienware-aurora',category:'pc',brand:'Alienware',name:'Aurora R16 prebuilt',price:1799,oldPrice:null,details:['RTX 4070','32GB RAM','1TB SSD'],gpu:'RTX 4070',ram:'32GB RAM',screen:'1TB SSD',use:['hardcore'],score:90,tag:'Upgrade ready',bestFor:'Streaming + high settings',image:imageSources.pc,url:'https://www.bestbuy.com/product/alienware-aurora-r16-desktop-14th-gen-intel-core-i7-14700kf-32gb-memory-nvidia-geforce-rtx-4070-1tb-ssd-black/6562056'},
  {id:'hp-omen-40l',category:'pc',brand:'HP',name:'OMEN 40L prebuilt',price:1399,oldPrice:null,details:['RTX 4070','32GB RAM','1TB SSD'],gpu:'RTX 4070',ram:'32GB RAM',screen:'1TB SSD',use:['moderate','hardcore'],score:88,tag:'Balanced tower',bestFor:'Gaming + creation',image:imageSources.pc,url:'https://www.bestbuy.com/product/hp-omen-40l-gaming-desktop-amd-ryzen-7-7700-32gb-ddr5-memory-nvidia-geforce-rtx-4070-super-1tb-ssd-black/6578846'},
  {id:'lenovo-legion-tower',category:'pc',brand:'Lenovo',name:'Legion Tower 5i prebuilt',price:1299,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:89,tag:'Quiet tower',bestFor:'Gaming + school',image:imageSources.pc,url:'https://www.bestbuy.com/product/lenovo-legion-tower-5i-gaming-desktop-intel-core-i5-14400f-16gb-memory-nvidia-geforce-rtx-4060-1tb-ssd-storm-grey/JJGYC8CXCG/sku/6576781'},
  {id:'acer-predator',category:'pc',brand:'Acer',name:'Predator Orion 5000',price:1699,oldPrice:null,details:['RTX 4070','32GB RAM','1TB SSD'],gpu:'RTX 4070',ram:'32GB RAM',screen:'1TB SSD',use:['hardcore'],score:86,tag:'Heavy hitter',bestFor:'High-refresh gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/acer-predator-orion-5000-gaming-desktop-intel-core-i7-13700f-32gb-memory-nvidia-geforce-rtx-4070-1tb-gen-4-ssd-black/6557512'},
  {id:'asus-rog-g16-entry',category:'pc',brand:'ASUS',name:'ROG G16 entry prebuilt',price:1099,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:90,tag:'Starter tower',bestFor:'1080p gaming + school',image:imageSources.pc,url:'https://www.bestbuy.com/site/searchpage.jsp?st=ASUS+ROG+desktop+RTX+4060'},
  {id:'asus-rog-g700',category:'pc',brand:'ASUS',name:'ROG G700 prebuilt',price:2199,oldPrice:null,details:['RTX 4080','32GB RAM','2TB SSD'],gpu:'RTX 4080',ram:'32GB RAM',screen:'2TB SSD',use:['hardcore'],score:95,tag:'Creator power',bestFor:'4K gaming + rendering',image:imageSources.pc,url:'https://www.bestbuy.com/product/asus-rog-g700-gaming-desktop-intel-core-ultra-7-265kf-2024-32gb-memory-nvidia-geforce-rtx-5080-16gb-2tb-storage-black/JJGGLH35TS'},
  {id:'msi-codex-entry',category:'pc',brand:'MSI',name:'Codex R entry prebuilt',price:999,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:94,tag:'MSI value pick',bestFor:'1080p gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/msi-codex-r-gaming-desktop-intel-core-i5-13400f-16gb-memory-nvidia-geforce-rtx-4060-1tb-ssd-black/J3P7TXP7Z3/sku/6568731'},
  {id:'msi-aegis-ti',category:'pc',brand:'MSI',name:'Aegis Ti5 prebuilt',price:2899,oldPrice:null,details:['RTX 4090','64GB RAM','2TB SSD'],gpu:'RTX 4090',ram:'64GB RAM',screen:'2TB SSD',use:['hardcore'],score:96,tag:'No-compromise',bestFor:'4K gaming + production',image:imageSources.pc,url:'https://www.bestbuy.com/site/searchpage.jsp?st=MSI+Aegis+RTX+4090'},
  {id:'alienware-aurora-entry',category:'pc',brand:'Alienware',name:'Aurora R16 entry prebuilt',price:1199,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:91,tag:'Alienware entry',bestFor:'1080p gaming + streaming',image:imageSources.pc,url:'https://www.bestbuy.com/site/searchpage.jsp?st=Alienware+Aurora+RTX+4060'},
  {id:'alienware-aurora-4090',category:'pc',brand:'Alienware',name:'Aurora R16 RTX 4090',price:3499,oldPrice:null,details:['RTX 4090','64GB RAM','2TB SSD'],gpu:'RTX 4090',ram:'64GB RAM',screen:'2TB SSD',use:['hardcore'],score:97,tag:'Maximum power',bestFor:'4K gaming + streaming',image:imageSources.pc,url:'https://www.bestbuy.com/site/searchpage.jsp?st=Alienware+Aurora+RTX+4090'},
  {id:'hp-victus-entry',category:'pc',brand:'HP',name:'Victus 15L prebuilt',price:999,oldPrice:null,details:['RTX 4060','16GB RAM','512GB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'512GB SSD',use:['light','moderate'],score:90,tag:'Budget tower',bestFor:'School + 1080p gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/hp-victus-15l-tg02-2347c-intel-core-i7-14700f-2-1-ghz-up-to-5-4-ghz-rtx-4060-32gb-1tb-ssd-windows-11-home-gaming-desktop-mica-silver/JXR7WYZFSG'},
  {id:'hp-omen-45l',category:'pc',brand:'HP',name:'OMEN 45L flagship',price:2999,oldPrice:null,details:['RTX 4090','64GB RAM','2TB SSD'],gpu:'RTX 4090',ram:'64GB RAM',screen:'2TB SSD',use:['hardcore'],score:95,tag:'Flagship tower',bestFor:'4K gaming + heavy creation',image:imageSources.pc,url:'https://www.bestbuy.com/product/hp-omen-45l-gaming-desktop-intel-core-i9-13900kf-kingston-fury-64-gb-memory-nvidia-geforce-rtx-4090-2tb-ssd-black/JJGGT9Q7WP/sku/6544863'},
  {id:'lenovo-legion-entry',category:'pc',brand:'Lenovo',name:'Legion Tower 5 entry',price:1099,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:91,tag:'Student-friendly',bestFor:'Gaming + homework',image:imageSources.pc,url:'https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+Legion+Tower+RTX+4060'},
  {id:'lenovo-legion-tower-7i',category:'pc',brand:'Lenovo',name:'Legion Tower 7i',price:2399,oldPrice:null,details:['RTX 4080','32GB RAM','2TB SSD'],gpu:'RTX 4080',ram:'32GB RAM',screen:'2TB SSD',use:['hardcore'],score:94,tag:'High-end tower',bestFor:'1440p/4K gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/lenovo-legion-tower-7i-gaming-desktop-intel-core-i9-14900kf-32gb-memory-nvidia-geforce-rtx-4080-super-1tb-ssd-storm-grey/JJGYCJZFG7/sku/6576779'},
  {id:'acer-nitro-entry-pc',category:'pc',brand:'Acer',name:'Nitro 50 prebuilt',price:1099,oldPrice:null,details:['RTX 4060','16GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'1TB SSD',use:['light','moderate'],score:92,tag:'Best starter PC',bestFor:'1080p gaming',image:imageSources.pc,url:'https://www.bestbuy.com/product/acer-nitro-50-gaming-desktop-intel-core-i5-12400f-16gb-ddr4-memory-nvidia-geforce-rtx-3060-512gb-ssd-1tb-hdd-black/JJ8V8Q4SGG/sku/6516393'},
  {id:'acer-predator-7000',category:'pc',brand:'Acer',name:'Predator Orion 7000',price:2599,oldPrice:null,details:['RTX 4080','32GB RAM','2TB SSD'],gpu:'RTX 4080',ram:'32GB RAM',screen:'2TB SSD',use:['hardcore'],score:93,tag:'Performance tower',bestFor:'4K gaming + editing',image:imageSources.pc,url:'https://www.bestbuy.com/product/acer-predator-orion-7000-gaming-desktop-intel-core-i7-14700-32gb-memory-nvidia-geforce-rtx-4080-2tb-hdd-1tb-ssd-black/JJ8V8QVRCR/sku/6609687'},
  {id:'asus-tuf-monitor',category:'monitor',brand:'ASUS',name:'TUF 27” Gaming Monitor',price:229,oldPrice:null,details:['27” QHD','165Hz','1ms response'],gpu:'27” QHD',ram:'165Hz',screen:'1ms response',use:['light','moderate','hardcore'],score:93,tag:'Screen upgrade',bestFor:'Smooth 1440p gaming',image:imageSources.monitor,url:'https://www.bestbuy.com/product/asus-tuf-vg27aqm5a-27-class-wqhd-gaming-led-monitor-169-black-27-viewable-fast-ips-led-backlight-2560-x-1440-95-dci-p3/JJGGLH7JX7/sku/10748439'},
  {id:'msi-mag-monitor',category:'monitor',brand:'MSI',name:'MAG 274QRF-QD',price:299,oldPrice:null,details:['27” QHD','165Hz','Rapid IPS'],gpu:'27” QHD',ram:'165Hz',screen:'Rapid IPS',use:['moderate','hardcore'],score:91,tag:'Color + speed',bestFor:'Gaming + editing',image:imageSources.monitor,url:'https://www.bestbuy.com/product/msi-mag-274qrf-qd-e2-27-qhd-180hz-1ms-quantum-dot-gaming-monitor-with-hdr400-displayport-hdmi-usb-c-black/J3P7TXYLHV/sku/6572172'},
  {id:'lenovo-l24e-monitor',category:'monitor',brand:'Lenovo',name:'L24e-40 Monitor',price:129,oldPrice:null,details:['24” FHD','100Hz','Eye comfort'],gpu:'24” FHD',ram:'100Hz',screen:'Eye comfort',use:['light'],score:89,tag:'Desk essential',bestFor:'Office + school',image:imageSources.monitor,url:'https://www.bestbuy.com/product/lenovo-l24e-40-23-8-monitor-169-1920-x-1080-va-100hz-4ms-1-hdmi-1-vga-black-gray/J39TL6294J/sku/12776907'},
  {id:'asus-gladius',category:'mouse',brand:'ASUS',name:'ROG Gladius III',price:79,oldPrice:null,details:['Wireless','19,000 DPI','Ergonomic'],gpu:'Wireless',ram:'19,000 DPI',screen:'Ergonomic',use:['light','moderate','hardcore'],score:91,tag:'Comfort pick',bestFor:'All-day control',image:imageSources.mouse,url:'https://www.bestbuy.com/product/asus-rog-gladius-iii-wireless-mouse-36k-dpi-6-buttons-2-4ghz-bluetooth-wired-wireless-black/JJG7VTQ9GQ/sku/11088391'},
  {id:'steelseries-rival',category:'mouse',brand:'SteelSeries',name:'Rival 3 Gen 2',price:39,oldPrice:null,details:['Wired','8,500 DPI','RGB zones'],gpu:'Wired',ram:'8,500 DPI',screen:'RGB zones',use:['light','moderate','hardcore'],score:93,tag:'Low-cost win',bestFor:'Fast everyday play',image:imageSources.mouse,url:'https://www.bestbuy.com/product/steelseries-rival-3-gen-2-wireless-optical-gaming-mouse-with-utlra-fast-clicks-wireless-black/J3GWPZ3CGS'},
  {id:'hyperx-cloud',category:'headset',brand:'HyperX',name:'Cloud III Headset',price:99,oldPrice:null,details:['Wired','Spatial audio','Detachable mic'],gpu:'Wired',ram:'Spatial audio',screen:'Detachable mic',use:['light','moderate','hardcore'],score:94,tag:'Clear chat',bestFor:'Gaming + voice chat',image:imageSources.headset,url:'https://www.bestbuy.com/product/item/JJGG7K862Z'},
  {id:'asus-delta',category:'headset',brand:'ASUS',name:'ROG Delta S',price:119,oldPrice:null,details:['USB-C','Hi-res audio','AI mic'],gpu:'USB-C',ram:'Hi-res audio',screen:'AI mic',use:['moderate','hardcore'],score:88,tag:'Immersive',bestFor:'Competitive sound',image:imageSources.headset,url:'https://www.bestbuy.com/product/asus-rog-delta-s-wired-gaming-headset-for-pc-mac-switch-playstation-and-others-with-ai-noise-canceling-mic-black/6527039?skuId=6527039'},
];

// Four additional models per category for every main brand. These are catalog
// entries for the prototype; a live data source can replace their estimated prices.
const modelFamilies = {
  ASUS:{pc:['ROG G22CH Plus','ROG G700','TUF GT501','ROG Strix GA35'],laptop:['ROG Strix G16','ROG Zephyrus G14','TUF Gaming F15','Vivobook Pro 16'],monitor:['TUF VG27AQ','ROG Swift PG279QM','ProArt PA278QV','TUF VG249Q1A'],mouse:['ROG Keris II','TUF M3 Gen II','ROG Chakram X','ROG Harpe Ace'],headset:['ROG Cetra II','TUF H3','ROG Theta 7.1','ROG Fusion II 500']},
  MSI:{pc:['Codex R Plus','Aegis ZS Plus','Infinite RS','MEG Aegis Ti5'],laptop:['Katana 15','Cyborg 15','Stealth 16','Raider GE68'],monitor:['G274QPF','MAG 271QPX','MPG 271QRX','MAG 325CQRXF'],mouse:['Clutch GM41','Clutch GM51','Clutch GM31','Clutch GM08'],headset:['IMMERSE GH50','IMMERSE GH20','CH40 Wireless','DS502 Gaming Headset']},
  Alienware:{pc:['Aurora R15','Aurora R16 Plus','Area-51 Desktop','Aurora Creator Edition'],laptop:['m18 R2','x16 R2','x14 R2','m16 R2 Plus'],monitor:['AW2524HF','AW2724DM','AW3423DWF','AW3225QF'],mouse:['AW610M','AW720M','AW320M','AW510M'],headset:['AW920H','AW720H','AW510H','AW310H']},
  Acer:{pc:['Nitro 50 Plus','Predator Orion 3000','Predator Orion 5000 Plus','Predator Orion 7000'],laptop:['Nitro V 16','Predator Helios Neo 16','Predator Triton Neo 16','Aspire 7'],monitor:['Nitro XV272U','Nitro KG241Y','Predator XB273U','Predator X27U'],mouse:['Nitro Mouse III','Predator Cestus 330','Predator Cestus 510','Nitro Mouse II'],headset:['Nitro Gaming Headset','Predator Galea 350','Predator Galea 500','Nitro H3 Headset']},
  Lenovo:{pc:['LOQ Tower','IdeaCentre Gaming 5','Legion Tower 5i Plus','Legion Tower 7i Plus'],laptop:['LOQ 15','Legion Pro 5i','Legion Pro 7i','Yoga Pro 9i'],monitor:['Legion R27q','Legion Y27qf','L27q-4A','ThinkVision P27h'],mouse:['Legion M300','Legion M600s','LOQ M100','Legion M500'],headset:['Legion H200','Legion H300','Legion H500','LOQ H200']},
  HP:{pc:['Victus 15L Plus','OMEN 25L','OMEN 40L Plus','OMEN 45L'],laptop:['Victus 15','Victus 16','OMEN Transcend 14','OMEN Transcend 16'],monitor:['OMEN 25i','OMEN 27q','X27q','M27f Gaming'],mouse:['OMEN Vector','OMEN Vector Essential','HP Pavilion Gaming Mouse','HyperX Pulsefire Haste'],headset:['OMEN Blast','HyperX Cloud Alpha','HyperX Cloud Stinger 2','HyperX Cirro Buds Pro']}
};

const categoryMeta = {
  pc:{prices:[1099,1399,2199,2999],step:35,details:[['RTX 4060','16GB RAM','1TB SSD'],['RTX 4070','32GB RAM','1TB SSD'],['RTX 4080','32GB RAM','2TB SSD'],['RTX 4090','64GB RAM','2TB SSD']],use:[['light','moderate'],['moderate','hardcore'],['hardcore'],['hardcore']],bestFor:['1080p gaming','1440p gaming','4K gaming','4K gaming + production'],tags:['Starter tower','Balanced tower','High-end tower','Flagship tower']},
  laptop:{prices:[899,1199,1599,2299],step:30,details:[['RTX 4060','16GB RAM','144Hz FHD'],['RTX 4070','16GB RAM','165Hz QHD'],['RTX 4070','32GB RAM','240Hz QHD'],['RTX 4080','32GB RAM','240Hz OLED']],use:[['light','moderate'],['moderate','hardcore'],['hardcore'],['hardcore']],bestFor:['1080p gaming + school','Gaming + daily work','High-refresh gaming','4K gaming + creation'],tags:['Best value','Balanced pick','Performance pick','Max power']},
  monitor:{prices:[179,249,399,699],step:8,details:[['24” FHD','144Hz','1ms response'],['27” QHD','165Hz','Rapid IPS'],['27” QHD','240Hz','HDR'],['32” 4K','144Hz','Mini LED']],use:[['light'],['light','moderate'],['moderate','hardcore'],['hardcore']],bestFor:['Office + casual gaming','1440p gaming','Competitive gaming','4K gaming + editing'],tags:['Desk essential','Sweet spot','Fast panel','Creator display']},
  mouse:{prices:[39,59,89,129],step:3,details:[['Wired','8,500 DPI','Ergonomic'],['Wireless','19,000 DPI','RGB'],['Wireless','26,000 DPI','Lightweight'],['Wireless','32,000 DPI','Pro sensor']],use:[['light'],['light','moderate'],['moderate','hardcore'],['hardcore']],bestFor:['Everyday control','Gaming + school','Fast competitive play','Tournament precision'],tags:['Low-cost win','Comfort pick','Fast clicks','Pro control']},
  headset:{prices:[49,79,119,199],step:4,details:[['Wired','Stereo audio','Boom mic'],['Wired','7.1 audio','Detachable mic'],['Wireless','Spatial audio','Clear chat'],['Wireless','Hi-res audio','Noise canceling']],use:[['light'],['light','moderate'],['moderate','hardcore'],['hardcore']],bestFor:['School + casual gaming','Gaming + voice chat','Wireless gaming','Immersive competitive sound'],tags:['Starter audio','Clear chat','Wireless pick','Premium sound']}
};

const catalogExpansion = Object.entries(modelFamilies).flatMap(([brand,categories], brandIndex) => Object.entries(categories).flatMap(([category,names]) => names.map((name,index) => {
  const meta = categoryMeta[category];
  const details = meta.details[index];
  const price = meta.prices[index] + brandIndex * meta.step;
  const safeId = `${brand}-${category}-${index}`.toLowerCase().replace(/[^a-z0-9]+/g,'-');
  return {id:`catalog-${safeId}`,category,brand,name,price,oldPrice:null,details,gpu:details[0],ram:details[1],screen:details[2],use:meta.use[index],score:86 + ((brandIndex + index * 3) % 10),tag:meta.tags[index],bestFor:meta.bestFor[index],image:imageSources[category],url:`https://www.bestbuy.com/site/searchpage.jsp?st=${encodeURIComponent(`${brand} ${name}`)}`};
})));

const products = [...baseProducts,...catalogExpansion];

// These are direct Best Buy CDN images matched to the exact product/SKU.
// Keep unmatched prototype entries photo-free until their exact listing is verified.
const verifiedImages = {
  'acer-nitro':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576934_sd.jpg',
  'msi-crosshair':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575343_sd.jpg',
  'msi-raider-18':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/7b12ebc9-a0da-4dee-b61a-8273e64a70b4.jpg;maxHeight=1000;maxWidth=1000?format=webp',
  'msi-stealth-18':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575347_sd.jpg',
  'msi-titan-18-5090':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/d3ddabfe-f1d8-4ddc-911d-05c31e8e93a3.jpg',
  'msi-raider-18-5090':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/23a9fc2c-58ff-4bd2-a783-15cd562ac97f.jpg;maxHeight=1000;maxWidth=1000?format=webp',
  'msi-stealth-18-5090':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575347_sd.jpg',
  'asus-tuf-monitor':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/7cfc9ca7-91be-4d90-8dee-96782395012d.jpg',
  'msi-mag-monitor':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572172_sd.jpg',
  'lenovo-l24e-monitor':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1277/12776907_sd.jpg',
  'steelseries-rival':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/40209e45-0c8b-4997-af64-426f11faac42.jpg',
  'asus-gladius':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1108/11088391_sd.jpg',
  'hyperx-cloud':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6542/6542541_sd.jpg',
  'asus-delta':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6527/6527039_sd.jpg',
  'asus-tuf':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/11110/11110728_sd.jpg',
  'asus-rog-g22':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6557/6557032_sd.jpg',
  'asus-rog-g700':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6613/6613430_sd.jpg',
  'msi-aegis':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6547/6547964_sd.jpg',
  'lenovo-legion':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575388_sd.jpg',
  'hp-omen':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6571/6571057_sd.jpg',
  'alienware-m16':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576922_sd.jpg',
  'alienware-aurora':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6562/6562056_sd.jpg',
  'hp-omen-40l':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578846_sd.jpg',
  'hp-omen-45l':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544863_sd.jpg',
  'hp-victus-entry':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1270/12702096_sd.jpg',
  'lenovo-legion-tower':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576781_sd.jpg',
  'lenovo-legion-tower-7i':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576779_sd.jpg',
  'acer-predator':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6557/6557512_sd.jpg',
  'acer-nitro-entry-pc':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6516/6516393_sd.jpg',
  'acer-predator-7000':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6609/6609687_sd.jpg',
  'asus-zephyrus':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6570/6570222_sd.jpg',
  'acer-aspire':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1021/10213020_sd.jpg',
  'msi-codex-entry':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6568/6568731_sd.jpg',
  'catalog-asus-laptop-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572156_sd.jpg',
  'catalog-asus-laptop-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6570/6570271_sd.jpg',
  'catalog-msi-laptop-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6606/6606280_sd.jpg',
  'catalog-msi-laptop-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6532/6532164_sd.jpg',
  'catalog-msi-laptop-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534581_sd.jpg',
  'catalog-msi-laptop-3':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544875_sd.jpg',
  'catalog-asus-pc-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6557/6557032_sd.jpg',
  'catalog-asus-pc-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6613/6613430_sd.jpg',
  'catalog-msi-pc-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1229/12293612_sd.jpg',
  'catalog-lenovo-pc-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6642/6642946_sd.jpg',
  'catalog-lenovo-pc-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6521/6521129_sd.jpg',
  'catalog-alienware-pc-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6545/6545510_sd.jpg',
  'catalog-asus-monitor-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6440/6440612_sd.jpg',
  'catalog-msi-monitor-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544808_sd.jpg',
  'catalog-alienware-monitor-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1192/11920726_sd.jpg',
  'catalog-acer-monitor-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1019/10197268_sd.jpg',
  'catalog-lenovo-monitor-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1267/12671433_sd.jpg',
  'catalog-asus-mouse-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1114/11143033_sd.jpg',
  'catalog-msi-mouse-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482755_sd.jpg',
  'catalog-alienware-mouse-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6382/6382729_sd.jpg',
  'catalog-acer-mouse-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1119/11199070_sd.jpg',
  'catalog-msi-headset-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482765_sd.jpg',
  'catalog-alienware-headset-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6517/6517083_sd.jpg',
  'catalog-acer-headset-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1257/12570705_sd.jpg',
  'catalog-asus-pc-3':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6408/6408484_rd.jpg;maxHeight=1000;maxWidth=1000?format=webp',
  'catalog-msi-pc-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6616/6616854_sd.jpg',
  'catalog-msi-pc-3':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6518/6518180_sd.jpg',
  'catalog-alienware-pc-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1257/12574853_sd.jpg',
  'catalog-asus-laptop-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1274/12743457_sd.jpg',
  'catalog-asus-laptop-3':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6543/6543968_sd.jpg',
  'catalog-alienware-laptop-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572635_sd.jpg',
  'catalog-hp-laptop-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6672/6672941_sd.jpg',
  'catalog-asus-monitor-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/4854/4854304_sd.jpg',
  'catalog-msi-monitor-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1256/12564216_sd.jpg',
  'catalog-alienware-monitor-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6536/6536990_sd.jpg',
  'catalog-acer-monitor-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1128/11287487_sd.jpg',
  'catalog-asus-mouse-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1107/11078577_sd.jpg',
  'catalog-alienware-mouse-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6506/6506431_sd.jpg',
  'catalog-lenovo-mouse-0':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6476/6476527_sd.jpg',
  'catalog-msi-headset-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482760_sd.jpg',
  'catalog-alienware-headset-2':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6408/6408627_sd.jpg',
  'catalog-acer-headset-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1310/13104920_sd.jpg'
  , 'catalog-hp-pc-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5dd1f2b8-6eed-4be6-82ce-8bef6997de7f.jpg;maxHeight=1000;maxWidth=1000?format=webp'
  , 'catalog-acer-pc-1':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6516/6516391_sd.jpg;maxHeight=1000;maxWidth=1000?format=webp'
  , 'asus-delta':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/52e88af7-b036-4309-b8e7-e4e19c8d7924.jpg;maxHeight=1000;maxWidth=1000?format=webp'
  , 'catalog-msi-headset-3':'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482756_sd.jpg;maxHeight=1000;maxWidth=1000?format=webp'
};
const officialImages = {
  'catalog-hp-headset-3':'https://row.hyperx.com/cdn/shop/files/hyperx_cirro_buds_pro_blue_727a6aa_main_1.jpg?v=1793386606',
  'catalog-acer-headset-3':'https://static2-ecemea.acer.com/media/catalog/product/_/_/________a__acer-nitro-headset-nhw820-main_np.hds1a.008.png'
};
const verifiedUrls = {
  'catalog-asus-laptop-0':'https://www.bestbuy.com/product/asus-rog-strix-g16-16-240hz-qhd-gaming-laptop-intel-core-i9-14900hx-32gb-memory-nvidia-geforce-rtx-4070-1tb-ssd-eclipse-gray/JJGGLRTL6K/sku/6572156',
  'catalog-asus-laptop-1':'https://www.bestbuy.com/product/asus-rog-zephyrus-g14-14-oled-3k-120hz-gaming-laptop-amd-ryzen-9-8945hs-32gb-lpddr5x-nvidia-geforce-rtx-4070-1tb-ssd-platinum-white/6570271',
  'catalog-msi-laptop-0':'https://www.bestbuy.com/product/msi-katana-15-15-6-144hz-fhd-gaming-laptop-intel-core-i7-13620h-with-16gb-memory-rtx-4060-1tb-ssd-black/J3P7TX9PRJ/sku/6606280',
  'catalog-msi-laptop-1':'https://www.bestbuy.com/product/msi-cyborg-15-6-144hz-gaming-laptop-intel-core-i7-nvidia-geforce-rtx-4060-with-8gb-ram-and-512gb-ssd-black/J3P7TXGF5Z/sku/6532164',
  'catalog-msi-laptop-2':'https://www.bestbuy.com/product/msi-stealth-16-144hz-fhd-gaming-laptop-intel-core-i7-13620h-nvidia-geforce-rtx-4070-with-32gb-ram-and-1tb-ssd-blue/6534581',
  'catalog-msi-laptop-3':'https://www.bestbuy.com/product/msi-raider-ge68-hx-13v-16-gaming-laptop-intel-core-i9-13980hx-with-32gb-memory-nvidia-geforce-rtx-4070-2tb-ssd-core-black/J3P7TXLQP5/sku/6544875',
  'catalog-asus-pc-0':'https://www.bestbuy.com/product/asus-rog-compact-10l-gaming-desktop-intel-core-i7-13700f-with-16gb-memory-nvidia-geforce-rta-4070-1tb-ssd-gray/JJGGLRY7GV/sku/6557032',
  'catalog-asus-pc-1':'https://www.bestbuy.com/product/asus-rog-g700-gaming-desktop-intel-core-ultra-7-265kf-2024-32gb-memory-nvidia-geforce-rtx-5070-12gb-2tb-ssd-storage-black/6613430',
  'catalog-msi-pc-1':'https://www.bestbuy.com/product/msi-aegis-zs-gaming-desktop-amd-r7-8700f-2024-32gb-memory-nvidia-geforce-rtx-5070ti-2tb-storage-black/J3P7TXQZVK/sku/12293612',
  'catalog-lenovo-pc-0':'https://www.bestbuy.com/product/lenovo-loq-tower-gaming-desktop-amd-ryzen-7-8745hx-16gb-ram-nvidia-geforce-rtx-5060-1tb-ssd-luna-grey/JJGH3SPZLF/sku/6642946',
  'catalog-lenovo-pc-1':'https://www.bestbuy.com/product/lenovo-ideacentre-gaming-5i-gaming-desktop-intel-core-i7-12700-16gb-memory-nvidia-geforce-rtx-3060-lhr-512gb-ssd-raven-black/6521129',
  'catalog-alienware-pc-0':'https://www.bestbuy.com/product/alienware-aurora-r15-gaming-desktop-13th-gen-intel-core-i7-16gb-memory-nvidia-geforce-rtx-4070-1tb-ssd-liquid-cooling-lunar-light/J3K4L6JYFC/sku/6545510',
  'catalog-asus-monitor-0':'https://www.bestbuy.com/product/asus-27-lcd-monitor-with-hdr-displayport-hdmi-black/6440612',
  'catalog-msi-monitor-0':'https://www.bestbuy.com/product/msi-g274qpfqd-27-lcd-qhd-170hz-1ms-g-sync-compatible-gaming-monitor-displayporttype-c-hdmi-black/6544808',
  'catalog-alienware-monitor-1':'https://www.bestbuy.com/product/alienware-aw2724dm-gaming-monitor-27-qhd-180hz-w-overclock-amd-freesync-premium-pro-nvidia-g-sync-vesa-display-b-black-silver/J3K4L6CWHG/sku/11920726',
  'catalog-acer-monitor-0':'https://www.bestbuy.com/product/acer-refurbished-nitro-xv272u-v3bmiiprx-27-lcd-monitor-180hz-wqhd-2560x1440-ips-1ms-response-time-black/J39TL9FG3Z/sku/10197268',
  'catalog-lenovo-monitor-0':'https://www.bestbuy.com/product/lenovo-legion-r27q-30-27-monitor-2560x1440-2hdmi-1dp-350nit-165hz-ips-5ms-black/J39TL6CH42/sku/12671433',
  'catalog-asus-mouse-0':'https://www.bestbuy.com/product/asus-rog-keris-ii-wireless-gaming-mouse-64g-42k-dpi-rog-switches-speednova-wireless-bluetooth-wireless-black/JJGGLH345F/sku/11143033',
  'catalog-msi-mouse-0':'https://www.bestbuy.com/product/msi-clutch-gm41-wired-optical-gaming-mouse-wired-black/J3P7TXCPKX/sku/6482755',
  'catalog-alienware-mouse-0':'https://www.bestbuy.com/product/alienware-aw610m-l-wired-wireless-optical-gaming-mouse-with-rgb-lighting-wireless-lunar-light/J3K4L94Y7R/sku/6382729',
  'catalog-acer-mouse-0':'https://www.bestbuy.com/product/acer-nitro-gaming-mouse-iii--nmw200--gp-mce11-02n-wired-gold/JXJ9WTV99F/sku/11199070',
  'catalog-msi-headset-0':'https://www.bestbuy.com/product/msi-immerse-wired-gaming-headset-black/J3P7TX724T/sku/6482765',
  'catalog-alienware-headset-0':'https://www.bestbuy.com/product/alienware-stereo-wireless-gaming-headset-aw920h-lunar-light/J3K4L67TJ8/sku/6517083',
  'catalog-acer-headset-0':'https://www.bestbuy.com/product/acer-nitro-gaming-headset-ii-over-ear-design-with-rgb-lights-black/JJ8V8Q5Z9F/sku/12570705',
  'catalog-asus-pc-3':'https://www.bestbuy.com/product/asus-rog-strix-ga35-gaming-desktop-amd-ryzen-9-3950x-32gb-memory-nvidia-geforce-rtx-2080-ti-2tb-hdd-1tb-ssd-star-black/JJ8Q7R3JPG/sku/6408484',
  'catalog-msi-pc-2':'https://www.bestbuy.com/product/msi-infinite-rs-ai-gaming-desktop-intel-ultra-9-285k-64gb-memory-nvidia-geforce-rtx-5090-2tb-ssd-black/J3P7TXR72P/sku/6616854',
  'catalog-msi-pc-3':'https://www.bestbuy.com/product/msi-meg-aegis-ti5-12th-gaming-desktop-intel-i9-12900k-64-gb-memory-nvidia-geforce-rtx-3070-ti-2-tb-hdd-black/J3P7TX3TWH/sku/6518180',
  'catalog-alienware-pc-2':'https://www.bestbuy.com/product/alienware-area-51-gaming-desktop-intel-core-ultra-9-series-2-2024-32gb-memory-nvidia-geforce-rtx-5080-16gb-2tb-storage-lunar-silver/J3K4L6J9C7/sku/12574853',
  'catalog-asus-laptop-2':'https://www.bestbuy.com/product/asus-tuf-gaming-f15-15-6-fhd-intel-core-i9-13900h-2-6-ghz-16gb-1tb-ssd-nvidia-geforce-rtx-4060-windows-11-home-laptop-gray/JXR7WYXH7G/sku/12743457',
  'catalog-asus-laptop-3':'https://www.bestbuy.com/product/asus-vivobook-pro-16-oled-k6602-16-laptop-intel-core-i9-with-16gb-memory-nvidia-geforce-rtx-4060-with-8gb-1tb-ssd-quiet-blue/6543968',
  'catalog-alienware-laptop-0':'https://www.bestbuy.com/product/alienware-m18-r2-18-2-5k-gaming-laptop-intel-core-i9-14900hx-2024-32gb-ram-nvidia-geforce-rtx-4070-1tb-storage-dark-metallic-moon/J3K4L626YK/sku/6572635',
  'catalog-hp-laptop-2':'https://www.bestbuy.com/product/hp-omen-transcend-14-120hz-3k-oled-gaming-laptop-intel-core-ultra-7-2025-16gb-memory-nvidia-geforce-rtx-5060-1tb-ssd-shadow-black/J3YH845WJT/sku/6672941',
  'catalog-asus-monitor-1':'https://www.bestbuy.com/product/asus-27-ips-led-hd-g-sync-monitor/4854304',
  'catalog-msi-monitor-1':'https://www.bestbuy.com/product/msi-mag271qpxqdolede2-27-oled-qhd-240hz-0-03ms-adaptive-syncgaming-monitor-with-hdr400-displayport-hdmi-usb-c-black/J3P7TXPH9Z/sku/12564216',
  'catalog-alienware-monitor-2':'https://www.bestbuy.com/product/alienware-aw3423dwf-34-qd-oled-curved-165hz-1-ms-ultrawide-freesync-gaming-monitor-with-hdr-hdmiusb-dark-side-of-the-moon/J3K4L6CGVW/sku/6536990',
  'catalog-acer-monitor-2':'https://www.bestbuy.com/product/acer-predator-xb273u-x1bmiiprx-27-wqhd-gaming-monitor-amd-freesync-premium-hdr400-0-5ms-200hz/JJ8V8HGSQW/sku/11287487',
  'catalog-asus-mouse-2':'https://www.bestbuy.com/product/asus-rog-chakram-x-wired-or-wireless-optical-gaming-mouse-with-aura-sync-rgb-lighting-wired-translucent-black-and-silver/JJG7VTVVL8/sku/11078577',
  'catalog-alienware-mouse-1':'https://www.bestbuy.com/product/alienware-aw720m-tri-mode-wireless-gaming-ambidextrous-mouse-wireless-lunar-light/J3K4L67H5R/sku/6506431',
  'catalog-lenovo-mouse-0':'https://www.bestbuy.com/product/lenovo-legion-m300-wired-optical-gaming-ambidextrous-mouse-with-rgb-lighting-wired-black/JJ853YXZ5Y/sku/6476527',
  'catalog-msi-headset-1':'https://www.bestbuy.com/product/msi-immerse-wired-gaming-headset-black/J3P7TXCKKX/sku/6482760',
  'catalog-alienware-headset-2':'https://www.bestbuy.com/product/alienware-aw510h-wired-7-1-gaming-headset-dark-side-of-the-moon/J3K4L94YCL/sku/6408627',
  'catalog-acer-headset-1':'https://www.bestbuy.com/product/acer-predator-galea-370-wired-gaming-headset-50mm-drivers-virtual-7-1-surround-sound-enc-mic-usb-phr350-black/JJ8V8HYSX3/sku/13104920',
  'catalog-hp-pc-1':'https://www.bestbuy.com/product/hp-omen-25l-gaming-desktop-intel-core-i5-14400f-2024-32gb-ddr5-memory-nvidia-geforce-rtx-4060-1tb-ssd-snow-white/JJGS9TF7ZG/sku/6573318',
  'catalog-acer-pc-1':'https://www.bestbuy.com/product/acer-predator-orion-3000-gaming-desktop-intel-core-i7-12700f-16gb-ddr4-nvidia-geforce-rtx-3070-1tb-ssd-1tb-hdd-black/JJ8V8Q4S8W/sku/6516391',
  'asus-delta':'https://www.bestbuy.com/site/asus-rog-delta-s-wired-gaming-headset-for-pc-mac-switch-playstation-and-others-with-ai-noise-canceling-mic-black/6527039.p?skuId=6527039',
  'catalog-msi-headset-3':'https://www.bestbuy.com/product/msi-ds502-wired-gaming-headset-black/6482756',
  'catalog-acer-headset-3':'https://www.bestbuy.com/site/acer-nitro-wired-gaming-headset-black/6313016.p?skuId=6313016'
};
const verifiedOverrides = {
  'catalog-asus-pc-0':{name:'ROG G22CH',details:['RTX 4070','16GB RAM','1TB SSD'],gpu:'RTX 4070',ram:'16GB RAM',screen:'1TB SSD'},
  'catalog-asus-pc-1':{name:'ROG G700',details:['RTX 5070','32GB RAM','2TB SSD'],gpu:'RTX 5070',ram:'32GB RAM',screen:'2TB SSD'},
  'catalog-msi-pc-1':{name:'Aegis ZS',details:['RTX 5070 Ti','32GB RAM','2TB SSD'],gpu:'RTX 5070 Ti',ram:'32GB RAM',screen:'2TB SSD'},
  'catalog-lenovo-pc-0':{name:'LOQ Tower',details:['RTX 5060','16GB RAM','1TB SSD'],gpu:'RTX 5060',ram:'16GB RAM',screen:'1TB SSD'},
  'catalog-lenovo-pc-1':{name:'IdeaCentre Gaming 5i',details:['RTX 3060','16GB RAM','512GB SSD'],gpu:'RTX 3060',ram:'16GB RAM',screen:'512GB SSD'},
  'catalog-alienware-pc-0':{name:'Aurora R15',details:['RTX 4070','16GB RAM','1TB SSD'],gpu:'RTX 4070',ram:'16GB RAM',screen:'1TB SSD'},
  'catalog-asus-monitor-0':{name:'TUF Gaming VG27AQ',details:['27” QHD','165Hz','1ms response'],gpu:'27” QHD',ram:'165Hz',screen:'1ms response'},
  'catalog-msi-monitor-0':{name:'G274QPF-QD',details:['27” QHD','170Hz','1ms response'],gpu:'27” QHD',ram:'170Hz',screen:'1ms response'},
  'catalog-alienware-monitor-1':{name:'AW2724DM',details:['27” QHD','180Hz','G-SYNC'],gpu:'27” QHD',ram:'180Hz',screen:'G-SYNC'},
  'catalog-acer-monitor-0':{name:'Nitro XV272U',details:['27” QHD','180Hz','1ms response'],gpu:'27” QHD',ram:'180Hz',screen:'1ms response'},
  'catalog-lenovo-monitor-0':{name:'Legion R27Q-30',details:['27” QHD','165Hz','0.5ms response'],gpu:'27” QHD',ram:'165Hz',screen:'0.5ms response'},
  'catalog-asus-mouse-0':{name:'ROG Keris II',details:['Wireless','42,000 DPI','64g design'],gpu:'Wireless',ram:'42,000 DPI',screen:'64g design'},
  'catalog-msi-mouse-0':{name:'Clutch GM41',details:['Wired','Optical sensor','Lightweight'],gpu:'Wired',ram:'Optical sensor',screen:'Lightweight'},
  'catalog-alienware-mouse-0':{name:'AW610M-L',details:['Wireless','RGB lighting','Wired/wireless'],gpu:'Wireless',ram:'RGB lighting',screen:'Wired/wireless'},
  'catalog-acer-mouse-0':{name:'Nitro Gaming Mouse III',details:['Wired','Up to 7,200 DPI','6 programmable buttons'],gpu:'Wired',ram:'Up to 7,200 DPI',screen:'6 programmable buttons'},
  'catalog-msi-headset-0':{name:'Immerse GH50',details:['Wired','Stereo audio','Boom mic'],gpu:'Wired',ram:'Stereo audio',screen:'Boom mic'},
  'catalog-alienware-headset-0':{name:'AW920H',details:['Wireless','Dolby Atmos','Active noise canceling'],gpu:'Wireless',ram:'Dolby Atmos',screen:'Active noise canceling'},
  'catalog-acer-headset-0':{name:'Nitro Gaming Headset II',details:['Wired','50mm drivers','RGB lighting'],gpu:'Wired',ram:'50mm drivers',screen:'RGB lighting'},
  'catalog-asus-pc-3':{name:'ROG Strix GA35',details:['RTX 2080 Ti','32GB RAM','1TB SSD + 2TB HDD'],gpu:'RTX 2080 Ti',ram:'32GB RAM',screen:'1TB SSD + 2TB HDD'},
  'catalog-msi-pc-2':{name:'Infinite RS AI',details:['RTX 5090','64GB RAM','2TB SSD'],gpu:'RTX 5090',ram:'64GB RAM',screen:'2TB SSD'},
  'catalog-msi-pc-3':{name:'MEG Aegis Ti5',details:['RTX 3070 Ti','64GB RAM','2TB HDD'],gpu:'RTX 3070 Ti',ram:'64GB RAM',screen:'2TB HDD'},
  'catalog-alienware-pc-2':{name:'Area-51 Desktop',details:['RTX 5080','32GB RAM','2TB SSD'],gpu:'RTX 5080',ram:'32GB RAM',screen:'2TB SSD'},
  'catalog-asus-laptop-2':{name:'TUF Gaming F15',details:['RTX 4060','16GB RAM','144Hz FHD'],gpu:'RTX 4060',ram:'16GB RAM',screen:'144Hz FHD'},
  'catalog-asus-laptop-3':{name:'Vivobook Pro 16 OLED',details:['RTX 4060','16GB RAM','16” OLED'],gpu:'RTX 4060',ram:'16GB RAM',screen:'16” OLED'},
  'catalog-alienware-laptop-0':{name:'m18 R2',details:['RTX 4070','32GB RAM','18” 2.5K'],gpu:'RTX 4070',ram:'32GB RAM',screen:'18” 2.5K'},
  'catalog-hp-laptop-2':{name:'OMEN Transcend 14',details:['RTX 5060','16GB RAM','3K OLED 120Hz'],gpu:'RTX 5060',ram:'16GB RAM',screen:'3K OLED 120Hz'},
  'catalog-asus-monitor-1':{name:'ROG Swift PG279Q',details:['27” QHD','165Hz','G-SYNC'],gpu:'27” QHD',ram:'165Hz',screen:'G-SYNC'},
  'catalog-msi-monitor-1':{name:'MAG 271QPX QD-OLED',details:['27” QHD OLED','240Hz','0.03ms'],gpu:'27” QHD OLED',ram:'240Hz',screen:'0.03ms'},
  'catalog-alienware-monitor-2':{name:'AW3423DWF',details:['34” ultrawide OLED','165Hz','0.1ms'],gpu:'34” ultrawide OLED',ram:'165Hz',screen:'0.1ms'},
  'catalog-acer-monitor-2':{name:'Predator XB273U',details:['27” QHD','200Hz','0.5ms'],gpu:'27” QHD',ram:'200Hz',screen:'0.5ms'},
  'catalog-asus-mouse-2':{name:'ROG Chakram X',details:['Wired / wireless','RGB lighting','Optical sensor'],gpu:'Wired / wireless',ram:'RGB lighting',screen:'Optical sensor'},
  'catalog-alienware-mouse-1':{name:'AW720M',details:['Tri-mode wireless','26,000 DPI','Ambidextrous'],gpu:'Tri-mode wireless',ram:'26,000 DPI',screen:'Ambidextrous'},
  'catalog-lenovo-mouse-0':{name:'Legion M300',details:['Wired','RGB lighting','Ambidextrous'],gpu:'Wired',ram:'RGB lighting',screen:'Ambidextrous'},
  'catalog-msi-headset-1':{name:'Immerse GH20',details:['Wired','Clear microphone','Stereo audio'],gpu:'Wired',ram:'Clear microphone',screen:'Stereo audio'},
  'catalog-alienware-headset-2':{name:'AW510H',details:['Wired','7.1 audio','Retractable mic'],gpu:'Wired',ram:'7.1 audio',screen:'Retractable mic'},
  'catalog-acer-headset-1':{name:'Predator Galea 370',details:['Wired','Virtual 7.1','50mm drivers'],gpu:'Wired',ram:'Virtual 7.1',screen:'50mm drivers'},
  'catalog-hp-pc-1':{name:'OMEN 25L',details:['RTX 4060','32GB RAM','1TB SSD'],gpu:'RTX 4060',ram:'32GB RAM',screen:'1TB SSD'},
  'catalog-acer-pc-1':{name:'Predator Orion 3000',details:['RTX 3070','16GB RAM','1TB SSD + 1TB HDD'],gpu:'RTX 3070',ram:'16GB RAM',screen:'1TB SSD + 1TB HDD'},
  'catalog-hp-headset-3':{brand:'HyperX',name:'Cirro Buds Pro',details:['Wireless','Hybrid ANC','35-hour battery'],gpu:'Wireless',ram:'Hybrid ANC',screen:'35-hour battery'},
  'catalog-msi-headset-3':{name:'DS502 Gaming Headset',details:['Wired','Stereo audio','Adjustable mic'],gpu:'Wired',ram:'Stereo audio',screen:'Adjustable mic'},
  'catalog-acer-headset-3':{name:'Nitro Gaming Headset',details:['Wired','50mm drivers','Noise-canceling mic'],gpu:'Wired',ram:'50mm drivers',screen:'Noise-canceling mic'}
};
const referenceImages = {
  pc:[
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6578/6578846_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6557/6557032_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6613/6613430_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6562/6562056_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6545/6545510_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1257/12574853_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6616/6616854_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6408/6408484_sd.jpg'
  ],
  laptop:[
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576934_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575343_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/11110/11110728_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6575/6575388_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6571/6571057_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6576/6576922_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572156_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6570/6570271_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6606/6606280_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6532/6532164_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6534/6534581_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544875_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572635_sd.jpg'
  ],
  monitor:[
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/7cfc9ca7-91be-4d90-8dee-96782395012d.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6572/6572172_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1277/12776907_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6440/6440612_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6544/6544808_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1192/11920726_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1019/10197268_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1267/12671433_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/4854/4854304_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1256/12564216_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6536/6536990_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1128/11287487_sd.jpg'
  ],
  mouse:[
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/40209e45-0c8b-4997-af64-426f11faac42.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1108/11088391_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1114/11143033_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482755_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6382/6382729_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1119/11199070_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1107/11078577_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6506/6506431_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6476/6476527_sd.jpg'
  ],
  headset:[
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6542/6542541_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6527/6527039_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482765_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6482/6482760_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6517/6517083_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6408/6408627_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1257/12570705_sd.jpg',
    'https://pisces.bbystatic.com/image2/BestBuy_US/images/products/1310/13104920_sd.jpg'
  ]
};
const referencePositions = {pc:0,laptop:0,monitor:0,mouse:0,headset:0};
const priceCheckedDate = 'December 4, 2026';
products.forEach(product => {
  Object.assign(product, verifiedOverrides[product.id] || {});
  product.imageVerified = Boolean(verifiedImages[product.id]);
  product.imageSource = product.imageVerified ? 'Best Buy photo' : officialImages[product.id] ? 'Official HyperX photo · Best Buy listing not found' : 'Best Buy reference · exact SKU pending';
  const referencePool = referenceImages[product.category] || [];
  const referencePosition = referencePositions[product.category] || 0;
  referencePositions[product.category] = referencePosition + 1;
  product.image = verifiedImages[product.id] || officialImages[product.id] || referencePool[referencePosition % referencePool.length];
  product.fallbackImage = referencePool[(referencePosition + 1) % referencePool.length] || product.image;
  if (product.fallbackImage === product.image) {
    product.fallbackImage = referencePool[(referencePosition + 2) % referencePool.length] || product.image;
  }
  product.url = verifiedUrls[product.id] || product.url;
  product.lastChecked = priceCheckedDate;
});

const useCopy = {
  light:'For light gaming and office work, prioritize a comfortable keyboard, 16GB RAM, and a screen you’ll enjoy looking at.',
  moderate:'For gaming with some office work, look for a dedicated GPU, 16GB RAM, and a fast 144Hz+ display.',
  hardcore:'For serious gaming, put the biggest share of your budget into the GPU, then check cooling and the display.'
};
let state = window.techSimplifiedStorage ? window.techSimplifiedStorage.loadState() : {budget:1200,use:'light',brand:'all',category:'all',search:'',guard:true,compare:[],priorities:['speed'],saved:[],showSaved:false};
const $ = (selector) => document.querySelector(selector);
const money = (num) => `$${num.toLocaleString('en-US')}`;
const saveState = () => window.techSimplifiedStorage?.saveState(state);
const priorityLabels = {battery:'Battery life',speed:'Speed / performance',comfort:'Comfort / experience'};

function priorityBonus(product){
  const text = `${product.name} ${product.details.join(' ')} ${product.bestFor}`.toLowerCase();
  return (state.priorities || []).reduce((bonus, priority) => {
    if(priority === 'battery' && /battery|wireless|portable|laptop|hours/.test(text)) return bonus + 8;
    if(priority === 'speed' && /rtx|hz|ssd|dpi|oled|fast|performance|gaming/.test(text)) return bonus + 8;
    if(priority === 'comfort' && /ergonomic|quiet|oled|wireless|noise|eye|lightweight|comfort/.test(text)) return bonus + 8;
    return bonus;
  }, 0);
}

function prioritySummary(){
  const labels = (state.priorities || []).map(priority => priorityLabels[priority]).filter(Boolean);
  return labels.length ? ` <strong>Priority focus:</strong> ${labels.join(' + ')}.` : '';
}

function renderProducts(){
  const grid = $('#productGrid');
  const filtered = products.filter(product => {
    const searchText = `${product.brand} ${product.name} ${product.category} ${product.details.join(' ')}`.toLowerCase();
    const fitsBudget = state.guard ? product.price <= state.budget : true;
    const browsingCatalog = state.category !== 'all' || state.brand !== 'all';
    const useMatches = browsingCatalog || product.use.includes(state.use);
    const savedMatches = !state.showSaved || (state.saved || []).includes(product.id);
    return fitsBudget && useMatches && savedMatches && (state.category === 'all' || product.category === state.category) && (state.brand === 'all' || product.brand === state.brand) && searchText.includes(state.search.toLowerCase());
  }).sort((a,b) => ((b.score + priorityBonus(b)) - (a.score + priorityBonus(a))) || (a.price - b.price));
  $('#resultCount').textContent = `${String(filtered.length).padStart(2,'0')} picks`;
  grid.innerHTML = filtered.map(productCard).join('');
  $('#emptyState').classList.toggle('hidden', filtered.length > 0);
  grid.classList.toggle('hidden', filtered.length === 0);
  document.querySelectorAll('[data-compare]').forEach(button => button.addEventListener('click', (event) => { event.stopPropagation(); toggleCompare(button.dataset.compare); }));
  document.querySelectorAll('[data-save]').forEach(button => button.addEventListener('click', (event) => { event.stopPropagation(); toggleSaved(button.dataset.save); }));
  document.querySelectorAll('[data-product-id]').forEach(card => card.addEventListener('click', () => showProductDetails(card.dataset.productId)));
  updateShortlistButton();
}

function productCard(product){
  const compared = state.compare.includes(product.id);
  const saved = (state.saved || []).includes(product.id);
  const fallbackClass = `device ${product.brand.toLowerCase().replace(/[^a-z]/g,'')}`;
  const visual = product.image ? `<img class="product-image" src="${product.image}" data-fallback="${product.fallbackImage || ''}" alt="${product.imageSource || 'Product photo'} for ${product.name}" loading="eager" decoding="async" onload="this.classList.add('is-loaded')" onerror="if(this.dataset.fallback && this.dataset.tried !== '1'){this.dataset.tried='1';this.src=this.dataset.fallback}else{this.style.display='none';this.nextElementSibling.classList.add('show-fallback')}" /><div class="${fallbackClass}"></div>${product.imageSource ? `<span class="image-source-note">${product.imageSource}</span>` : ''}` : `<div class="product-image-placeholder"><span>${product.category}</span><small>Best Buy photo pending verification</small></div>`;
  return `<article class="product-card ${compared ? 'selected-compare':''}" data-product-id="${product.id}" data-product="${product.name}"><div class="card-top"><span class="brand-pill">${product.brand} · ${product.category}</span><span class="match-pill">${product.score}% match</span></div><div class="product-actions"><button class="icon-button ${saved ? 'save-active':''}" data-save="${product.id}" aria-label="${saved?'Remove':'Save'} ${product.name} ${saved?'from':'to'} shortlist">${saved ? '★' : '☆'}</button><button class="icon-button ${compared ? 'compare-active':''}" data-compare="${product.id}" aria-label="${compared?'Remove':'Add'} ${product.name} ${compared?'from':'to'} compare">↔</button></div><div class="product-visual">${visual}</div><h4>${product.name}</h4><div class="product-meta">${product.details.map(detail=>`<span>${detail}</span>`).join('')}</div><div class="product-bottom"><div class="product-price">${money(product.price)}<small>${product.oldPrice ? `was ${money(product.oldPrice)}` : 'estimated current price'}</small><small class="price-checked">Checked ${product.lastChecked}</small></div><a class="purchase-button" href="${product.url}" target="_blank" rel="noreferrer" title="Check live seller price for ${product.name}" onclick="event.stopPropagation()">Check live price <span>↗</span></a></div></article>`;
}

function escapeText(value){
  return String(value).replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
}

function getProductProsCons(product){
  const withinBudget = product.price <= state.budget;
  const pros = [
    {label:product.bestFor, score:Math.min(96, product.score)},
    {label:`${product.details[0]} for performance`,score:Math.min(92, 64 + product.score % 28)},
    {label:withinBudget ? `Fits your ${money(state.budget)} budget` : 'More power, higher cost',score:withinBudget ? 88 : 58}
  ];
  const categoryWatchout = {
    pc:'Check the exact prebuilt parts and upgrade room.',
    laptop:'Cooling, battery life, and weight can vary by model.',
    monitor:'Check the ports and whether your computer can reach its refresh rate.',
    mouse:'Shape and hand comfort are personal, so try the fit if possible.',
    headset:'Microphone quality and comfort can vary during long sessions.',
    phone:'Battery and camera results can vary by real-world use.'
  }[product.category] || 'Check the exact configuration before buying.';
  const cons = [
    {label:product.price > state.budget ? `Over your current ${money(state.budget)} budget` : 'Price and stock can change',score:product.price > state.budget ? 82 : 42},
    {label:categoryWatchout,score:62},
    {label:'Verify the seller listing before checkout.',score:48}
  ];
  return {pros,cons};
}

function getCheaperAlternative(product){
  return products
    .filter(candidate => candidate.id !== product.id && candidate.category === product.category && candidate.price < product.price && candidate.score >= product.score - 10)
    .sort((a,b) => (b.score - a.score) || (a.price - b.price))[0] || null;
}

function showProductDetails(productId){
  const product = products.find(item => item.id === productId);
  if(!product) return;
  const {pros,cons} = getProductProsCons(product);
  const modal = $('#modalBackdrop .modal');
  modal.classList.add('product-detail-modal');
  $('#modalTitle').textContent = product.name;
  $('#modalBody').innerHTML = `<p class="product-detail-lede">${escapeText(product.bestFor)}. This is a simplified starting point, not a promise of exact FPS or final seller pricing.</p><div class="detail-spec-grid">${[['Category',product.category],['Price',money(product.price)],['Price checked',product.lastChecked],['Match',`${product.score}% for your current choices`],...product.details.map((detail,index)=>[`Spec ${index + 1}`,detail])].map(([label,value])=>`<div><span>${escapeText(label)}</span><strong>${escapeText(value)}</strong></div>`).join('')}</div><div class="pros-cons-chart"><section><h3><span class="chart-dot pro"></span>Pros</h3>${pros.map(item=>`<div class="chart-row"><div><span>${escapeText(item.label)}</span><b>${item.score}%</b></div><i><em style="width:${item.score}%"></em></i></div>`).join('')}</section><section><h3><span class="chart-dot con"></span>Cons / watch-outs</h3>${cons.map(item=>`<div class="chart-row"><div><span>${escapeText(item.label)}</span><b>${item.score}%</b></div><i><em style="width:${item.score}%"></em></i></div>`).join('')}</section></div><small class="detail-footnote">The bars show the strength of the point, not a lab benchmark. Check the live seller listing and exact configuration before buying.</small>`;
  const cheaper = getCheaperAlternative(product);
  $('#modalBody').insertAdjacentHTML('beforeend', `<div class="detail-actions"><a class="purchase-button" href="${product.url}" target="_blank" rel="noreferrer">Check live price <span>↗</span></a><button class="detail-action" id="askProductFollowup">Ask AI about this device</button><button class="detail-action" id="saveProductDetail">${(state.saved || []).includes(product.id) ? '★ Saved' : '☆ Save to shortlist'}</button></div>${cheaper ? `<div class="cheaper-option"><div><span>Cheaper similar option</span><strong>${escapeText(cheaper.name)} · ${money(cheaper.price)}</strong></div><button class="detail-action" id="cheaperAlternative">View option →</button></div>` : '<small class="detail-footnote">No lower-price close match was found in the current sample catalog.</small>'}`);
  $('#askProductFollowup').addEventListener('click', () => { $('#modalBackdrop').classList.add('hidden'); const input = $('#techHelpInput'); input.value = `About ${product.name}: what should I know about ${product.details[0]}?`; document.querySelector('#tech-help').scrollIntoView({behavior:'smooth'}); input.focus(); });
  $('#saveProductDetail').addEventListener('click', event => { toggleSaved(product.id); event.currentTarget.textContent = (state.saved || []).includes(product.id) ? '★ Saved' : '☆ Save to shortlist'; });
  if(cheaper) $('#cheaperAlternative').addEventListener('click', () => showProductDetails(cheaper.id));
  $('#modalBackdrop').classList.remove('hidden');
}

function updateBudget(value, syncInput = true){
  const numericValue = Number(value);
  if(!Number.isFinite(numericValue)) return;
  const clean = Math.max(300, Math.min(7000, numericValue || 300));
  state.budget = clean;
  if(syncInput) $('#budgetInput').value = clean;
  saveState();
  renderProducts();
}

function setUse(use){
  state.use = use;
  saveState();
  document.querySelectorAll('.use-case').forEach(button => button.classList.toggle('selected', button.dataset.use === use));
  $('#quizInsight p').innerHTML = `<strong>Starting point:</strong> ${useCopy[use]}${prioritySummary()}`;
  renderProducts();
}

function toggleCompare(id){
  if(state.compare.includes(id)){ state.compare = state.compare.filter(item => item !== id); saveState(); showToast('Removed from compare'); }
  else if(state.compare.length >= 3){ showToast('Compare mode supports up to 3 picks'); return; }
  else { state.compare.push(id); saveState(); showToast(`${products.find(product=>product.id===id).name} added to compare`); }
  renderProducts();
}

function toggleSaved(id){
  state.saved = state.saved || [];
  if(state.saved.includes(id)){ state.saved = state.saved.filter(item => item !== id); showToast('Removed from shortlist'); }
  else { state.saved.push(id); showToast('Saved to your shortlist'); }
  saveState();
  renderProducts();
}

function updateShortlistButton(){
  const button = $('#shortlistToggle');
  if(!button) return;
  const count = (state.saved || []).length;
  button.innerHTML = `${state.showSaved ? 'Show all picks' : 'Saved shortlist'} <span>${state.showSaved ? '×' : count}</span>`;
  button.classList.toggle('active', state.showSaved);
}

function togglePriority(priority){
  state.priorities = state.priorities || [];
  if(state.priorities.includes(priority)) state.priorities = state.priorities.filter(item => item !== priority);
  else state.priorities.push(priority);
  saveState();
  document.querySelectorAll('[data-priority]').forEach(button => button.classList.toggle('selected', state.priorities.includes(button.dataset.priority)));
  $('#quizInsight p').innerHTML = `<strong>Starting point:</strong> ${useCopy[state.use]}${prioritySummary()}`;
  renderProducts();
}

function showToast(message){ const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }

function showSetBuilder(){
  $('#modalBackdrop .modal').classList.remove('product-detail-modal');
  const suitable = products.filter(p => ['pc','laptop'].includes(p.category) && p.price <= state.budget && p.use.includes(state.use)).sort((a,b)=>b.score-a.score);
  if(!suitable.length){ showToast('Raise your budget to build a complete set'); return; }
  const pick = suitable[0];
  let remaining = state.budget - pick.price;
  const items = [{label:pick.name, detail:`${pick.category.toUpperCase()} · ${pick.details.join(' · ')}`, price:pick.price, url:pick.url}];
  if(remaining >= 150){ items.push({label:'24” 1080p monitor',detail:'Extra screen space for work or chat',price:149,url:'https://www.bestbuy.com/site/searchpage.jsp?st=24+1080p+gaming+monitor'}); remaining -= 149; }
  if(remaining >= 70){ items.push({label:'Keyboard + mouse essentials',detail:'A simple wired starter pair',price:69,url:'https://www.bestbuy.com/site/searchpage.jsp?st=gaming+keyboard+mouse+bundle'}); remaining -= 69; }
  const total = items.reduce((sum,item)=>sum + item.price,0);
  $('#modalTitle').textContent = 'Your starter set.';
  $('#modalBody').innerHTML = `<p style="margin:0 0 6px">Built around <strong>${state.use === 'hardcore' ? 'high-settings gaming' : state.use === 'moderate' ? 'gaming + daily work' : 'school, office, and lighter gaming'}</strong>, with your ${money(state.budget)} cap respected.</p><div class="set-breakdown">${items.map(item=>`<div class="set-line"><span><strong>${item.label}</strong><small>${item.detail}</small></span><span class="set-line-actions"><strong>${money(item.price)}</strong><a class="purchase-button" href="${item.url}" target="_blank" rel="noreferrer">Purchase <span>↗</span></a></span></div>`).join('')}<div class="set-total"><span>Estimated set total</span><span>${money(total)}</span></div></div><small style="color:#899598;font-size:9px">${remaining >= 1 ? `${money(remaining)} left for shipping, tax, or a future upgrade.` : 'This uses the budget closely — check final seller price before checkout.'}</small>`;
  $('#modalBackdrop').classList.remove('hidden');
}

function showCompare(){
  $('#modalBackdrop .modal').classList.remove('product-detail-modal');
  if(state.compare.length < 2){ showToast('Choose at least 2 picks with ↔ to compare'); return; }
  $('#modalTitle').textContent = 'Compare mode is ready.';
  const selected = products.filter(p => state.compare.includes(p.id));
  $('#modalBody').innerHTML = `<div class="compare-grid">${selected.map(p=>`<article class="compare-column"><h4>${p.name}</h4><strong class="compare-price">${money(p.price)}</strong><dl><div><dt>Best for</dt><dd>${p.bestFor}</dd></div><div><dt>Simple specs</dt><dd>${p.details.join(' · ')}</dd></div><div><dt>Plain-English take</dt><dd>${p.tag}. Choose this when you want ${p.bestFor.toLowerCase()}.</dd></div></dl></article>`).join('')}</div><small style="color:#899598;font-size:9px">Compare the tradeoffs in plain words. Prices and availability can change, so verify the seller listing before buying.</small>`;
  $('#modalBackdrop').classList.remove('hidden');
}

const gpuModelPattern = /\b(?:rtx\s*)?(4060|4070|4080|4090|5060|5070|5080|5090)\b/i;
const gameNamePattern = /\b(?:cod|call of duty|warzone|war thunder)\b/i;
const gameSourcePages = {
  'Call of Duty':'https://www.callofduty.com/pc',
  'War Thunder':'https://warthunder.com/en/game/faq'
};
const gpuSourcePages = {
  'RTX 4070':'https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/',
  'RTX 5070':'https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5070-family/'
};

function getGpuModel(question){
  const match = question.match(gpuModelPattern);
  return match ? `RTX ${match[1]}` : '';
}

function getGameName(question){
  if(/\b(?:cod|call of duty|warzone)\b/i.test(question)) return 'Call of Duty';
  if(/\bwar thunder\b/i.test(question)) return 'War Thunder';
  return '';
}

function getTechHelpSources(question){
  const model = getGpuModel(question);
  const game = getGameName(question);
  const sources = [];
  if(model){
    sources.push({label:`${model} specs`,url:gpuSourcePages[model] || 'https://www.nvidia.com/en-us/geforce/graphics-cards/'});
    sources.push({label:`Best Buy ${model} listings`,url:`https://www.bestbuy.com/site/searchpage.jsp?st=${encodeURIComponent(`${model} graphics card`)}`});
  }
  if(game) sources.push({label:`${game} requirements`,url:gameSourcePages[game] || `https://www.google.com/search?q=${encodeURIComponent(`${game} official PC system requirements`)}`});
  sources.push({label:'Search this question in Chrome',url:`https://www.google.com/search?q=${encodeURIComponent(question)}`});
  sources.push({label:'Search this question on Best Buy',url:`https://www.bestbuy.com/site/searchpage.jsp?st=${encodeURIComponent(question)}`});
  return sources;
}

function appendTechHelpMessage(role, message, sources = []){
  const messages = $('#helpMessages');
  if(!messages) return;
  const item = document.createElement('div');
  item.className = `help-message ${role}`;
  const label = document.createElement('span');
  label.className = 'help-label';
  label.textContent = role === 'user' ? 'You' : 'TechSimplified helper';
  const body = document.createElement('p');
  body.textContent = message;
  item.append(label, body);
  if(sources.length){
    const sourceRow = document.createElement('div');
    sourceRow.className = 'help-sources';
    sources.forEach(source => {
      const link = document.createElement('a');
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = source.label;
      sourceRow.appendChild(link);
    });
    item.appendChild(sourceRow);
  }
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}

async function askTechHelper(value){
  const question = value.trim();
  if(!question) return;
  appendTechHelpMessage('user', question);
  const endpoint = window.location.protocol === 'file:' ? 'http://localhost:5500/api/tech-help' : '/api/tech-help';
  const submit = $('#techHelpSubmit');
  if(submit){ submit.disabled = true; submit.textContent = 'Thinking…'; }
  try {
    const response = await fetch(endpoint, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question})});
    const payload = await response.json();
    if(payload.error?.message) {
      appendTechHelpMessage('assistant', payload.error.message, getTechHelpSources(question));
      return;
    }
    if(!response.ok || !payload.answer) throw new Error('The AI server returned an incomplete answer.');
    appendTechHelpMessage('assistant', payload.answer, getTechHelpSources(question));
  } catch(error) {
    appendTechHelpMessage('assistant', error.message || 'The AI server could not be reached. Start the Node server and try again.', getTechHelpSources(question));
  } finally {
    if(submit){ submit.disabled = false; submit.innerHTML = 'Ask <span>→</span>'; }
  }
}

$('#budgetInput').addEventListener('change', e => updateBudget(e.target.value));
$('#budgetInput').addEventListener('input', e => { if(e.target.value !== '') updateBudget(e.target.value, false); });
$('#budgetInput').addEventListener('keydown', e => { if(e.key === 'Enter') { updateBudget(e.target.value); e.target.blur(); } });
$('#useCaseList').addEventListener('click', e => { const button = e.target.closest('[data-use]'); if(button) setUse(button.dataset.use); });
$('#priorityList').addEventListener('click', e => { const button = e.target.closest('[data-priority]'); if(button) togglePriority(button.dataset.priority); });
$('#categoryFilter').addEventListener('change', e => { state.category = e.target.value; saveState(); renderProducts(); });
$('#brandFilter').addEventListener('change', e => { state.brand = e.target.value; saveState(); renderProducts(); });
$('#searchInput').addEventListener('input', e => { state.search = e.target.value; saveState(); renderProducts(); });
$('#shortlistToggle').addEventListener('click', () => { state.showSaved = !state.showSaved; saveState(); renderProducts(); });
$('#guardToggle').addEventListener('click', () => { state.guard = !state.guard; saveState(); $('#guardToggle').classList.toggle('active', state.guard); renderProducts(); showToast(state.guard ? 'Budget guardrail on' : 'Showing all matching picks'); });
$('#generateBtn').addEventListener('click', () => { renderProducts(); $('#resultsTitle').textContent = `${state.use === 'hardcore' ? 'Power without the regret.' : state.use === 'moderate' ? 'More play, less compromise.' : 'Good tech, no guesswork.'}`; $('#productGrid').scrollIntoView({behavior:'smooth',block:'nearest'}); });
document.querySelectorAll('.mode-card').forEach(card => card.addEventListener('click', () => { document.querySelectorAll('.mode-card').forEach(item => item.classList.remove('active')); card.classList.add('active'); if(card.dataset.mode === 'set') showSetBuilder(); if(card.dataset.mode === 'compare') showCompare(); }));
$('#aboutBtn').addEventListener('click', () => { $('#modalBackdrop .modal').classList.remove('product-detail-modal'); $('#modalTitle').textContent = 'Compare without the clutter.'; $('#modalBody').textContent = 'We’re building a research-first shopping assistant that makes the tradeoffs visible. Seller prices and stock change, so always verify the final listing before you buy.'; $('#modalBackdrop').classList.remove('hidden'); });
$('#modalClose').addEventListener('click', () => $('#modalBackdrop').classList.add('hidden'));
$('#modalDone').addEventListener('click', () => $('#modalBackdrop').classList.add('hidden'));
$('#modalBackdrop').addEventListener('click', e => { if(e.target.id === 'modalBackdrop') $('#modalBackdrop').classList.add('hidden'); });
$('#techHelpForm').addEventListener('submit', e => { e.preventDefault(); const input = $('#techHelpInput'); void askTechHelper(input.value); input.value = ''; input.focus(); });
document.querySelectorAll('[data-help-prompt]').forEach(button => button.addEventListener('click', () => { const input = $('#techHelpInput'); input.value = button.dataset.helpPrompt; input.focus(); }));

state.compare = state.compare.filter(id => products.some(product => product.id === id));
state.saved = (state.saved || []).filter(id => products.some(product => product.id === id));
state.priorities = (state.priorities || []).filter(priority => priorityLabels[priority]);
$('#budgetInput').value = state.budget;
$('#searchInput').value = state.search;
$('#categoryFilter').value = state.category;
$('#brandFilter').value = state.brand;
$('#guardToggle').classList.toggle('active', state.guard);
document.querySelectorAll('.use-case').forEach(button => button.classList.toggle('selected', button.dataset.use === state.use));
document.querySelectorAll('[data-priority]').forEach(button => button.classList.toggle('selected', state.priorities.includes(button.dataset.priority)));
$('#quizInsight p').innerHTML = `<strong>Starting point:</strong> ${useCopy[state.use] || useCopy.light}${prioritySummary()}`;
updateShortlistButton();
renderProducts();
