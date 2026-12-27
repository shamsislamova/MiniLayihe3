# Mini Layihə 3 – Christ

**Şəms İslamova**

### GitHub
https://github.com/shamsislamova/MiniLayihe3

### Live Demo
https://minilayihe3.vercel.app/
# Christ – Yeni il hədiyyələri mağazası

## İşə salmaq

ZIP-i yeni qovluğa çıxarın. VS Code-da File → Open Folder ilə birbaşa index.html olan qovluğu açın. index.html üzərində sağ düymə ilə Open with Live Server seçin. Bütün səhifələri eyni ünvan və portda sınaqdan keçirin. file:// ilə açanda brauzer hər HTML üçün ayrıca yaddaş yarada bilər. npm və build tələb olunmur.

## Quruluş

| Fayl | Məqsəd |
| --- | --- |
| index.html, js/home.js | Ana səhifə, iki banner, rəylər və bloq |
| shop.html, js/shop.js | Altı məhsul və seçimə görə düzülüş |
| product-details.html, js/product-details.js | URL-dəki id ilə məhsul seçimi, qalereya, say və məlumat bölmələri |
| contact.html, js/contact.js | Əlaqə məlumatları və forma yoxlaması |
| cart.html, js/cart.js | Səbət, ümumi say və qiymət |
| wishlist.html, js/wishlist.js | Sevimlilər, ürəyin vəziyyəti və səbətə əlavə |
| js/main.js | Ortaq məhsul adları, menyu, axtarış qutusunun görünməsi və bildirişlər |
| css/style.css, css/responsive.css, css/fonts.css | Əsas üslub, mobil qaydalar, yerli şriftlər |

## ID və class seçimləri

Bir səhifədə yalnız bir dəfə olan elementləri id ilə seçirik. Məsələn, header, main, footer, navigation, count və large. Product-1 kimi nömrələnən kartların da ayrıca id-si var. JS-də get funksiyası document.getElementById çağırır.

| Class | Niyə təkrar istifadə olunur |
| --- | --- |
| wrap, grid | Bölmələrdə ortaq eni və sütun düzülüşünü saxlayır |
| button, panel, drop | Düymələrə, açılan pəncərələrə və alt menyulara eyni görünüş verir |
| product, new, heart, caption | Altı kartın, yeni nişanlarının, ürəklərin və qiymət hissəsinin üslubunu paylaşır |
| title, line | Bölmə başlıqlarını və səbət, sevimlilər siyahısının sətirlərini eyni qaydada göstərir |
| open, closed | classList ilə menyunun açıq və bağlı vəziyyətini idarə edir |

data-add və data-like məhsulun nömrəsini saxlayır. Klik hadisəsi document səviyyəsində tutulur. closest ilə basılan ikonun aid olduğu düymə tapılır. Bu üsul dinamik siyahılarda da işləyir.

## Yoxlama

1. Home səhifəsində ikinci nöqtəyə basın. Banner dəyişir. Learn More düyməsi Shop açır.
2. Səbət boş olduqda eyni məhsula iki dəfə Add to cart basın. Say 2, cəm $76 olmalıdır. Səbətdə silmə düyməsi yoxdur.
3. Ürəyə basın, Wishlist açın, səhifəni yeniləyin. Məhsul qalmalıdır. Sevimlilərdən çıxarmaq səbəti dəyişmir.
4. Product Details səhifəsində yan şəkilləri seçin. Birinci şam üçün dörd ayrıca şəkil, digər məhsullarda ümumi görünüş və üç böyüdülmüş hissə var. Say seçimi səbətə əlavə ediləcək miqdardır. Rəng yalnız vizual seçimdir.
5. Axtarış ikonu sahəni açır. Enter nəticə yaratmır. Mobil menyunu, məlumat bölmələrini və forma yoxlamasını sınayın.

localStorage yalnız mətn saxladığı üçün christCart və christFavorites massivləri JSON.stringify ilə yazılır, JSON.parse ilə oxunur. Məhsul nömrələri 1-dən, massiv indeksləri 0-dan başlayır.

## Sərhədlər və mənbə

Bu statik frontend-də server, real hesab, ödəniş, sifariş, məktub və abunə göndərilməsi yoxdur. My Account qonaq keçidlərini, About və Blog ana səhifənin bölmələrini açır. Kataloq nömrələri altı məhsulun sırasını dəyişir. Xəritə və xarici keçidlər internet tələb edir.

Dizayn və şəkillərin mənbəyi [HasTech Christ](https://htmldemo.net/christ/christ/index.html). HTML, CSS və JavaScript bu layihə üçün hazırlanıb. Lora və Font Awesome şriftləri lokaldır. Bootstrap və jQuery işlədilmir. Şəkilləri ictimai yayımlayarkən mənbənin istifadə şərtlərini nəzərə alın.

## Git və yerləşdirmə

Bu nüsxənin yerli Git tarixçəsi Codex tərəfindən yaradılıb. Mövcud repozitoriyanın .git qovluğunu əvəz etməyin. git log --oneline ilə tarixçəni, git remote -v ilə ünvanları yoxlayın. Bu nüsxəyə uzaq ünvan qoşulmayıb. GitHub-a göndərmə və Netlify və ya Vercel üzərində yayım ayrıca mərhələdir. Statik saytın kök qovluğu index.html olan qovluqdur. Build əmri boş qalır.
