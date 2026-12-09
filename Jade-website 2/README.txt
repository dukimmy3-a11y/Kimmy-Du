JADE 玉 — HTML / CSS / JavaScript

Open this entire folder in VS Code. Open index.html in your browser.
All five HTML pages contain editable markup. Keep style.css, script.js and images/ beside them.

HTML: edit data-title, data-image, and the text inside each .art-description span. Replace the placeholder comment with your own text. Edit the introduction in index.html.
CSS: the first five lines set the original page colours and banner paths. All styling and scroll animation variables are in style.css.
JS: handles image loading, homepage slider, dialog and scroll-driven motion. No libraries needed.

Banner files are temporary low-resolution crops; replace them with original high-resolution images. Artwork and carousel JPGs are not supplied: add your own with the names indicated in HTML, or change data-image.

SETTING UP A DATABASE WITH SUPABASE 用 Supabase 建立数据库
1. Sign in at supabase.com → New project (any name, e.g. "jade"; pick a region near you, e.g. Frankfurt). 登录 supabase.com，新建项目。
2. Left menu → SQL Editor → New query. Paste all of supabase-setup.sql → Run. 打开 SQL Editor，粘贴 supabase-setup.sql 全部内容并运行。
   This creates the table "artworks" and adds 58 works: 12 each for Ritual, Wish, Royalty and Amulet, plus the 10 Jade Today works. 会建立 artworks 表并加入 58 件作品。
3. Table Editor → artworks: here you can edit, add or delete works. 在 Table Editor 里可以直接编辑、增加、删除作品。
   category must be one of: today, slider, ritual, wish, royalty, amulet. (Gallery pages read ritual / wish / royalty / amulet from the database; the two homepage sliders are written in index.html.) sort_order sets the order on the page.
4. Project Settings → API (or the "Connect" button): copy the Project URL and the anon / publishable key
   into supabase-config.js. 把 Project URL 和 anon key 填进 supabase-config.js。Never use the service_role key.
5. Reload the page. Works now come from Supabase; if the database cannot be reached, the works written in the HTML are shown instead.
   刷新网页，作品就从数据库读取；连不上时会显示 HTML 里原有的作品。

LANGUAGE 中英切换
- The EN / 中 switch is at the top left of every page. The choice is remembered in the browser. index.html?lang=zh opens the Chinese version directly.
- Each work has two hidden texts: .art-description (English) and .art-description-zh (中文), plus data-title-en / data-title-zh.
- Other Chinese labels sit in data-zh="..." (text) or data-zh-html="..." (with markup) on the element itself.
- In Supabase, the Chinese columns are title_zh, period_zh, material_zh, description_zh, collection_zh.

HOMEPAGE 首页
- The first slider shows five works from the galleries; it only slides, it does not open details.
- Jade Today is the second slider (10 works, opens details).
- The poem at the bottom is picked at random from 12 classical lines each time the page opens. Edit the list JADE_POEMS in script.js.

BANNER PAINTINGS 横幅画作 (high resolution, public domain / CC0, loaded from Wikimedia Commons;
the small files in images/ are only a fallback when offline)
- Ritual 礼器: Avalokitesvara (Guanyin), Ming dynasty — Cleveland Museum of Art 1992.119
- Wish 期许: Liu Jie 刘节, Leaping Carp 鲤鱼图, Ming dynasty — Cleveland Museum of Art 1977.55
- Royalty 权贵: Portrait of the Yongzheng Emperor in Court Robes 雍正朝服像轴 — Palace Museum, Beijing
- Amulet 护身: Dragon Amid Clouds and Waves 雲龍圖, Ming dynasty — The Metropolitan Museum of Art 2007.438
To use your own picture: change --hero-image (and --hero-position for the crop) at the top of style.css.
