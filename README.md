# 🏆 AUREO - Local Dashboard

Versione self-contained di Aureo con notifiche browser, pronta per girare su localhost.

## 🚀 Setup Veloce

### **Windows**
1. Doppio click su `start.bat`
2. Il browser si apre automaticamente a `http://localhost:8000`
3. Premi `Ctrl+C` nel terminal per fermare

### **macOS / Linux**
```bash
chmod +x start.sh
./start.sh
```
Poi apri il browser a `http://localhost:8000`

### **Alternativa: Riga di comando (tutti i sistemi)**
```bash
cd aureo-local
python -m http.server 8000
# oppure
python3 -m http.server 8000
```

Poi: `http://localhost:8000`

---

## 📱 Cosa c'è dentro

### Dashboard Principale
- **Progress ring**: % della giornata (aggiorna ogni 5 sec)
- **Stats**: Acqua, Caffè, Streak, Pomodori (clickabili)
- **Routine**: Task, Sleep, Palestra

### 🔔 Notifiche Browser
Tutti i tipi di notifiche disponibili:
- ⏰ Sveglia (ora personalizzata)
- ✅ Task reminder (09:00)
- ☕ Caffè limit (quando raggiungi il max)
- 🍅 Pomodoro (fine sessione)
- 📋 Check-in (lunedì 09:00)
- 🏆 Achievement (task completate)
- 😴 Sleep reminder (ora personalizzata)

Clicca il bottone 🔔 in alto a destra per abilitare/disabilitare i tipi di notifica.

### 🌙 Tema Scuro/Chiaro
Clicca la luna per togglare tra dark mode e light mode.

---

## 🎯 Funzionalità

### Click su Stats
- **Acqua**: +1 bicchiere
- **Caffè**: +1 tazza (max 3, poi ti avverte)
- **Pomodori**: +1 (con notifica di completion)
- **Streak**: Solo visivo

### Tempo Reale
- Ring progress si aggiorna automaticamente
- Percentuale della giornata in tempo reale
- Orario corrente

### Notifiche
- Attive 24/7
- Automatiche in base all'orario
- Avviso sonoro/banner del browser
- Auto-close dopo 5 secondi

---

## 🔧 Configurazione

### Orari Notifiche
All'interno del codice (index.html, riga ~800), puoi modificare:

```javascript
// Wake time
this.state.wakeAtLabel = '07:00';

// Sleep time  
this.state.sleepAtLabel = '22:30';

// Caffè limit
this.state.maxCoffee = 3;
```

### Notifiche Personalizzate
Nel pannello notifiche (🔔), abilita/disabilita singolarmente ogni tipo.

---

## ⚙️ Permessi Browser

Alla prima apertura, il browser chiederà il permesso per le notifiche.
- **Consenti**: Ricevi notifiche desktop
- **Blocca**: Notifiche solo in console (log)

Per ripristinare i permessi:
- **Chrome/Edge**: Settings > Privacy > Site Settings > Notifications
- **Firefox**: Preferences > Permissions > Notifications
- **Safari**: Non supporta ancora Web Notifications API

---

## 📂 Struttura File

```
aureo-local/
├── index.html          # App principale
├── support.js          # Sistema di rendering
├── start.py            # Script Python (Linux/macOS)
├── start.bat           # Script Batch (Windows)
├── start.sh            # Script Shell (Linux/macOS)
└── README.md           # Questo file
```

---

## 🐛 Troubleshooting

### "Python non trovato"
Scarica da https://www.python.org/downloads/ e installa.

### Notifiche non arrivano
1. Verifica di aver cliccato "Consenti" al prompt
2. Controlla le impostazioni notifiche del browser
3. Guarda la console (F12) per i log

### Pagina non carica
- Assicurati che `localhost:8000` sia raggiungibile
- Prova in una finestra privata/incognito
- Riavvia il server

### I dati scompaiono dopo refresh
È normale! I dati sono in memoria (non salvati). Se vuoi persistence, contatta lo sviluppatore.

---

## 🎨 Personalizzazione

### Colori Tema
Nel `<style>` di index.html, modifica le variabili CSS:

```css
--gold: #E3B34C;      /* Colore primario */
--bg: #000000;        /* Background scuro */
--card: #1C1C1E;      /* Card scuro */
```

### Font
Default: San Francisco / System UI (Apple-style). Modifica la font-family nel CSS.

---

## 📊 Data Persistence (Futuro)

Al momento i dati restano in memoria. Per salvarli su localStorage:

```javascript
// Nel setState:
localStorage.setItem('aureo_state', JSON.stringify(this.state));

// Al load:
this.state = JSON.parse(localStorage.getItem('aureo_state')) || this.state;
```

---

## 🛠️ Developer Notes

- **Engine**: Vanilla JS + Web Notifications API
- **Storage**: In-memory (no localStorage/IndexedDB)
- **Notifications**: 24/7 support
- **Browser Support**: Chrome 50+, Firefox 55+, Edge 17+

---

## 📝 Changelog

**v1.0** - Initial release
- Dashboard completo
- Notifiche browser
- Tema dark/light
- Stats interattive

---

## 👤 Author
Riccardo - CEO Aurum Agency

---

**Buon lavoro! 🚀**
