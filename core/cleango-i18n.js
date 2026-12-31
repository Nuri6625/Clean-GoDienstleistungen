(function(){
  var DATA = {"ui":{"de":{"svcBtnInfo":"\u2139 Kurz-Info","svcBtnLess":"\u25b4 Weniger","svcBtnPrices":"\ud83d\udcb6 Preise","svcBtnAsk":"Anfragen","coreBadge":" \u00b7 KERNKOMPETENZ","dragLbl":"\u270b Ziehen","dragTitle":"Gedr\u00fcckt halten & auf andere Karte ziehen","swapLeft":"Nach links/oben tauschen","swapRight":"Nach rechts/unten tauschen","swappedToast":"Dienstleistungs-Karten getauscht","accOpen":"\u00d6ffnen","accClose":"Schlie\u00dfen","onRequest":"Auf Anfrage","flatRate":"Pauschale","starsAria":"5 von 5 Sternen","ownerShort":"Inh.","tagline":"DIENSTLEISTUNGEN","hoursPhone":"Mo\u2013Fr 09:00\u201318:00 \u00b7 Sa 10:00\u201315:00 Uhr","deliveryNote":"Abholung & Lieferung: 1\u20133 Werktage","baPhBefore":"VORHER \u00b7 ","baPhAfter":"NACHHER \u00b7 ","baBefore":"Vorher","baAfter":"Nachher","baSplit":"Vergleich","waGreet":"Hallo Clean&Go Berlin, ich interessiere mich f\u00fcr eine Dienstleistung.","waSvcPrefix":"Hallo Clean&Go Berlin, ich interessiere mich f\u00fcr: ","waCalcIntro":"Hallo Clean&Go Berlin, ich m\u00f6chte eine Teppichreinigung anfragen:\n","waCalcType":"\u2022 Art: ","waCalcSize":"\u2022 Ma\u00dfe: ","waCalcTariff":"\u2022 Tarif: ","waCalcExtras":"\u2022 Extras: ","waCalcTotal":"\u2022 Richtpreis: ca. ","langToast":"Sprache: Deutsch","legalNote":""},"tr":{"svcBtnInfo":"\u2139 K\u0131sa Bilgi","svcBtnLess":"\u25b4 Daha Az","svcBtnPrices":"\ud83d\udcb6 Fiyatlar","svcBtnAsk":"Teklif Al","coreBadge":" \u00b7 ANA UZMANLIK","dragLbl":"\u270b S\u00fcr\u00fckle","dragTitle":"Bas\u0131l\u0131 tutup ba\u015fka karta s\u00fcr\u00fckleyin","swapLeft":"Sola/yukar\u0131 ta\u015f\u0131","swapRight":"Sa\u011fa/a\u015fa\u011f\u0131 ta\u015f\u0131","swappedToast":"Hizmet kartlar\u0131 de\u011fi\u015ftirildi","accOpen":"A\u00e7","accClose":"Kapat","onRequest":"Talep \u00dczerine","flatRate":"Sabit fiyat","starsAria":"5 \u00fczerinden 5 y\u0131ld\u0131z","ownerShort":"Sahibi:","tagline":"H\u0130ZMETLER","hoursPhone":"Pzt\u2013Cum 09:00\u201318:00 \u00b7 Cmt 10:00\u201315:00","deliveryNote":"Al\u0131m & Teslimat: 1\u20133 i\u015f g\u00fcn\u00fc","baPhBefore":"\u00d6NCE \u00b7 ","baPhAfter":"SONRA \u00b7 ","baBefore":"\u00d6nce","baAfter":"Sonra","baSplit":"Kar\u015f\u0131la\u015ft\u0131r","waGreet":"Merhaba Clean&Go Berlin, bir hizmetiniz hakk\u0131nda bilgi almak istiyorum.","waSvcPrefix":"Merhaba Clean&Go Berlin, \u015fu hizmetinizle ilgileniyorum: ","waCalcIntro":"Merhaba Clean&Go Berlin, hal\u0131 temizleme teklifi almak istiyorum:\n","waCalcType":"\u2022 T\u00fcr: ","waCalcSize":"\u2022 \u00d6l\u00e7\u00fc: ","waCalcTariff":"\u2022 Tarife: ","waCalcExtras":"\u2022 Ek Hizmetler: ","waCalcTotal":"\u2022 Tahmini fiyat: yakla\u015f\u0131k ","langToast":"Dil: T\u00fcrk\u00e7e","legalNote":"Bilgilendirme: Almanya mevzuat\u0131 gere\u011fi yasal metnin ba\u011flay\u0131c\u0131 s\u00fcr\u00fcm\u00fc a\u015fa\u011f\u0131da Almanca olarak sunulmu\u015ftur."},"en":{"svcBtnInfo":"\u2139 Quick Info","svcBtnLess":"\u25b4 Less","svcBtnPrices":"\ud83d\udcb6 Prices","svcBtnAsk":"Inquire","coreBadge":" \u00b7 CORE SERVICE","dragLbl":"\u270b Drag","dragTitle":"Press and drag onto another card","swapLeft":"Move left/up","swapRight":"Move right/down","swappedToast":"Service cards reordered","accOpen":"Open","accClose":"Close","onRequest":"On Request","flatRate":"Flat rate","starsAria":"5 out of 5 stars","ownerShort":"Owner:","tagline":"SERVICES","hoursPhone":"Mon\u2013Fri 09:00\u201318:00 \u00b7 Sat 10:00\u201315:00","deliveryNote":"Pickup & Delivery: 1\u20133 business days","baPhBefore":"BEFORE \u00b7 ","baPhAfter":"AFTER \u00b7 ","baBefore":"Before","baAfter":"After","baSplit":"Compare","waGreet":"Hello Clean&Go Berlin, I am interested in your services.","waSvcPrefix":"Hello Clean&Go Berlin, I am interested in: ","waCalcIntro":"Hello Clean&Go Berlin, I would like to request a carpet cleaning quote:\n","waCalcType":"\u2022 Type: ","waCalcSize":"\u2022 Size: ","waCalcTariff":"\u2022 Tariff: ","waCalcExtras":"\u2022 Add-ons: ","waCalcTotal":"\u2022 Estimated price: approx. ","langToast":"Language: English","legalNote":"Note: Under German law, the legally binding version of this notice is provided in German below."}},"tariffs":{"basic":{"de":{"name":"Basic","meta":"3\u20134 Werktage \u00b7 Standard"},"tr":{"name":"Basic","meta":"3\u20134 i\u015f g\u00fcn\u00fc \u00b7 Standart"},"en":{"name":"Basic","meta":"3\u20134 business days \u00b7 Standard"}},"plus":{"de":{"name":"Plus","meta":"2\u20133 Werktage \u00b7 inkl. Pflege"},"tr":{"name":"Plus","meta":"2\u20133 i\u015f g\u00fcn\u00fc \u00b7 bak\u0131m dahil"},"en":{"name":"Plus","meta":"2\u20133 business days \u00b7 incl. care"}},"express":{"de":{"name":"Express","meta":"48 Stunden \u00b7 Priorit\u00e4t"},"tr":{"name":"Express","meta":"48 saat \u00b7 \u00d6ncelikli"},"en":{"name":"Express","meta":"48 hours \u00b7 Priority"}},"h24":{"de":{"name":"24h-Service","meta":"N\u00e4chster Werktag \u00b7 Blitz-Service"},"tr":{"name":"24 Saat Hizmet","meta":"Ertesi i\u015f g\u00fcn\u00fc \u00b7 H\u0131zl\u0131 hizmet"},"en":{"name":"24h Service","meta":"Next business day \u00b7 Rapid service"}}},"units":{"pro m\u00b2":{"tr":"m\u00b2 ba\u015f\u0131","en":"per m\u00b2"},"pro Stunde":{"tr":"saat ba\u015f\u0131","en":"per hour"},"Festpreis":{"tr":"Sabit fiyat","en":"Fixed price"},"Individuell":{"tr":"\u00d6zel teklif","en":"Custom quote"},"pro Einsatz":{"tr":"hizmet ba\u015f\u0131","en":"per visit"},"Saison-Festpreis":{"tr":"Sezonluk sabit fiyat","en":"Seasonal flat rate"},"ab Pauschale":{"tr":"ba\u015flang\u0131\u00e7 sabit fiyat","en":"from flat rate"},"Pauschale":{"tr":"Sabit fiyat","en":"Flat rate"},"Auf Anfrage":{"tr":"Talep \u00dczerine","en":"On Request"}},"services":{"teppich":{"tr":{"name":"Hal\u0131 Temizleme","short":"Eko Derin Y\u0131kama \u00b7 Al\u0131m & Teslimat","desc":"Berlin genelinde lif dostu eko derin y\u0131kama, leke ve koku giderme ile hijyenik paketli al\u0131m ve teslimat.","quickBullets":["Sentetik, y\u00fcn, shaggy, \u0130ran ve ipek hal\u0131lar i\u00e7in eko derin y\u0131kama","Hedefli leke, akar ve koku giderme","Rahat al\u0131m ve hijyenik paketli teslimat (1\u20133 i\u015f g\u00fcn\u00fc)"],"prices":[{"title":"Sentetik & Makine Hal\u0131s\u0131 (Standart)","note":"Kurutma dahil kapsaml\u0131 eko derin y\u0131kama","unit":"m\u00b2 ba\u015f\u0131"},{"title":"Uzun T\u00fcyl\u00fc Hal\u0131 (Shaggy)","note":"Y\u00fcksek ve yumu\u015fak lifler i\u00e7in nazik derin temizlik","unit":"m\u00b2 ba\u015f\u0131"},{"title":"Y\u00fcn Hal\u0131 (%100 Y\u00fcn)","note":"Do\u011fal lanolin bak\u0131ml\u0131 lif dostu y\u00fcn y\u0131kama","unit":"m\u00b2 ba\u015f\u0131"},{"title":"\u0130ran & \u015eark Hal\u0131s\u0131","note":"Renk koruma ve el bitiri\u015fli el dokuma de\u011ferli hal\u0131lar","unit":"m\u00b2 ba\u015f\u0131"},{"title":"\u0130pek & Tasar\u0131m Hal\u0131s\u0131","note":"Hassas ipek ve do\u011fal lifler i\u00e7in \u00f6zel elde y\u0131kama","unit":"m\u00b2 ba\u015f\u0131"}]},"en":{"name":"Carpet Cleaning","short":"Eco Deep Wash \u00b7 Pickup & Delivery","desc":"Fiber-gentle eco deep washing, stain & odor removal including pickup and hygienically wrapped return delivery across Berlin.","quickBullets":["Eco deep wash for synthetic, wool, shaggy, Persian & silk rugs","Targeted stain, dust mite & odor removal","Convenient pickup & hygienically wrapped delivery (1\u20133 business days)"],"prices":[{"title":"Synthetic & Machine-Made Rug (Standard)","note":"Thorough eco deep wash incl. drying","unit":"per m\u00b2"},{"title":"High-Pile Rug (Shaggy)","note":"Gentle deep cleaning for long, plush fibers","unit":"per m\u00b2"},{"title":"Wool Rug (100% Wool)","note":"Gentle natural wool care wash with fiber conditioning","unit":"per m\u00b2"},{"title":"Persian & Oriental Rug","note":"Hand-knotted heirloom rugs with color protection & hand finish","unit":"per m\u00b2"},{"title":"Silk & Designer Rug","note":"Specialty hand wash for delicate silk & natural fibers","unit":"per m\u00b2"}]}},"garten":{"tr":{"name":"Bah\u00e7e Bak\u0131m\u0131","short":"\u00c7im, \u00c7it & Ye\u015fil Alanlar","desc":"\u00d6zel m\u00fclkler ve siteler i\u00e7in \u00e7im bi\u00e7me, hassas \u00e7it budama, yaprak ve yabani ot temizli\u011fi ile d\u00fczenli ye\u015fil alan bak\u0131m\u0131.","quickBullets":["\u00c7im bi\u00e7me, kenar d\u00fczeltme ve hassas \u00e7it budama","Yaprak, yabani ot ve budama at\u0131\u011f\u0131 temizli\u011fi","Tek seferlik hizmet veya \u00f6zel m\u00fclk ve sitelere d\u00fczenli bak\u0131m"],"prices":[{"title":"\u00c7im Bi\u00e7me ve Kenar Bak\u0131m\u0131","note":"Ye\u015fil at\u0131k toplama dahil temiz kesim","unit":"saat ba\u015f\u0131"},{"title":"\u00c7it Budama ve \u015eekil Verme","note":"Yaprak ve dal toplama dahil d\u00fczg\u00fcn kesim","unit":"saat ba\u015f\u0131"},{"title":"Y\u0131ll\u0131k ve S\u00fcrekli Site Bak\u0131m\u0131","note":"Alan b\u00fcy\u00fckl\u00fc\u011f\u00fcne g\u00f6re ayl\u0131k sabit \u00fccret","unit":"Sabit fiyat"}]},"en":{"name":"Garden Care","short":"Lawns, Hedges & Green Spaces","desc":"Lawn mowing, precision hedge trimming, leaf & weed removal and ongoing grounds maintenance for private and residential properties.","quickBullets":["Lawn mowing, edging & precision hedge trimming","Leaf, weed & green waste removal","One-off service or ongoing care for homes & residential complexes"],"prices":[{"title":"Lawn Mowing & Edging","note":"Clean cut incl. clippings collection","unit":"per hour"},{"title":"Hedge Trimming & Shaping","note":"Neat trim incl. leaf & branch cleanup","unit":"per hour"},{"title":"Annual & Ongoing Grounds Care","note":"Monthly flat rate based on property size","unit":"Fixed price"}]}},"gebaeude":{"tr":{"name":"Bina Temizli\u011fi","short":"Merdiven Daireleri & M\u00fclk Bak\u0131m\u0131","desc":"Site y\u00f6netimleri i\u00e7in g\u00fcvenilir merdiven dairesi temizli\u011fi, cam ve giri\u015f alan\u0131 bak\u0131m\u0131 ile d\u00fczenli m\u00fclk hizmeti.","quickBullets":["Merdiven dairesi, koridor ve giri\u015f alan\u0131 detayl\u0131 temizli\u011fi","\u00c7er\u00e7eve dahil iz b\u0131rakmayan cam ve pencere temizli\u011fi","Site y\u00f6netimleri ve m\u00fclk sahipleri i\u00e7in g\u00fcvenilir bak\u0131m"],"prices":[{"title":"Merdiven Dairesi Temizli\u011fi","note":"S\u00fcp\u00fcrme, paspas, korkuluk ve posta kutular\u0131","unit":"saat ba\u015f\u0131"},{"title":"Cam ve Pencere Temizli\u011fi","note":"\u00c7er\u00e7eve ve denizlik dahil iz b\u0131rakmayan temizlik","unit":"saat ba\u015f\u0131"},{"title":"M\u00fclk / Site Y\u00f6netimi Bak\u0131m\u0131","note":"D\u00fczenli aral\u0131klar ve belgelenmi\u015f kalite","unit":"\u00d6zel teklif"}]},"en":{"name":"Building Cleaning","short":"Stairwells & Property Care","desc":"Reliable stairwell cleaning, glass and entrance area care plus scheduled maintenance for property managers.","quickBullets":["Thorough stairwell, hallway & entrance area cleaning","Streak-free glass & window cleaning incl. frames","Reliable property care for landlords & building managers"],"prices":[{"title":"Stairwell Cleaning","note":"Sweeping, mopping, handrails & mailboxes","unit":"per hour"},{"title":"Glass & Window Cleaning","note":"Streak-free incl. frames & window sills","unit":"per hour"},{"title":"Property Management Care","note":"Fixed intervals & documented quality","unit":"Custom quote"}]}},"buero":{"tr":{"name":"Ofis Temizli\u011fi","short":"Ofisler, Klinikler & Kre\u015fler","desc":"Ofisler, klinikler, hukuk b\u00fcrolar\u0131 ve kre\u015fler i\u00e7in sabah, ak\u015fam veya hafta sonu gizli ve d\u00fczenli temizlik.","quickBullets":["Ofis, muayenehane, hukuk b\u00fcrosu ve kre\u015fler i\u00e7in \u00f6zenli temizlik","Esnek saatler: sabah, ak\u015fam veya hafta sonu","Sabit hijyen plan\u0131 ve g\u00fcvenilir kadrolu temizlik ekibi"],"prices":[{"title":"D\u00fczenli Ofis / Klinik Temizli\u011fi","note":"\u00c7al\u0131\u015fma alanlar\u0131, zemin, WC ve mutfak","unit":"saat ba\u015f\u0131"},{"title":"Derin ve Yo\u011fun Temizlik","note":"Zemin, kap\u0131 ve demirba\u015flar i\u00e7in derin bak\u0131m","unit":"saat ba\u015f\u0131"},{"title":"Kurumsal Ayl\u0131k S\u00f6zle\u015fme","note":"Sabit temizlik personeli ve planl\u0131 maliyet","unit":"Sabit fiyat"}]},"en":{"name":"Office Cleaning","short":"Offices, Clinics & Daycares","desc":"Discreet routine cleaning for offices, clinics, law firms and daycares \u2013 mornings, evenings or weekends.","quickBullets":["Discreet cleaning for offices, clinics, practices & daycares","Flexible hours: mornings, evenings or weekends","Dedicated hygiene plan & reliable regular staff"],"prices":[{"title":"Routine Office / Clinic Cleaning","note":"Workstations, floors, restrooms & kitchen","unit":"per hour"},{"title":"Deep & Intensive Cleaning","note":"Deep care for floors, doors & fixtures","unit":"per hour"},{"title":"Monthly Commercial Contract","note":"Dedicated cleaner & predictable costs","unit":"Fixed price"}]}},"winter":{"tr":{"name":"K\u0131\u015f Hizmeti","short":"Planl\u0131 Kar K\u00fcreme & Tuzlama","desc":"Berlin genelinde kald\u0131r\u0131mlar, ara\u00e7 giri\u015fleri ve ticari alanlarda mevzuata uygun kar k\u00fcreme ve buzlanma \u00f6nleme.","quickBullets":["Kald\u0131r\u0131m ve ara\u00e7 giri\u015flerinde mevzuata uygun kar k\u00fcreme","Berlin kurallar\u0131na uygun \u00e7evre dostu buzlanma \u00f6nleme","Tek seferlik m\u00fcdahale veya n\u00f6betli t\u00fcm sezon bak\u0131m\u0131"],"prices":[{"title":"Tek Seferlik Kar K\u00fcreme ve Tuzlama","note":"Ani k\u0131\u015f bast\u0131rmalar\u0131nda h\u0131zl\u0131 m\u00fcdahale","unit":"hizmet ba\u015f\u0131"},{"title":"Sezonluk Paket (\u00d6zel & Ticari)","note":"N\u00f6bet hizmeti dahil t\u00fcm k\u0131\u015f sezonu","unit":"Sezonluk sabit fiyat"}]},"en":{"name":"Winter Service","short":"Scheduled Snow Clearing & Gritting","desc":"Compliant snow clearing and de-icing on sidewalks, driveways and commercial premises across Berlin.","quickBullets":["Compliant snow clearing on sidewalks & driveways","Eco-friendly gritting following Berlin regulations","Single call-out or full-season coverage with standby"],"prices":[{"title":"Single Snow Clearing & Gritting","note":"Fast response for sudden snowfall","unit":"per visit"},{"title":"Seasonal Flat Rate (Home & Business)","note":"Full winter season incl. on-call standby","unit":"Seasonal flat rate"}]}},"entruemp":{"tr":{"name":"Bo\u015faltma & Tahliye","short":"Tertemiz, H\u0131zl\u0131 & Gizli","desc":"H\u0131zl\u0131 ve gizli ev, bodrum, \u00e7at\u0131 kat\u0131 ve i\u015f yeri bo\u015faltma \u2013 s\u00fcp\u00fcr\u00fcl\u00fcp temiz teslim ve usul\u00fcne uygun bertaraf.","quickBullets":["Daire, bodrum ve \u00e7at\u0131 kat\u0131 i\u00e7in h\u0131zl\u0131 ve gizli tahliye","Tek elden \u00f6zenli ayr\u0131\u015ft\u0131rma ve uygun bertaraf","\u00dccretsiz \u00f6n de\u011ferlendirme dahil s\u00fcp\u00fcr\u00fcl\u00fcp temiz teslim"],"prices":[{"title":"Bodrum / K\u00fc\u00e7\u00fck Alan Bo\u015faltma","note":"Ta\u015f\u0131ma dahil h\u0131zl\u0131 tahliye","unit":"ba\u015flang\u0131\u00e7 sabit fiyat"},{"title":"Daire ve Ev Bo\u015faltma","note":"\u00dccretsiz \u00f6n de\u011ferlendirme ile temiz teslim","unit":"Sabit fiyat"},{"title":"\u0130\u015f Yeri ve Ofis Tahliyesi","note":"Hafta sonu k\u0131sa s\u00fcrede dahi zaman\u0131nda teslim","unit":"Sabit fiyat"}]},"en":{"name":"Clearance & Disposal","short":"Broom-Clean, Fast & Discreet","desc":"Fast, discreet apartment, basement, attic and commercial clearances \u2013 broom-clean handover & proper disposal.","quickBullets":["Fast, discreet clearing of homes, basements & attics","Proper sorting & licensed disposal from one source","Broom-clean handover incl. free initial assessment"],"prices":[{"title":"Basement / Small Clearance","note":"Fast clearing incl. haul-away","unit":"from flat rate"},{"title":"Apartment & Estate Clearance","note":"Broom-clean with free initial estimate","unit":"Fixed price"},{"title":"Commercial & Office Clearance","note":"On-schedule even on short-notice weekends","unit":"Fixed price"}]}}},"baSets":[{"tr":{"title":"\u0130ran & \u015eark Hal\u0131s\u0131","caption":"\u0130ran ve \u015eark Hal\u0131s\u0131 \u00b7 Eko Derin Y\u0131kama: Kahve lekeleri, gri tabaka ve koyu ayak izleri lif dostu \u015fekilde giderildi \u2013 yeni gibi canl\u0131 renkler ve parlak sa\u00e7aklar."},"en":{"title":"Persian & Oriental Rug","caption":"Persian & Oriental Rug \u00b7 Eco Deep Wash: Coffee stains, dull film and dark traffic lanes gently lifted \u2013 vibrant colors and bright fringes like new."}},{"tr":{"title":"Uzun T\u00fcyl\u00fc ve Shaggy Hal\u0131","caption":"Uzun T\u00fcyl\u00fc ve Shaggy Hal\u0131 \u00b7 Derin Temizlik: \u00c7i\u011fnenmi\u015f izler ve kir lekeleri g\u00f6zeneklere kadar temizlendi \u2013 t\u00fcyler yeniden yumu\u015fac\u0131k ve hijyenik ferah."},"en":{"title":"High-Pile & Shaggy Rug","caption":"High-Pile & Shaggy Rug \u00b7 Deep Clean: Trampled lanes and dirt stains removed down to the fibers \u2013 plush, soft and hygienically fresh again."}},{"tr":{"title":"Tasar\u0131m ve \u0130pek Hal\u0131","caption":"Tasar\u0131m ve \u0130pek Hal\u0131 \u00b7 \u00d6zel Bak\u0131m: Hassas ipek ve tasar\u0131m liflerdeki b\u00fcy\u00fck lekeler iz b\u0131rakmadan \u00e7\u00f6z\u00fcld\u00fc \u2013 ince parlakl\u0131k ve net desen korundu."},"en":{"title":"Designer & Silk Rug","caption":"Designer & Silk Rug \u00b7 Specialty Care: Large stains lifted completely from delicate silk and designer fibers \u2013 fine sheen and crisp marbling preserved."}}],"reviews":[{"id":"rev-1","tr":{"service":"\u0130ran Hal\u0131s\u0131 \u00b7 Eko Y\u0131kama","text":"Eski \u0130ran hal\u0131m\u0131zda kahve lekeleri vard\u0131 ve gri g\u00f6r\u00fcn\u00fcyordu \u2013 2 g\u00fcn sonra p\u0131r\u0131l p\u0131r\u0131l ve a\u00e7\u0131k renk sa\u00e7aklarla geri geldi. \u00c7ok g\u00fcler y\u00fczl\u00fc ve g\u00fcvenilirler!"},"en":{"service":"Persian Rug \u00b7 Eco Wash","text":"Our old Persian rug had coffee stains and looked dull gray \u2013 after 2 days it returned gleaming clean with bright fringes. Very friendly and reliable!"}},{"id":"rev-2","tr":{"service":"Shaggy Hal\u0131","text":"Al\u0131m \u00e7ok kolayd\u0131, tam konu\u015fulan sabit fiyat uyguland\u0131 ve shaggy hal\u0131m\u0131z ilk g\u00fcnk\u00fc gibi yumu\u015fac\u0131k ve ferah oldu."},"en":{"service":"High-Pile Shaggy Rug","text":"Pickup was super easy, the exact agreed fixed price was charged, and our shaggy rug feels soft and fresh like day one."}},{"id":"rev-3","tr":{"service":"Ofis & Bina Temizli\u011fi","text":"Her zaman dakik, titiz ve WhatsApp \u00fczerinden h\u0131zl\u0131ca ula\u015f\u0131labilirler. Sonunda ger\u00e7ekten g\u00fcvenebilece\u011fimiz bir ekip."},"en":{"service":"Office & Building Cleaning","text":"Always punctual, thorough and quick to reach via WhatsApp. Finally a team you can truly rely on."}},{"id":"rev-4","tr":{"service":"Tasar\u0131m Hal\u0131 \u00b7 \u00d6zel Bak\u0131m","text":"A\u00e7\u0131k renk tasar\u0131m hal\u0131m\u0131zdaki b\u00fcy\u00fck leke i\u00e7in korkmu\u015ftum \u2013 hi\u00e7 iz kalmadan temizlendi ve parlakl\u0131\u011f\u0131 geri geldi!"},"en":{"service":"Designer Rug \u00b7 Specialty Care","text":"I was worried about a large stain on our light designer rug \u2013 removed completely without a trace and the sheen is back!"}},{"id":"rev-5","tr":{"service":"Bah\u00e7e Bak\u0131m\u0131 & Bo\u015faltma","text":"\u00c7itler tertemiz budand\u0131, bodrum s\u00fcp\u00fcr\u00fcl\u00fcp bo\u015falt\u0131ld\u0131 ve hepsi bir g\u00fcnde bitti. Adil fiyat ve \u00e7ok nazik ileti\u015fim."},"en":{"service":"Garden Care & Clearance","text":"Hedges neatly trimmed, basement swept clean and everything completed in one day. Fair price and super friendly communication."}},{"id":"rev-6","tr":{"service":"Hal\u0131 & Ofis Temizli\u011fi","text":"Hal\u0131 y\u0131kama ve d\u00fczenli ofis temizli\u011fi tek elden \u2013 \u00e7ok titiz, dakik ve her zaman g\u00fcler y\u00fczl\u00fc."},"en":{"service":"Carpet & Office Cleaning","text":"Carpet washing and ongoing office cleaning from one provider \u2013 thorough, punctual and always friendly to reach."}}],"navTabs":{"nav-top":{"de":"Start","tr":"Ana Sayfa","en":"Home"},"nav-leistungen":{"de":"Leistungen","tr":"Hizmetler","en":"Services"},"nav-preise":{"de":"Preise","tr":"Fiyatlar","en":"Prices"},"nav-ergebnisse":{"de":"Vorher/Nachher","tr":"\u00d6nce/Sonra","en":"Before/After"},"nav-kontakt":{"de":"Kontakt","tr":"\u0130leti\u015fim","en":"Contact"}},"extras":[{"de":"Fleckenschutz / Impr\u00e4gnierung","tr":"Leke Koruma / Emprenye","en":"Stain Protection / Impregnation"},{"de":"Geruchs- & Tierhaarentfernung","tr":"Koku ve Evcil Hayvan T\u00fcy\u00fc Giderme","en":"Odor & Pet Hair Removal"},{"de":"Milben- & Mottenschutz","tr":"Akar ve G\u00fcve Koruma","en":"Mite & Moth Protection"},{"de":"Fransen- & Kantenpflege","tr":"Sa\u00e7ak ve Kenar Bak\u0131m\u0131","en":"Fringe & Edge Care"}],"staticMap":{"\u2605 Berlin \u00b7 Privat & Gewerbe":{"tr":"\u2605 Berlin \u00b7 Bireysel & Kurumsal","en":"\u2605 Berlin \u00b7 Residential & Commercial"},"Jetzt per WhatsApp anfragen":{"tr":"WhatsApp ile Hemen Teklif Al","en":"Inquire via WhatsApp Now"},"Tarifberechnung":{"tr":"Tarife Hesapla","en":"Calculate Tariff"},"Clean&Go Berlin \u00b7 Video-Einblick":{"tr":"Clean&Go Berlin \u00b7 Video Tan\u0131t\u0131m","en":"Clean&Go Berlin \u00b7 Video Preview"},"CLEAN&GO BERLIN \u00b7 DIENSTLEISTUNGEN":{"tr":"CLEAN&GO BERLIN \u00b7 H\u0130ZMETLER","en":"CLEAN&GO BERLIN \u00b7 SERVICES"},"Clean&Go Berlin \u00b7 Vollservice":{"tr":"Clean&Go Berlin \u00b7 Tam Hizmet","en":"Clean&Go Berlin \u00b7 Full Service"},"Teppichreinigung & Services – aus einer Hand in Berlin.":{"tr":"Berlin genelinde tek elden hal\u0131 temizleme ve di\u011fer profesyonel hizmetler.","en":"Carpet cleaning and five more services from a single provider \u2013 all across Berlin."},"Preisliste & Tarifrechner":{"tr":"Fiyat Listesi & Tarife Hesaplay\u0131c\u0131","en":"Price List & Tariff Calculator"},"Teppich-Tarife":{"tr":"Hal\u0131 Tarifeleri","en":"Carpet Tariffs"},"Live-Preisrechner (Teppich)":{"tr":"Canl\u0131 Fiyat Hesaplay\u0131c\u0131 (Hal\u0131)","en":"Live Price Calculator (Carpet)"},"\ud83d\udcb6 Live-Preisrechner (Teppich)":{"tr":"\ud83d\udcb6 Canl\u0131 Fiyat Hesaplay\u0131c\u0131 (Hal\u0131)","en":"\ud83d\udcb6 Live Price Calculator (Carpet)"},"Teppichart":{"tr":"Hal\u0131 T\u00fcr\u00fc","en":"Carpet Type"},"L\u00e4nge (m)":{"tr":"Uzunluk (m)","en":"Length (m)"},"Breite (m)":{"tr":"Geni\u015flik (m)","en":"Width (m)"},"Zusatzleistungen (optional w\u00e4hlbar)":{"tr":"Ek Hizmetler (iste\u011fe ba\u011fl\u0131)","en":"Add-on Services (optional)"},"Fleckenschutz / Impr\u00e4gnierung":{"tr":"Leke Koruma / Emprenye","en":"Stain Protection / Impregnation"},"Geruchs- & Tierhaarentfernung":{"tr":"Koku ve Evcil Hayvan T\u00fcy\u00fc Giderme","en":"Odor & Pet Hair Removal"},"Milben- & Mottenschutz":{"tr":"Akar ve G\u00fcve Koruma","en":"Mite & Moth Protection"},"Fransen- & Kantenpflege":{"tr":"Sa\u00e7ak ve Kenar Bak\u0131m\u0131","en":"Fringe & Edge Care"},"\ud83d\udcac Per WhatsApp senden":{"tr":"\ud83d\udcac WhatsApp ile G\u00f6nder","en":"\ud83d\udcac Send via WhatsApp"},"Videos oder Fotos \u00fcber die ganze Breite \u00f6ffnen":{"tr":"Video veya foto\u011fraflar\u0131 tam geni\u015flikte a\u00e7","en":"Open videos or photos in full width"},"Gepr\u00fcfte Zufriedenheit":{"tr":"Do\u011frulanm\u0131\u015f Memnuniyet","en":"Verified Satisfaction"},"Das sagen unsere Kunden":{"tr":"M\u00fc\u015fterilerimiz Ne Diyor?","en":"What Our Customers Say"},"Schnell & pers\u00f6nlich in Berlin \u00b7 4 Bereiche aufklappbar":{"tr":"Berlin'de h\u0131zl\u0131 ve birebir hizmet \u00b7 4 a\u00e7\u0131l\u0131r b\u00f6l\u00fcm","en":"Fast & personal in Berlin \u00b7 4 expandable sections"},"Ablauf, PLZ-Check & Kontakt":{"tr":"S\u00fcre\u00e7, Posta Kodu Kontrol\u00fc & \u0130leti\u015fim","en":"Process, ZIP Check & Contact"},"Ablauf & Direkte Anfrage":{"tr":"S\u00fcre\u00e7 & Do\u011frudan Teklif","en":"Process & Direct Inquiry"},"Foto senden oder Leistung w\u00e4hlen \u2013 wir melden uns z\u00fcgig mit klarem Preis.":{"tr":"Foto\u011fraf g\u00f6nderin veya hizmet se\u00e7in \u2013 net fiyatla h\u0131zl\u0131ca d\u00f6n\u00fc\u015f yapal\u0131m.","en":"Send a photo or choose a service \u2013 we will reply promptly with a clear price."},"P\u00fcnktliche Abholung oder Einsatz vor Ort. Bitte Teppiche vorher locker einrollen und bereitlegen.":{"tr":"Zaman\u0131nda al\u0131m veya yerinde hizmet. L\u00fctfen hal\u0131lar\u0131 \u00f6nceden gev\u015fek\u00e7e rulo yap\u0131p haz\u0131r bulundurun.","en":"On-time pickup or on-site service. Please roll carpets loosely beforehand and have them ready."},"Profi-Ausf\u00fchrung":{"tr":"Profesyonel Uygulama","en":"Expert Execution"},"Bio-Tiefenw\u00e4sche und gr\u00fcndliche Arbeit mit moderner Ausr\u00fcstung.":{"tr":"Modern ekipmanlarla eko derin y\u0131kama ve titiz \u00e7al\u0131\u015fma.","en":"Eco deep washing and thorough workmanship with modern equipment."},"Saubere \u00dcbergabe":{"tr":"Tertemiz Teslimat","en":"Spotless Handover"},"Hygienisch verpackte R\u00fccklieferung oder gemeinsame Abnahme vor Ort.":{"tr":"Hijyenik paketli geri teslimat veya yerinde birlikte kontrol.","en":"Hygienically wrapped return delivery or joint on-site inspection."},"Bezirk oder PLZ eingeben & Abhol-Status pr\u00fcfen":{"tr":"Semt veya posta kodu girin & al\u0131m durumunu kontrol edin","en":"Enter district or ZIP code & check pickup status"},"Pr\u00fcfen":{"tr":"Kontrol Et","en":"Check"},"Unternehmen & Kontakt":{"tr":"\u015eirket & \u0130leti\u015fim","en":"Company & Contact"},"Inhaber, Telefon, Servicezeiten, E-Mail & Socials":{"tr":"Sahibi, telefon, \u00e7al\u0131\u015fma saatleri, e-posta & sosyal medya","en":"Owner, phone, service hours, email & socials"},"Anfrage per WhatsApp":{"tr":"WhatsApp ile Talep","en":"WhatsApp Inquiry"},"Kurz ausf\u00fcllen & direkt per WhatsApp senden":{"tr":"K\u0131saca doldurun & do\u011frudan WhatsApp'tan g\u00f6nderin","en":"Fill in briefly & send straight via WhatsApp"},"Berliner Bezirk":{"tr":"Berlin Semti","en":"Berlin District"},"Gew\u00fcnschte Dienstleistung":{"tr":"\u0130stenen Hizmet","en":"Requested Service"},"\ud83d\udcac Anfrage per WhatsApp absenden":{"tr":"\ud83d\udcac WhatsApp ile Talebi G\u00f6nder","en":"\ud83d\udcac Send Inquiry via WhatsApp"},"Kontakt Berlin":{"tr":"\u0130leti\u015fim Berlin","en":"Contact Berlin"},"Impressum":{"tr":"K\u00fcnye (Impressum)","en":"Legal Notice"},"Datenschutz":{"tr":"Gizlilik","en":"Privacy"},"Datenschutzerkl\u00e4rung":{"tr":"Gizlilik Politikas\u0131 (DSGVO)","en":"Privacy Policy (GDPR)"},"Service":{"tr":"Hizmet","en":"Service"},"Preise":{"tr":"Fiyatlar","en":"Prices"},"Teppichreinigung":{"tr":"Hal\u0131 Temizleme","en":"Carpet Cleaning"},"\u21bb N\u00e4chster Tipp":{"tr":"\u21bb Sonraki \u0130pucu","en":"\u21bb Next Tip"},"Rechner \u00f6ffnen":{"tr":"Hesaplay\u0131c\u0131y\u0131 A\u00e7","en":"Open Calculator"},"Fl\u00e4che (m\u00b2)":{"tr":"Alan (m\u00b2)","en":"Area (m\u00b2)"},"Stunden / Pauschale":{"tr":"Saat / Sabit Fiyat","en":"Hours / Flat Rate"},"Menge / Stunden":{"tr":"Miktar / Saat","en":"Quantity / Hours"},"Tarif-Faktor":{"tr":"Tarife \u00c7arpan\u0131","en":"Tariff Factor"},"Berlin Live-Uhr":{"tr":"Berlin Canl\u0131 Saat","en":"Berlin Live Clock"},"Ortszeit Berlin \u00b7 MEZ/MESZ":{"tr":"Berlin Yerel Saati \u00b7 CET/CEST","en":"Berlin Local Time \u00b7 CET/CEST"},"\ud83d\udd52 Analoguhr":{"tr":"\ud83d\udd52 Analog Saat","en":"\ud83d\udd52 Analog Clock"},"Berlin Kalender":{"tr":"Berlin Takvimi","en":"Berlin Calendar"},"Feiertage Berlin & Clean&Go Servicezeiten":{"tr":"Berlin Resmi Tatilleri & Clean&Go \u00c7al\u0131\u015fma Saatleri","en":"Berlin Public Holidays & Clean&Go Service Hours"},"Wetter Berlin \u00b7 5 Tage":{"tr":"Berlin Hava Durumu \u00b7 5 G\u00fcn","en":"Berlin Weather \u00b7 5 Days"},"Live-Daten f\u00fcr Berlin":{"tr":"Berlin i\u00e7in canl\u0131 veriler","en":"Live weather data for Berlin"},"\ud83d\udccd Berlin, Deutschland":{"tr":"\ud83d\udccd Berlin, Almanya","en":"\ud83d\udccd Berlin, Germany"},"5-Tage-Vorhersage \u00b7 Berlin":{"tr":"5 G\u00fcnl\u00fck Tahmin \u00b7 Berlin","en":"5-Day Forecast \u00b7 Berlin"},"Hilft uns, unseren Service zu verbessern.":{"tr":"Hizmetimizi geli\u015ftirmemize yard\u0131mc\u0131 olur.","en":"Helps us improve our service."},"Notwendig":{"tr":"Yaln\u0131zca Gerekli","en":"Necessary Only"},"Alle akzeptieren":{"tr":"T\u00fcm\u00fcn\u00fc Kabul Et","en":"Accept All"},"Vorher":{"tr":"\u00d6nce","en":"Before"},"Nachher":{"tr":"Sonra","en":"After"},"Vergleich":{"tr":"Kar\u015f\u0131la\u015ft\u0131r","en":"Compare"},"\u00d6ffnen":{"tr":"A\u00e7","en":"Open"},"Schlie\u00dfen":{"tr":"Kapat","en":"Close"},"Standort & Anfahrt":{"tr":"Konum & Ula\u015f\u0131m","en":"Location & Directions"},"Route \u00f6ffnen \u2197":{"tr":"Rotay\u0131 A\u00e7 \u2197","en":"Open Route \u2197"},"Abholservice in ganz Berlin.":{"tr":"Berlin genelinde al\u0131m hizmeti.","en":"Pickup service across all of Berlin."}}};

    function readStoredLang(){
    try {
      var ls = localStorage.getItem('cleango_v91_lang') || localStorage.getItem('cg_lang') || localStorage.getItem('cleango_lang');
      if (ls) { var s = String(ls).toLowerCase().slice(0, 2); if (s === 'de' || s === 'tr' || s === 'en') return s; }
    } catch (e) {}
    try {
      var ss = sessionStorage.getItem('cg_lang');
      if (ss === 'de' || ss === 'tr' || ss === 'en') return ss;
    } catch (e) {}
    try {
      var cm = (document.cookie || '').match(/(?:^|;\s*)cg_lang=(de|tr|en)(?:;|$)/i);
      if (cm && cm[1]) return cm[1].toLowerCase();
    } catch (e) {}
    try {
      var wm = String(window.name || '').match(/__cgLang=(de|tr|en)/i);
      if (wm && wm[1]) return wm[1].toLowerCase();
    } catch (e) {}
    return '';
  }
  function persistLang(l){
    var v = (l === 'tr' || l === 'en') ? l : 'de';
    window.__cgCurrentLang = v;
    try { document.documentElement.setAttribute('lang', v); } catch (e) {}
    try {
      localStorage.setItem('cleango_v91_lang', v);
      localStorage.setItem('cg_lang', v);
      localStorage.setItem('cleango_lang', v);
    } catch (e) {}
    try { sessionStorage.setItem('cg_lang', v); } catch (e) {}
    try { document.cookie = 'cg_lang=' + v + '; path=/; max-age=15552000; SameSite=Lax'; } catch (e) {}
    try {
      var wn = String(window.name || '').replace(/__cgLang=(de|tr|en)/gi, '').trim();
      window.name = (wn ? wn + ' ' : '') + '__cgLang=' + v;
    } catch (e) {}
  }
  /* === V193_NO_SPLASH_RETURN_START === */
  (function initEarlyReturnSkipSplash(){
    var skip = false;
    var savedY = null;
    try {
      if (/[?&]nosplash=1\b/i.test(window.location.search || '')) skip = true;
      if (sessionStorage.getItem('cg_skip_splash_once') === '1') skip = true;
      var rawY = sessionStorage.getItem('cg_return_scroll_y');
      if (rawY !== null && rawY !== '') savedY = parseInt(rawY, 10);
      var navs = (typeof performance !== 'undefined' && performance.getEntriesByType) ? performance.getEntriesByType('navigation') : null;
      if (navs && navs[0] && navs[0].type === 'back_forward') skip = true;
    } catch (e) {}
    if (skip) {
      window.__cgSkipSplashReturn = true;
      try { document.documentElement.classList.add('cg-v158-no-splash'); } catch (e) {}
      try { sessionStorage.removeItem('cg_skip_splash_once'); } catch (e) {}
      try {
        if (/[?&]nosplash=1\b/i.test(window.location.search || '') && window.history && window.history.replaceState) {
          var cleanUrl = window.location.href.replace(/([?&])nosplash=1(&?)/i, function(m, p1, p2){ return p2 ? p1 : ''; }).replace(/\?#/, '#').replace(/\?$/, '');
          window.history.replaceState(null, '', cleanUrl);
        }
      } catch (e) {}
      var restoreScroll = function(){
        try {
          if (typeof savedY === 'number' && !isNaN(savedY) && savedY > 0) {
            window.scrollTo({ top: savedY, behavior: 'auto' });
          } else if (window.location.hash) {
            var tEl = document.querySelector(window.location.hash);
            if (tEl) tEl.scrollIntoView({ behavior: 'auto', block: 'start' });
          }
        } catch (e) {}
      };
      document.addEventListener('DOMContentLoaded', function(){
        setTimeout(restoreScroll, 40);
        setTimeout(restoreScroll, 220);
      }, { once: true });
      window.addEventListener('load', function(){
        setTimeout(function(){
          restoreScroll();
          try { sessionStorage.removeItem('cg_return_scroll_y'); } catch (e) {}
        }, 90);
      }, { once: true });
    }
    document.addEventListener('click', function(ev){
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href*="assets/partner/"], #cgPtDocOpenLink') : null;
      if (!a || a.hasAttribute('download')) return;
      try {
        sessionStorage.setItem('cg_skip_splash_once', '1');
        sessionStorage.setItem('cg_return_scroll_y', String(Math.round(window.scrollY || window.pageYOffset || 0)));
      } catch (e) {}
    }, true);
  })();
  /* === V193_NO_SPLASH_RETURN_END === */
  (function initEarlySavedLang(){
    var saved = readStoredLang();
    if (saved) {
      window.__cgCurrentLang = saved;
      try { document.documentElement.setAttribute('lang', saved); } catch (e) {}
    }
  })();
  function getLang(){
    try {
      var raw = window.__cgCurrentLang || readStoredLang() || (document.documentElement && document.documentElement.getAttribute('lang')) || 'de';
      var s = String(raw || 'de').toLowerCase().slice(0, 2);
      return (s === 'tr' || s === 'en') ? s : 'de';
    } catch (e) { return 'de'; }
  }

  function norm(s){
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  function ui(key, fallback){
    var l = getLang();
    var dict = DATA.ui[l] || DATA.ui.de;
    if (dict && dict[key] !== undefined) return dict[key];
    if (DATA.ui.de && DATA.ui.de[key] !== undefined) return DATA.ui.de[key];
    return fallback !== undefined ? fallback : '';
  }

  function unit(u){
    var l = getLang();
    if (l === 'de' || !u) return u || '';
    var key = norm(u);
    var entry = DATA.units[key];
    if (entry && entry[l]) return entry[l];
    return u;
  }

  function tariff(t){
    var l = getLang();
    if (!t) return { name: '', meta: '' };
    var entry = DATA.tariffs[t.id];
    if (entry && entry[l]) return entry[l];
    return { name: t.name || '', meta: t.meta || '' };
  }

  function svc(s){
    var l = getLang();
    if (!s) return { name: '', short: '', desc: '', quickBullets: [] };
    if (l === 'de') {
      return {
        name: s.name || '',
        short: s.short || '',
        desc: s.desc || '',
        quickBullets: (s.quickBullets && s.quickBullets.length) ? s.quickBullets : [s.desc || '']
      };
    }
    var tr = DATA.services[s.id] && DATA.services[s.id][l];
    if (!tr) {
      return {
        name: s.name || '',
        short: s.short || '',
        desc: s.desc || '',
        quickBullets: (s.quickBullets && s.quickBullets.length) ? s.quickBullets : [s.desc || '']
      };
    }
    return tr;
  }

  function priceRow(svcId, rowIdx, r){
    var l = getLang();
    if (!r) return { title: '', note: '', unit: '' };
    if (l === 'de') return { title: r.title || '', note: r.note || '', unit: r.unit || '' };
    var tr = DATA.services[svcId] && DATA.services[svcId][l];
    if (tr && Array.isArray(tr.prices)) {
      var pr = tr.prices[rowIdx];
      if (pr) {
        return {
          title: pr.title || r.title || '',
          note: pr.note || r.note || '',
          unit: pr.unit || unit(r.unit)
        };
      }
    }
    return { title: r.title || '', note: r.note || '', unit: unit(r.unit) };
  }

  function carpetItem(r, idx){
    var l = getLang();
    if (!r) return { title: '', note: '', unit: '' };
    if (l === 'de') return { title: r.title || '', note: r.note || '', unit: r.unit || '' };
    var tep = DATA.services.teppich && DATA.services.teppich[l];
    if (tep && Array.isArray(tep.prices)) {
      var target = norm(r.title);
      var baseArr = [
        'Kunstfaser- & Maschinenteppich (Standard)',
        'Hochflorteppich (Shaggy)',
        'Wollteppich (100 % Wolle)',
        'Perser- & Orientteppich',
        'Seiden- & Designerteppich'
      ];
      for (var i = 0; i < baseArr.length; i++) {
        if (norm(baseArr[i]) === target && tep.prices[i]) return tep.prices[i];
      }
      if (tep.prices[idx]) return tep.prices[idx];
    }
    return { title: r.title || '', note: r.note || '', unit: unit(r.unit) };
  }

  function baSet(idx, cur){
    var l = getLang();
    if (!cur) return { title: '', caption: '' };
    if (l === 'de') return { title: cur.title || '', caption: cur.caption || cur.title || '' };
    var entry = DATA.baSets[idx] && DATA.baSets[idx][l];
    if (entry) return entry;
    return { title: cur.title || '', caption: cur.caption || cur.title || '' };
  }

  function review(r, idx){
    var l = getLang();
    if (!r) return { service: '', text: '' };
    if (l === 'de') return { service: r.service || '', text: r.text || '' };
    for (var i = 0; i < DATA.reviews.length; i++) {
      if ((r.id && DATA.reviews[i].id === r.id) || i === idx) {
        if (DATA.reviews[i][l]) return DATA.reviews[i][l];
      }
    }
    return { service: r.service || '', text: r.text || '' };
  }

  function waSvc(s){
    var loc = svc(s);
    return ui('waSvcPrefix') + (loc.name || s.name || '') + '.';
  }

  function extraLabel(el, idx){
    var l = getLang();
    if (!el) return '';
    if (typeof idx === 'number' && DATA.extras[idx]) return DATA.extras[idx][l] || DATA.extras[idx].de;
    var orig = el.getAttribute('data-ex-lbl-orig') || el.dataset.exLbl || '';
    var nOrig = norm(orig);
    for (var i = 0; i < DATA.extras.length; i++) {
      if (norm(DATA.extras[i].de) === nOrig) return DATA.extras[i][l] || DATA.extras[i].de;
    }
    return el.dataset.exLbl || '';
  }

  function brandingMap(b, map){
    var l = getLang();
    if (l === 'de') return map;
    map.subtitle = ui('tagline', b.subtitle);
    map.companyOwner = b.company + ' \u00B7 ' + ui('ownerShort', 'Inh.') + ' ' + b.owner;
    map.serviceHoursPhone = ui('hoursPhone', b.serviceHoursPhone);
    map.deliveryNote = ui('deliveryNote', b.deliveryNote);
    map.copyrightText = '\u00A9 2027 ' + b.company + ' \u00B7 ' + ui('ownerShort', 'Inh.') + ' ' + b.owner;
    delete map.heroHeadline;
    delete map.heroAccent;
    delete map.heroDesc;
    return map;
  }

  function isExcludedStatic(el){
    if (!el || el.nodeType !== 1) return true;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG' || tag === 'PATH' || tag === 'TEXTAREA' || tag === 'INPUT') return true;
    if (el.closest && el.closest(
      '#cgSupModal, #supModal, [id*="supModal" i], ' +
      '#cgServicesGrid, #cgPriceTabs, #cgTariffBar, #cgPriceList, #calcType, #cgBaTabs, #cgReviewsGrid, ' +
      '#cgBerlinHolidayBanner, #cgBerlinHolidayTopBar, #cgHolMiniTab, ' +
      '#cgKitaPromoCard, #cgKitaCalcModal, ' +
      '#cgPartnerPromoCard, #cgPartnerLeadModal, #cgPartnerContractModal, ' +
      '#cgCookieBarV101'
    )) return true;
    return false;
  }

  function localizeCalcExtras(){
    var l = getLang();
    var box = document.getElementById('calcExtrasChecks');
    if (!box) return;
    var labels = box.querySelectorAll('label');
    for (var i = 0; i < labels.length; i++) {
      var lbl = labels[i];
      var inp = lbl.querySelector('input');
      var span = lbl.querySelector('span');
      var ex = DATA.extras[i];
      if (!ex) continue;
      if (inp && !inp.getAttribute('data-ex-lbl-orig')) {
        inp.setAttribute('data-ex-lbl-orig', inp.dataset.exLbl || ex.de);
      }
      var txt = ex[l] || ex.de;
      if (inp) inp.dataset.exLbl = txt;
      if (span) span.textContent = txt;
    }
  }

  function applyLegalNotes(){
    var l = getLang();
    var note = ui('legalNote', '');
    ['cgImpressumModal', 'cgDatenschutzModal'].forEach(function(id){
      var m = document.getElementById(id);
      if (!m) return;
      var body = m.querySelector('.modal-body, .cg-modal-body') || m.querySelector('h2')?.parentElement;
      if (!body) return;
      var bEl = m.querySelector('.cg-v190-legal-note');
      if (!note) {
        if (bEl) bEl.remove();
        return;
      }
      if (!bEl) {
        bEl = document.createElement('div');
        bEl.className = 'cg-v190-legal-note';
        var h2 = m.querySelector('h2');
        if (h2 && h2.parentNode) h2.parentNode.insertBefore(bEl, h2.nextSibling);
      }
      bEl.textContent = note;
    });
  }

  function applyNavTabs(lang){
    var l = lang || getLang();
    var links = document.querySelectorAll('#cgDesktopNav a, #cgDesktopNav button, #cgMobileNav a, #cgMobileNav button, nav a, nav button, [data-nav-id]');
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      if (el.classList.contains('brand-text') || el.closest('.brand-link, .hdr-live-dock, #cgLangMenu, #cgLangDropdown, #cgBerlinHolidayBanner, #cgBerlinHolidayTopBar')) continue;
      var navId = el.getAttribute('data-nav-id') || '';
      var href = el.getAttribute('href') || '';
      var key = '';
      if (navId && DATA.navTabs[navId]) key = navId;
      else if (href === '#top' || href === '#') key = 'nav-top';
      else if (href === '#leistungen') key = 'nav-leistungen';
      else if (href === '#preise') key = 'nav-preise';
      else if (href === '#ergebnisse') key = 'nav-ergebnisse';
      else if (href === '#kontakt') key = 'nav-kontakt';
      if (!key) {
        var origN = norm(el.getAttribute('data-cg190-nav-orig') || el.textContent);
        Object.keys(DATA.navTabs).forEach(function(k){
          if (DATA.navTabs[k].de === origN) key = k;
        });
      }
      if (key && DATA.navTabs[key] && !el.querySelector('svg, img, .cg-live-pill, .brand-name, .cg-cine-brand')) {
        if (!el.getAttribute('data-cg190-nav-orig')) el.setAttribute('data-cg190-nav-orig', DATA.navTabs[key].de);
        el.textContent = DATA.navTabs[key][l] || DATA.navTabs[key].de;
      }
    }
  }

  function applyStaticMap(lang){
    var l = lang || getLang();
    var map = DATA.staticMap;
    var els = document.querySelectorAll('h1, h2, h3, h4, h5, p, span, div, label, button, a, option, li');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (isExcludedStatic(el)) continue;
      if (el.children && el.children.length > 0) continue;
      if (el.hasAttribute('data-i18n')) continue;
      var orig = el.getAttribute('data-cg190-orig');
      if (orig === null) {
        var raw = el.textContent || '';
        var n = norm(raw);
        if (!n || !map[n]) continue;
        orig = n;
        el.setAttribute('data-cg190-orig', orig);
      }
      var entry = map[orig];
      if (!entry) continue;
      var nextTxt = (l === 'de') ? orig : (entry[l] || orig);
      if (el.textContent !== nextTxt) el.textContent = nextTxt;
    }

    var baBef = document.getElementById('cgBaTagBefore');
    var baAft = document.getElementById('cgBaTagAfter');
    if (baBef) baBef.textContent = ui('baBefore');
    if (baAft) baAft.textContent = ui('baAfter');
    var baViews = document.querySelectorAll('[data-baview]');
    for (var v = 0; v < baViews.length; v++) {
      var m = baViews[v].getAttribute('data-baview');
      if (m === 'before') baViews[v].textContent = ui('baBefore');
      else if (m === 'after') baViews[v].textContent = ui('baAfter');
      else if (m === 'split') baViews[v].textContent = ui('baSplit');
    }

    var kp = document.getElementById('cgKitaPrev');
    var kn = document.getElementById('cgKitaNext');
    if (kp) kp.setAttribute('aria-label', l === 'tr' ? '\u00D6nceki hal\u0131' : (l === 'en' ? 'Previous rug' : 'Vorheriger Teppich'));
    if (kn) kn.setAttribute('aria-label', l === 'tr' ? 'Sonraki hal\u0131' : (l === 'en' ? 'Next rug' : 'N\u00E4chster Teppich'));

    var lb = document.getElementById('cgLangBtn');
    if (lb) lb.setAttribute('title', l === 'tr' ? 'Dil se\u00E7in (Deutsch / T\u00FCrk\u00E7e / English)' : (l === 'en' ? 'Choose language (Deutsch / T\u00FCrk\u00E7e / English)' : 'Sprache w\u00E4hlen (Deutsch / T\u00FCrk\u00E7e / English)'));

    var liveBadge = document.querySelectorAll('.cg-live-pill, #cgLivePill');
    for (var b = 0; b < liveBadge.length; b++) {
      liveBadge[b].textContent = l === 'tr' ? 'CANLI' : 'LIVE';
      liveBadge[b].classList.toggle('cg-live-pill-tr', l === 'tr');
    }

    localizeCalcExtras();
    applyNavTabs(l);
    applyLegalNotes();
  }

  function syncAccordionLabels(){
    var openTxt = ui('accOpen');
    var closeTxt = ui('accClose');
    var pairs = [
      ['#cgPriceAccBar', '#cgPriceToggleLbl'],
      ['#cgStepsAccBar', '#cgStepsToggleLbl'],
      ['#cgPlzAccBar', '#cgPlzToggleLbl'],
      ['#cgInfoAccBar', '#cgInfoToggleLbl'],
      ['#cgFormAccBar', '#cgFormToggleLbl']
    ];
    pairs.forEach(function(p){
      var bar = document.querySelector(p[0]);
      var lbl = document.querySelector(p[1]);
      if (!bar || !lbl) return;
      var isOpen = bar.classList.contains('is-open') || bar.getAttribute('aria-expanded') === 'true';
      lbl.textContent = isOpen ? closeTxt : openTxt;
    });
  }

  function syncServiceDom(){
    var grid = document.getElementById('cgServicesGrid');
    if (!grid) return;
    var btns = grid.querySelectorAll('[data-svc-info]');
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].getAttribute('data-svc-info');
      var ul = grid.querySelector('[data-svc-bullets="' + id + '"]');
      var isOpen = !!(ul && ul.classList.contains('is-open'));
      btns[i].textContent = isOpen ? ui('svcBtnLess') : ui('svcBtnInfo');
    }
    var pBtns = grid.querySelectorAll('[data-jump-cat]');
    for (var j = 0; j < pBtns.length; j++) pBtns[j].textContent = ui('svcBtnPrices');
    var aBtns = grid.querySelectorAll('.service-actions .btn-wa');
    for (var k = 0; k < aBtns.length; k++) aBtns[k].textContent = ui('svcBtnAsk');
  }

  function applyAll(lang, skipCore){
    if (window.__cgV190Applying) return;
    window.__cgV190Applying = true;
    try {
      var l = (lang === 'tr' || lang === 'en' || lang === 'de') ? lang : getLang();
      window.__cgCurrentLang = l;
      if (document.documentElement.getAttribute('lang') !== l) {
        document.documentElement.setAttribute('lang', l);
      }
      if (!skipCore && typeof window.__cgCoreApplyLanguage === 'function') {
        try { window.__cgCoreApplyLanguage(l, true); } catch (e) {}
      }
      if (typeof window.__cgV190Branding === 'function') {
        try { window.__cgV190Branding(); } catch (e) {}
      }
      if (typeof window.__cgV190Nav === 'function') {
        try { window.__cgV190Nav(); } catch (e) {}
      }
      if (typeof window.__cgV190Services === 'function') {
        try { window.__cgV190Services(); } catch (e) {}
      }
      if (typeof window.__cgV190Prices === 'function') {
        try { window.__cgV190Prices(); } catch (e) {}
      }
      if (typeof window.__cgV190Ba === 'function') {
        try { window.__cgV190Ba(); } catch (e) {}
      }
      if (typeof window.__cgV190Reviews === 'function') {
        try { window.__cgV190Reviews(); } catch (e) {}
      }
      normalizePriceRowStyles();
      syncServiceDom();
      syncAccordionLabels();
      applyStaticMap(l);
      if (typeof window.__cgV190Ticker === 'function') { try { window.__cgV190Ticker(); } catch (e) {} }
      if (typeof window.__cgV193SyncPartner === 'function') { try { window.__cgV193SyncPartner(); } catch (e) {} }
      if (typeof window.__cgV193SyncKita === 'function') { try { window.__cgV193SyncKita(); } catch (e) {} }
      if (typeof window.__cgV193SyncHoliday === 'function') { try { window.__cgV193SyncHoliday(); } catch (e) {} }
      if (typeof window.__cgV198SyncLang === 'function') { try { window.__cgV198SyncLang(l); } catch (e) {} } if (typeof window.__cgV216SyncMobileTabs === 'function') { try { window.__cgV216SyncMobileTabs(l); } catch (e) {} }
      if (typeof window.__cgSyncCookieLang === 'function') {
        try { window.__cgSyncCookieLang(l, true); } catch (e) {}
      }
      if (typeof window.cgV138Refresh === 'function') {
        try { window.cgV138Refresh(); } catch (e) {}
      }
    } finally {
      window.__cgV190Applying = false;
    }
  }

  function normalizePriceRowStyles(){
    var list = document.getElementById('cgPriceList');
    if (!list) return;
    var rows = list.querySelectorAll('.price-row');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      row.style.removeProperty('min-height');
      row.style.removeProperty('height');
      row.style.removeProperty('font-size');
      row.style.removeProperty('font-weight');
      row.style.removeProperty('padding');
      row.style.removeProperty('margin');
      var parts = row.querySelectorAll('div, span');
      for (var j = 0; j < parts.length; j++) {
        parts[j].style.removeProperty('font-size');
        parts[j].style.removeProperty('font-weight');
        parts[j].style.removeProperty('min-height');
        parts[j].style.removeProperty('height');
        parts[j].style.removeProperty('margin');
        parts[j].style.removeProperty('padding');
        parts[j].style.removeProperty('line-height');
        parts[j].style.removeProperty('letter-spacing');
        parts[j].style.removeProperty('word-spacing');
      }
    }
  }

  function reapplyDynamic(){
    if (window.__cgV190Applying) return;
    window.__cgV190Applying = true;
    try {
      var l = getLang();
      if (typeof window.__cgV190Services === 'function') { try { window.__cgV190Services(); } catch (e) {} }
      if (typeof window.__cgV190Prices === 'function') { try { window.__cgV190Prices(); } catch (e) {} }
      if (typeof window.__cgV190Ba === 'function') { try { window.__cgV190Ba(); } catch (e) {} }
      if (typeof window.__cgV190Reviews === 'function') { try { window.__cgV190Reviews(); } catch (e) {} }
      if (typeof window.__cgV190Ticker === 'function') { try { window.__cgV190Ticker(); } catch (e) {} }
      normalizePriceRowStyles();
      syncServiceDom();
      syncAccordionLabels();
      applyStaticMap(l);
    } finally {
      window.__cgV190Applying = false;
    }
  }

  var switchTimer = 0;
  var enterTimer = 0;
  function switchSmooth(nextLang){
    var target = (nextLang === 'tr' || nextLang === 'en') ? nextLang : 'de';
    var menu = document.getElementById('cgLangMenu');
    if (menu) menu.classList.remove('is-open');
    var lBtn = document.getElementById('cgLangBtn');
    if (lBtn) lBtn.setAttribute('aria-expanded', 'false');
    if (target === getLang()) return;

    var reduce = false;
    try { reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    clearTimeout(switchTimer);
    clearTimeout(enterTimer);

    function commit(){
      window.__cgV190SuppressObsUntil = Date.now() + 700;
      persistLang(target);
      if (typeof window.__cgCoreApplyLanguage === 'function') {
        window.__cgV190Applying = true;
        try { window.__cgCoreApplyLanguage(target, true); } catch (e) {}
        window.__cgV190Applying = false;
        applyAll(target, true);
      } else {
        var opt = document.querySelector('#cgLangMenu .cg-lang-opt[data-lang="' + target + '"]');
        if (opt) {
          window.__cgV190BypassClick = true;
          try { opt.click(); } catch (e) {}
          window.__cgV190BypassClick = false;
        }
        applyAll(target, true);
      }
      normalizePriceRowStyles();
      if (typeof window.showToast === 'function') {
        try { window.showToast(ui('langToast')); } catch (e) {}
      }
    }

    if (reduce) {
      commit();
      return;
    }

    var root = document.documentElement;
    root.classList.remove('cg-lang-enter');
    root.classList.add('cg-lang-switching');
      switchTimer = setTimeout(function(){
        commit();
        requestAnimationFrame(function(){
          requestAnimationFrame(function(){
            root.classList.remove('cg-lang-switching');
            root.classList.add('cg-lang-enter');
            enterTimer = setTimeout(function(){
              root.classList.remove('cg-lang-enter');
            }, 260);
          });
        });
      }, 95);
  }

  /* === V190_TICKER_AUTO_I18N_START === */
  var TK_CACHE_KEY = 'cg_ticker_i18n_cache_v190';
  var TK_INFLIGHT = {};
  var TK_FAILED = {};
  var TK_EXACT_BADGES = {
    'gratis abholung': { de: 'GRATIS ABHOLUNG', tr: '\u00dcCRETS\u0130Z ALIM', en: 'FREE PICKUP' },
    'kostenlose abholung': { de: 'KOSTENLOSE ABHOLUNG', tr: '\u00dcCRETS\u0130Z ALIM', en: 'FREE PICKUP' },
    '100% bio': { de: '100% BIO', tr: '%100 B\u0130YO', en: '100% ORGANIC' },
    'vollservice': { de: 'VOLLSERVICE', tr: 'TAM H\u0130ZMET', en: 'FULL SERVICE' },
    'whatsapp': { de: 'WHATSAPP', tr: 'WHATSAPP', en: 'WHATSAPP' },
    '-15% kita & schule': { de: '-15% KITA & SCHULE', tr: '-%15 KRE\u015e & OKUL', en: '-15% DAYCARE & SCHOOL' },
    'aktion': { de: 'AKTION', tr: 'KAMPANYA', en: 'OFFER' },
    'angebot': { de: 'ANGEBOT', tr: 'TEKL\u0130F', en: 'DEAL' },
    'sonderangebot': { de: 'SONDERANGEBOT', tr: '\u00d6ZEL FIRSAT', en: 'SPECIAL OFFER' },
    'rabatt': { de: 'RABATT', tr: '\u0130ND\u0130R\u0130M', en: 'DISCOUNT' },
    'neu': { de: 'NEU', tr: 'YEN\u0130', en: 'NEW' },
    'express': { de: 'EXPRESS', tr: 'EKSPRES', en: 'EXPRESS' },
    '24h-service': { de: '24H-SERVICE', tr: '24 SAAT H\u0130ZMET', en: '24H SERVICE' },
    'tipp': { de: 'TIPP', tr: '\u0130PUCU', en: 'TIP' },
    'info': { de: 'INFO', tr: 'B\u0130LG\u0130', en: 'INFO' },
    'hinweis': { de: 'HINWEIS', tr: 'DUYURU', en: 'NOTICE' },
    'winterdienst': { de: 'WINTERDIENST', tr: 'KI\u015e H\u0130ZMET\u0130', en: 'WINTER SERVICE' },
    'gartenpflege': { de: 'GARTENPFLEGE', tr: 'BAH\u00c7E BAKIMI', en: 'GARDEN CARE' },
    'teppichreinigung': { de: 'TEPPICHREINIGUNG', tr: 'HALI YIKAMA', en: 'CARPET CLEANING' },
    'geb\u00e4udereinigung': { de: 'GEB\u00c4UDEREINIGUNG', tr: 'B\u0130NA TEM\u0130ZL\u0130\u011e\u0130', en: 'BUILDING CLEANING' },
    'b\u00fcroreinigung': { de: 'B\u00dcROREINIGUNG', tr: 'OF\u0130S TEM\u0130ZL\u0130\u011e\u0130', en: 'OFFICE CLEANING' },
    'entr\u00fcmpelung': { de: 'ENTR\u00dcMPELUNG', tr: 'BO\u015eALTMA', en: 'CLEARANCE' },
    'top-preis': { de: 'TOP-PREIS', tr: 'EN \u0130Y\u0130 F\u0130YAT', en: 'TOP PRICE' },
    'hygiene': { de: 'HYGIENE', tr: 'H\u0130JYEN', en: 'HYGIENE' },
    'garantie': { de: 'GARANTIE', tr: 'GARANT\u0130', en: 'GUARANTEE' }
  };
  var TK_EXACT_TEXTS = {
    'teppichreinigung berlin: abholung & lieferung in 1-3 werktagen': {
      de: 'Teppichreinigung Berlin: Abholung & Lieferung in 1\u20133 Werktagen',
      tr: 'Berlin Hal\u0131 Y\u0131kama: 1\u20133 \u0130\u015f G\u00fcn\u00fcnde Al\u0131m ve Teslimat',
      en: 'Carpet Cleaning Berlin: Pickup & Delivery in 1\u20133 Business Days'
    },
    'faserschonende bio-tiefenw\u00e4sche \u00b7 hygienisch frisch & allergikerfreundlich': {
      de: 'Faserschonende Bio-Tiefenw\u00e4sche \u00b7 Hygienisch frisch & allergikerfreundlich',
      tr: 'Lif Dostu Biyo Derin Y\u0131kama \u00b7 Hijyenik Ferah ve Alerji Dostu',
      en: 'Fiber-Gentle Organic Deep Wash \u00b7 Hygienically Fresh & Allergy-Friendly'
    },
    'teppich, garten, geb\u00e4ude, b\u00fcro, winterdienst & entr\u00fcmpelung aus einer hand': {
      de: 'Teppich, Garten, Geb\u00e4ude, B\u00fcro, Winterdienst & Entr\u00fcmpelung aus einer Hand',
      tr: 'Hal\u0131, Bah\u00e7e, Bina, Ofis, K\u0131\u015f Hizmeti ve Bo\u015faltma Tek Elden',
      en: 'Carpet, Garden, Building, Office, Winter Service & Clearance from One Source'
    },
    'whatsapp 24/7: 0176 87450322 \u00b7 telefon-terminannahme mo-fr 09:00-18:00, sa 10:00-15:00 uhr': {
      de: 'WhatsApp 24/7: 0176 87450322 \u00b7 Telefon-Terminannahme Mo\u2013Fr 09:00\u201318:00, Sa 10:00\u201315:00 Uhr',
      tr: 'WhatsApp 7/24: 0176 87450322 \u00b7 Telefonla Randevu Pzt\u2013Cum 09:00\u201318:00, Cmt 10:00\u201315:00',
      en: 'WhatsApp 24/7: 0176 87450322 \u00b7 Phone Appointments Mon\u2013Fri 09:00\u201318:00, Sat 10:00\u201315:00'
    },
    'whatsapp 24/7: 0176 87450322 \u00b7 telefon-terminannahme mo-fr 09-18, sa 10-15 uhr': {
      de: 'WhatsApp 24/7: 0176 87450322 \u00b7 Telefon-Terminannahme Mo\u2013Fr 09\u201318, Sa 10\u201315 Uhr',
      tr: 'WhatsApp 7/24: 0176 87450322 \u00b7 Telefonla Randevu Pzt\u2013Cum 09\u201318, Cmt 10\u201315',
      en: 'WhatsApp 24/7: 0176 87450322 \u00b7 Phone Appointments Mon\u2013Fri 09\u201318, Sat 10\u201315'
    },
    'f\u00fcr berliner kitas & schuleinrichtungen: 15 % dauer-rabatt auf kindgerechte bio-tiefenw\u00e4sche': {
      de: 'F\u00fcr Berliner Kitas & Schuleinrichtungen: 15 % Dauer-Rabatt auf kindgerechte Bio-Tiefenw\u00e4sche',
      tr: 'Berlin Kre\u015f ve Okullar\u0131 i\u00e7in: \u00c7ocuk Dostu Biyo Derin Y\u0131kamada %15 Kal\u0131c\u0131 \u0130ndirim',
      en: 'For Berlin Daycares & Schools: 15% Permanent Discount on Kid-Safe Organic Deep Wash'
    },
    'kostenlose abholung & r\u00fccklieferung ab 60 \u20ac auftragswert in berlin': {
      de: 'Kostenlose Abholung & R\u00fccklieferung ab 60 \u20ac Auftragswert in Berlin',
      tr: 'Berlin\u2019de 60 \u20ac ve \u00dczeri Sipari\u015flerde \u00dccretsiz Al\u0131m ve Teslimat',
      en: 'Free Pickup & Return Delivery in Berlin from \u20ac60 Order Value'
    },
    'bio-tiefenw\u00e4sche \u00b7 faserschonend & hygienisch frisch': {
      de: 'Bio-Tiefenw\u00e4sche \u00b7 Faserschonend & hygienisch frisch',
      tr: 'Biyo Derin Y\u0131kama \u00b7 Lif Dostu ve Hijyenik Ferah',
      en: 'Organic Deep Wash \u00b7 Fiber-Gentle & Hygienically Fresh'
    },
    'alle dienstleistungen aus einer hand \u00b7 privat & gewerbe': {
      de: 'Alle Dienstleistungen aus einer Hand \u00b7 Privat & Gewerbe',
      tr: 'T\u00fcm Hizmetler Tek Elden \u00b7 Bireysel ve Kurumsal',
      en: 'All Services from One Source \u00b7 Residential & Commercial'
    }
  };
  var TK_PHRASES = [
    ['abholung & r\u00fccklieferung', 'al\u0131m ve teslimat', 'pickup & return delivery'],
    ['abholung und r\u00fccklieferung', 'al\u0131m ve teslimat', 'pickup and return delivery'],
    ['abholung & lieferung', 'al\u0131m ve teslimat', 'pickup & delivery'],
    ['abholung und lieferung', 'al\u0131m ve teslimat', 'pickup and delivery'],
    ['kostenlose abholung', '\u00fccretsiz al\u0131m', 'free pickup'],
    ['gratis abholung', '\u00fccretsiz al\u0131m', 'free pickup'],
    ['aus einer hand', 'tek elden', 'from one source'],
    ['privat & gewerbe', 'bireysel ve kurumsal', 'residential & commercial'],
    ['privat und gewerbe', 'bireysel ve kurumsal', 'residential and commercial'],
    ['telefon-terminannahme', 'telefonla randevu', 'phone appointments'],
    ['termin vereinbaren', 'randevu al\u0131n', 'book an appointment'],
    ['jetzt anfragen', '\u015fimdi teklif al\u0131n', 'request now'],
    ['jetzt buchen', '\u015fimdi rezervasyon yap\u0131n', 'book now'],
    ['auf anfrage', 'talep \u00fczerine', 'on request'],
    ['bio-tiefenw\u00e4sche', 'biyo derin y\u0131kama', 'organic deep wash'],
    ['dauer-rabatt', 'kal\u0131c\u0131 indirim', 'permanent discount'],
    ['sonderangebot', '\u00f6zel f\u0131rsat', 'special offer'],
    ['neues angebot', 'yeni teklif', 'new offer'],
    ['in berlin', 'Berlin\u2019de', 'in Berlin'],
    ['berliner kitas', 'Berlin kre\u015fleri', 'Berlin daycares'],
    ['schuleinrichtungen', 'okul kurumlar\u0131', 'schools'],
    ['kindgerechte', '\u00e7ocuk dostu', 'kid-safe'],
    ['allergikerfreundlich', 'alerji dostu', 'allergy-friendly'],
    ['faserschonende', 'lif dostu', 'fiber-gentle'],
    ['faserschonend', 'lif dostu', 'fiber-gentle'],
    ['hygienisch frisch', 'hijyenik ferah', 'hygienically fresh'],
    ['teppichreinigung', 'hal\u0131 y\u0131kama', 'carpet cleaning'],
    ['gartenpflege', 'bah\u00e7e bak\u0131m\u0131', 'garden care'],
    ['geb\u00e4udereinigung', 'bina temizli\u011fi', 'building cleaning'],
    ['b\u00fcroreinigung', 'ofis temizli\u011fi', 'office cleaning'],
    ['treppenhausreinigung', 'merdiven temizli\u011fi', 'stairwell cleaning'],
    ['winterdienst', 'k\u0131\u015f hizmeti', 'winter service'],
    ['entr\u00fcmpelung', 'bo\u015faltma', 'clearance'],
    ['dienstleistungen', 'hizmetler', 'services'],
    ['dienstleistung', 'hizmet', 'service'],
    ['vollservice', 'tam hizmet', 'full service'],
    ['auftragswert', 'sipari\u015f tutar\u0131', 'order value'],
    ['werktagen', 'i\u015f g\u00fcn\u00fcnde', 'business days'],
    ['werktage', 'i\u015f g\u00fcn\u00fc', 'business days'],
    ['\u00f6ffnungszeiten', '\u00e7al\u0131\u015fma saatleri', 'opening hours'],
    ['erreichbar', 'ula\u015f\u0131labilir', 'available'],
    ['schnell', 'h\u0131zl\u0131', 'fast'],
    ['zuverl\u00e4ssig', 'g\u00fcvenilir', 'reliable'],
    ['termintreu', 'zaman\u0131nda', 'punctual'],
    ['sauber', 'temiz', 'clean'],
    ['kostenlos', '\u00fccretsiz', 'free'],
    ['gratis', '\u00fccretsiz', 'free'],
    ['rabatt', 'indirim', 'discount'],
    ['aktion', 'kampanya', 'promotion'],
    ['angebot', 'teklif', 'offer'],
    ['preise', 'fiyatlar', 'prices'],
    ['preis', 'fiyat', 'price'],
    ['termin', 'randevu', 'appointment'],
    ['abholung', 'al\u0131m', 'pickup'],
    ['lieferung', 'teslimat', 'delivery'],
    ['teppich', 'hal\u0131', 'carpet'],
    ['garten', 'bah\u00e7e', 'garden'],
    ['geb\u00e4ude', 'bina', 'building'],
    ['b\u00fcro', 'ofis', 'office'],
    ['heute', 'bug\u00fcn', 'today'],
    ['morgen', 'yar\u0131n', 'tomorrow'],
    ['woche', 'hafta', 'week'],
    ['monat', 'ay', 'month'],
    ['stunden', 'saat', 'hours'],
    ['stunde', 'saat', 'hour'],
    ['tage', 'g\u00fcn', 'days'],
    ['tag', 'g\u00fcn', 'day'],
    ['neu', 'yeni', 'new'],
    ['f\u00fcr', 'i\u00e7in', 'for'],
    ['und', 've', 'and'],
    ['mit', 'ile', 'with'],
    ['oder', 'veya', 'or'],
    ['bis', 'kadar', 'until'],
    ['ab', 'itibaren', 'from'],
    ['uhr', '', ''],
    ['mo\u2013fr', 'Pzt\u2013Cum', 'Mon\u2013Fri'],
    ['mo-fr', 'Pzt-Cum', 'Mon-Fri'],
    ['mo\u2013sa', 'Pzt\u2013Cmt', 'Mon\u2013Sat'],
    ['mo-sa', 'Pzt-Cmt', 'Mon-Sat'],
    ['sa', 'Cmt', 'Sat'],
    ['so', 'Paz', 'Sun'],
    ['24/7', '7/24', '24/7']
  ];

  function loadTkCache(){
    try { return JSON.parse(localStorage.getItem(TK_CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveTkCache(obj){
    try { localStorage.setItem(TK_CACHE_KEY, JSON.stringify(obj)); } catch (e) {}
  }
  function splitLeadingSymbols(str){
    var s = String(str || '').trim();
    var m = s.match(/^((?:[\u2600-\u27BF\uD83C-\uDBFF\uDC00-\uDFFF\uFE0F\u200D\u2605\u2726\u2022]+|\s)+)(.*)$/);
    if (m && m[2] && m[2].trim()) return { prefix: m[1].trim() + ' ', body: m[2].trim() };
    return { prefix: '', body: s };
  }
  function normTkKey(str){
    return String(str || '').toLowerCase()
      .replace(/[\u2012\u2013\u2014\u2015]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function detectTkLang(str){
    var s = String(str || '');
    if (!s.trim()) return 'de';
    if (/[\u011f\u011e\u015f\u015e\u0131\u0130]/.test(s)) return 'tr';
    var low = s.toLowerCase();
    var trScore = 0, enScore = 0, deScore = 0;
    if (/[\u00e4\u00f6\u00fc\u00df]/.test(low)) deScore += 3;
    var trW = ['hal\u0131','y\u0131kama','\u00fccretsiz','indirim','temizlik','bah\u00e7e','randevu','teslimat','al\u0131m','hizmet','ofis','bina','kampanya','f\u0131rsat','yeni','fiyat','teklif','tek elden','bireysel','kurumsal'];
    var enW = ['carpet','cleaning','free','pickup','delivery','discount','offer','service','services','garden','office','building','winter','clearance','business days','appointment','organic','fresh','special','price','book now','on request'];
    var deW = ['teppich','reinigung','kostenlos','gratis','rabatt','angebot','abholung','lieferung','werktage','dienstleistung','garten','b\u00fcro','geb\u00e4ude','termin','aktion','winterdienst','entr\u00fcmpelung','aus einer hand','auf anfrage','uhr'];
    for (var i = 0; i < trW.length; i++) if (low.indexOf(trW[i]) !== -1) trScore++;
    for (var j = 0; j < enW.length; j++) if (low.indexOf(enW[j]) !== -1) enScore++;
    for (var k = 0; k < deW.length; k++) if (low.indexOf(deW[k]) !== -1) deScore++;
    if (trScore > deScore && trScore >= enScore && trScore > 0) return 'tr';
    if (enScore > deScore && enScore > trScore && enScore > 0) return 'en';
    return 'de';
  }
  function escapeRx(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function isAllUpper(s){
    var letters = s.replace(/[^A-Za-z\u00C0-\u024F\u0130\u0131\u015E\u015F\u011E\u011F]/g, '');
    return letters.length >= 2 && letters === letters.toUpperCase();
  }
  function applyCaseLike(orig, rep){
    if (!rep) return '';
    if (isAllUpper(orig)) return rep.toUpperCase();
    if (orig && orig[0] === orig[0].toUpperCase() && orig[0] !== orig[0].toLowerCase()) {
      return rep.charAt(0).toUpperCase() + rep.slice(1);
    }
    return rep;
  }
  function offlineTranslateTkPart(raw, targetLang, isBadge){
    var s = String(raw || '').trim();
    if (!s) return { text: '', exact: true, srcLang: targetLang };
    var parts = splitLeadingSymbols(s);
    var body = parts.body;
    var key = normTkKey(body);
    var exactMap = isBadge ? TK_EXACT_BADGES : TK_EXACT_TEXTS;
    if (exactMap[key] && exactMap[key][targetLang]) {
      return { text: parts.prefix + exactMap[key][targetLang], exact: true, srcLang: 'de' };
    }
    var exactKeys = Object.keys(exactMap);
    for (var ei = 0; ei < exactKeys.length; ei++) {
      var obj = exactMap[exactKeys[ei]];
      if (normTkKey(obj.tr) === key || normTkKey(obj.en) === key || normTkKey(obj.de) === key) {
        return { text: parts.prefix + (obj[targetLang] || body), exact: true, srcLang: detectTkLang(body) };
      }
    }
    var srcLang = detectTkLang(body);
    if (srcLang === targetLang) return { text: s, exact: true, srcLang: srcLang };
    var idxSrc = srcLang === 'tr' ? 1 : (srcLang === 'en' ? 2 : 0);
    var idxTgt = targetLang === 'tr' ? 1 : (targetLang === 'en' ? 2 : 0);
    var out = body;
    for (var p = 0; p < TK_PHRASES.length; p++) {
      var fromP = TK_PHRASES[p][idxSrc];
      var toP = TK_PHRASES[p][idxTgt];
      if (!fromP || fromP === toP) continue;
      var rx = new RegExp('(^|[\\s\\u00b7\\|\\-\\/,;:!\\?\\(])(' + escapeRx(fromP) + ')(?=$|[\\s\\u00b7\\|\\-\\/,;:!\\?\\)])', 'gi');
      out = out.replace(rx, function(m, pre, hit){
        if (!toP) return pre;
        return pre + applyCaseLike(hit, toP);
      });
    }
    if (targetLang === 'tr') out = out.replace(/(\d+)\s*%/g, '%$1');
    else if (targetLang === 'en') out = out.replace(/(\d+)\s*%/g, '$1%').replace(/%(\d+)/g, '$1%');
    else if (targetLang === 'de') out = out.replace(/%(\d+)/g, '$1 %');
    out = out.replace(/\s{2,}/g, ' ').replace(/\s+([,.:;!\?])/g, '$1').trim();
    if (isBadge && isAllUpper(body)) out = out.toUpperCase();
    return { text: parts.prefix + out, exact: false, srcLang: srcLang };
  }
  function fetchOnlineTranslation(text, srcLang, targetLang){
    if (typeof fetch !== 'function' || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      return Promise.resolve(null);
    }
    var parts = splitLeadingSymbols(text);
    var q = parts.body;
    if (!q || srcLang === targetLang) return Promise.resolve(text);
    var ctrl = (typeof AbortController === 'function') ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function(){ try { ctrl.abort(); } catch (e) {} }, 3500) : null;
    var url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=' + encodeURIComponent(srcLang || 'auto') + '&tl=' + encodeURIComponent(targetLang) + '&dt=t&q=' + encodeURIComponent(q);
    return fetch(url, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(data){
        if (timer) clearTimeout(timer);
        if (Array.isArray(data) && Array.isArray(data[0])) {
          var joined = data[0].map(function(seg){ return seg && seg[0] ? seg[0] : ''; }).join('').trim();
          if (joined) return parts.prefix + (isAllUpper(q) ? joined.toUpperCase() : joined);
        }
        return null;
      })
      .catch(function(){
        if (timer) clearTimeout(timer);
        return null;
      });
  }
  var tkRerenderTimer = null;
  function scheduleOnlineTkRefine(rawStr, srcLang, targetLang, isBadge, onUpdated){
    var clean = String(rawStr || '').trim();
    if (!clean || srcLang === targetLang) return;
    var cKey = targetLang + '||' + (isBadge ? 'B' : 'T') + '||' + clean;
    var cache = loadTkCache();
    if (cache[cKey] || TK_INFLIGHT[cKey] || TK_FAILED[cKey]) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    TK_INFLIGHT[cKey] = true;
    fetchOnlineTranslation(clean, srcLang, targetLang).then(function(res){
      delete TK_INFLIGHT[cKey];
      if (!res) { TK_FAILED[cKey] = true; return; }
      var cur = loadTkCache();
      cur[cKey] = res;
      saveTkCache(cur);
      if (typeof onUpdated === 'function') {
        clearTimeout(tkRerenderTimer);
        tkRerenderTimer = setTimeout(function(){ try { onUpdated(); } catch (e) {} }, 120);
      }
    });
  }
  function translateTickerField(rawStr, targetLang, isBadge, onUpdated){
    var clean = String(rawStr || '').trim();
    if (!clean) return '';
    var cKey = targetLang + '||' + (isBadge ? 'B' : 'T') + '||' + clean;
    var cache = loadTkCache();
    if (cache[cKey]) return cache[cKey];
    var off = offlineTranslateTkPart(clean, targetLang, isBadge);
    if (!off.exact && off.srcLang !== targetLang) {
      scheduleOnlineTkRefine(clean, off.srcLang, targetLang, isBadge, onUpdated);
    }
    return off.text;
  }
  function translateTickerEntries(entries, lang, onUpdated){
    var l = (lang === 'tr' || lang === 'en' || lang === 'de') ? lang : getLang();
    if (!Array.isArray(entries)) return [];
    return entries.map(function(e){
      if (!e) return e;
      var bOut = translateTickerField(e.badge || '', l, true, onUpdated);
      var tOut = translateTickerField(e.text || '', l, false, onUpdated);
      return { badge: bOut, color: e.color || 'red', text: tOut };
    });
  }
  function prepareTickerEntries(entries, onUpdated){
    if (!Array.isArray(entries)) return;
    var langs = ['de', 'tr', 'en'];
    entries.forEach(function(e){
      if (!e) return;
      langs.forEach(function(lg){
        translateTickerField(e.badge || '', lg, true, onUpdated);
        translateTickerField(e.text || '', lg, false, onUpdated);
      });
    });
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('online', function(){
      TK_FAILED = {};
      if (typeof window.__cgV190Ticker === 'function') {
        try { window.__cgV190Ticker(); } catch (e) {}
      }
    });
  }
  /* === V190_TICKER_AUTO_I18N_END === */
  window.CG_I18N_V190 = {
    DATA: DATA,
    getLang: getLang,
    ui: ui,
    unit: unit,
    tariff: tariff,
    svc: svc,
    priceRow: priceRow,
    carpetItem: carpetItem,
    baSet: baSet,
    review: review,
    waSvc: waSvc,
    extraLabel: extraLabel,
    brandingMap: brandingMap,
    localizeCalcExtras: localizeCalcExtras,
    applyStaticMap: applyStaticMap,
    applyNavTabs: applyNavTabs,
    syncAccordionLabels: syncAccordionLabels,
    syncServiceDom: syncServiceDom,
    normalizePriceRowStyles: normalizePriceRowStyles,
    translateTickerEntries: translateTickerEntries,
    prepareTickerEntries: prepareTickerEntries,
    reapplyDynamic: reapplyDynamic,
    applyAll: applyAll,
    switchSmooth: switchSmooth
  };
  window.cgI18nUI = ui;
  window.cgI18nUnit = unit;
  window.cgI18nTariff = tariff;
  window.cgI18nSvc = svc;
  window.cgI18nPriceRow = priceRow;
  window.cgI18nCarpetItem = carpetItem;
  window.cgI18nBa = baSet;
  window.cgI18nReview = review;
  window.cgI18nWaSvc = waSvc;
  window.cgI18nExtraLabel = extraLabel;
  window.cgI18nBrandingMap = brandingMap;

  /* Capture-Phase Switcher auf #cgLangMenu -> sofortige, sanfte, konfliktfreie Umschaltung! */
  document.addEventListener('click', function(ev){
    if (window.__cgV190BypassClick) return;
    var opt = ev.target && ev.target.closest ? ev.target.closest('#cgLangMenu .cg-lang-opt[data-lang]') : null;
    if (!opt) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();
    switchSmooth(opt.getAttribute('data-lang'));
  }, true);

  /* Einmalige saubere Erstsynchronisierung nach Boot */
  function bootSync(){
    var l = getLang();
    persistLang(l);
    applyAll(l, l === 'de');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(bootSync, 30); });
  } else {
    setTimeout(bootSync, 30);
  }
  window.addEventListener('load', function(){
    setTimeout(bootSync, 80);
    setTimeout(bootSync, 320);
  });
})();