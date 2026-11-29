<p align="center"><img src="icon.svg" width="120" alt="TalcoMusimix"></p>

# TalcoMusimix
Web/PWA : `index.html` (+ `sw.js`, `manifest.webmanifest`, icônes) · Serveur : `python3 server.py`
Bureau : `desktop/` (Electron) · Android : `android/` (Kotlin) · iOS : `ios/` (Swift) · Outil BPM : `bpm.c`
`langs/` : scanners du dossier music/ en 17 langages (Go, Rust, Java, C++, Swift, TS, Ruby, PHP, Lua, C#, Shell, Dart, Perl, Elixir, Julia, R, Groovy).

**Hors-ligne :** `sw.js` précache toute l'app à l'installation ; elle démarre depuis le cache, sans connexion ni latence. Les sons importés restent dans IndexedDB.
