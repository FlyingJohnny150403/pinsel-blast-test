var e=`<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#cee1e6">
<!-- Vom Home-Bildschirm gestartet: Vollbild ohne Browserleiste -->
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Brushline">
<!-- App-Icon (gezeichnet in src/dev/icons.ts) -->
<link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png">
<link rel="apple-touch-icon" sizes="180x180" href="/icon-180.png">
<link rel="manifest" href="/manifest.webmanifest">
<title></title>
<!-- Bilder des Startbilds sofort holen, nicht erst wenn das Programm laeuft -->
<link rel="preload" as="image" href="/src/ui/book/skizze.webp">
<link rel="preload" as="image" href="/src/ui/book/bergsee.webp">
<link rel="stylesheet" href="/src/ui/styles.css">
<link rel="stylesheet" href="/src/ui/journal.css">
</head>
<body>
<main>
  <section id="cover">
    <h1><canvas id="wordmark" role="img" width="1200" height="770"></canvas></h1>
    <div class="cover-actions">
      <button id="begin"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4Q5 1 8 3L21 11Q23 12 20 14L8 21Q5 23 5 19Z"/></svg><span></span></button>
      <div class="cover-links">
        <button id="openBook"><svg viewBox="0 0 26 24" aria-hidden="true"><path d="M2 4Q7 2 13 6Q19 2 24 4V20Q18 18 13 22Q7 18 2 20ZM13 6V22"/></svg><span></span></button>
        <button class="shop"></button>
      </div>
    </div>
    <button id="gear" class="ghost"></button>
  </section>
  <section id="map" hidden>
    <div class="maphead">
      <button id="home"></button><button class="shop" id="bookShop"></button>
    </div>
    <h2 id="mapTitle"></h2>
    <p class="sub" id="mapSub"></p>
    <div id="levels" class="levels"></div>
    <div id="foot"><nav id="pages">
      <button id="prev">‹</button><span id="page" aria-live="polite"></span><button id="next">›</button>
    </nav><button id="go" class="cta"></button><button id="endless" hidden></button></div>
  </section>

  <section id="game" hidden>
    <img id="easel" class="easel" alt="">
    <img id="clamp" class="easel" alt="">
    <div class="topbar">
      <img id="topSkin" class="skin" alt="">
      <button id="back" class="back"></button>
      <h2 id="lvTitle" class="sr"></h2>
      <button class="gpl" id="goalBox"><span class="gfill" id="goalFill"></span><span id="goalIcon"></span><em id="goalVal"></em></button>
      <div class="moves" id="movesBox"><em id="moves"></em><small id="movesLbl"></small></div>
      <div id="dabMeter" aria-hidden="true"></div>
      <div class="pts"><em id="score"></em><small id="scoreLbl"></small></div>
    </div>
    <div class="wrap" id="wrap">
      <div id="stack" aria-hidden="true"><i></i><i></i></div>
      <canvas id="board" aria-label="8x8"></canvas>
      <div id="fx" class="fx"></div>
      <div id="follow" class="follow" hidden><span class="pigment"></span><b></b></div>
      <div id="hint" class="hint" hidden></div>
    </div>
    <div id="plate" class="plate" aria-hidden="true"></div>
      <div id="status" class="status" aria-live="polite"></div>
    <div class="palette" id="palette">
      <img id="palSkin" class="skin" alt="">
      <div id="tray" class="tray"></div>
      <div id="toolPal" class="toolpal" role="group" hidden></div>
      <div class="aids" id="aids">
        <img class="cupb" alt=""><img class="cupf" alt=""><i class="tab" aria-hidden="true"></i>
        <button id="aidCup" class="cup" aria-expanded="false"></button>
        <button id="aidSponge" class="aid"></button>
        <button id="aidPeel" class="aid"></button>
        <button id="aidSpray" class="aid"></button>
      </div>
    </div>
  </section>
</main>
<div id="modal" class="modal" hidden><div class="card" id="card"></div></div>
<script type="module" src="/src/app/main.ts"><\/script>
</body>
</html>
`;export{e as default};