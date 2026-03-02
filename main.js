import { SCENES, MEDAL_THRESHOLDS } from './data/errors.js';

class HygieneGameV3 {
    constructor() {
        this.state = {
            teamName: '',
            currentScene: 'counter',
            selections: { counter: new Set(), room: new Set() },
            visitedObjects: new Set(), // Track which objects have been clicked
            history: {},
            isFinished: false
        };

        this.nodes = {
            canvas: document.getElementById('scene-canvas'),
            image: document.getElementById('scene-image'),
            hotspots: document.getElementById('hotspot-container'),
            checklist: document.getElementById('checklist-container'),
            markCounter: document.getElementById('mark-counter'),
            teamDisplay: document.getElementById('team-display'),
            startOverlay: document.getElementById('start-overlay'),
            modalContainer: document.getElementById('modal-container'),
            modalBody: document.getElementById('modal-body'),
            evalContainer: document.getElementById('evaluation-container'),
            evalTable: document.querySelector('#eval-table tbody'),
            zoomOverlay: document.getElementById('zoom-overlay'),
            zoomImage: document.getElementById('zoom-image'),
            zoomHotspots: document.getElementById('zoom-hotspot-container'),
            nextRoomBtn: null // Will be created dynamically
        };

        this.init();
    }

    init() {
        // --- Title Screen Logic ---
        const titleOverlay = document.getElementById('title-screen-overlay');
        const startOverlay = document.getElementById('start-overlay');
        const arrowHotspot = document.getElementById('start-arrow-hotspot');
        const impressumOverlay = document.getElementById('impressum-overlay');
        const closeImpressumBtn = document.getElementById('close-impressum');

        // Navigation Flow: Title Screen -> (Click Arrow) -> Impressum -> (Close Impressum) -> Team Name Entry

        if (arrowHotspot) {
            arrowHotspot.addEventListener('click', () => {
                titleOverlay.classList.remove('active');
                impressumOverlay.classList.add('active'); // Show Impressum immediately
            });
        }

        if (closeImpressumBtn) {
            closeImpressumBtn.addEventListener('click', () => {
                impressumOverlay.classList.remove('active');
                startOverlay.classList.add('active'); // Show Team Name entry after reading impressum
            });
        }

        // --- Team Name Entry (Restored) ---
        const startGameBtn = document.getElementById('start-game');
        if (startGameBtn) {
            startGameBtn.addEventListener('click', () => {
                const name = document.getElementById('team-name-input').value.trim();
                if (!name) return alert('Bitte Team-Namen eingeben!');
                this.state.teamName = name;
                this.nodes.teamDisplay.textContent = `Team: ${name}`;
                startOverlay.classList.remove('active');
                this.loadScene('counter');
            });
        }


        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const sceneId = e.target.dataset.scene;
                this.loadScene(sceneId);
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
            });
        });

        document.getElementById('finish-scene').addEventListener('click', () => {
            console.log('Finish button clicked!');
            console.log('Current scene:', this.state.currentScene);
            console.log('Selections:', this.state.selections);
            this.showEvaluation();
        });

        // Add dynamic "Next Room" button
        const nextBtn = document.createElement('button');
        nextBtn.id = 'next-room-btn';
        nextBtn.className = 'finish-btn hidden-btn';
        nextBtn.innerHTML = `
            <span class="btn-main">ZUM NÄCHSTEN RAUM</span>
            <span class="btn-sub">Vorbereitung abgeschlossen</span>
        `;
        document.querySelector('.sidebar-footer').appendChild(nextBtn);
        this.nodes.nextRoomBtn = nextBtn;

        nextBtn.addEventListener('click', () => {
            this.loadScene('room');
        });

        document.getElementById('close-zoom').addEventListener('click', () => {
            this.nodes.zoomOverlay.classList.remove('active');
        });

        document.getElementById('repeat-scene').addEventListener('click', () => {
            this.nodes.evalContainer.classList.remove('active');
        });

        document.getElementById('next-scene').addEventListener('click', () => {
            this.nodes.evalContainer.classList.remove('active');
            if (this.state.currentScene === 'counter') {
                this.loadScene('room');
                const roomBtn = document.querySelector('[data-scene="room"]');
                if (roomBtn) {
                    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                    roomBtn.classList.add('active');
                }
            } else {
                this.showFinalSummary();
            }
        });
    }

    loadScene(sceneId) {
        this.state.currentScene = sceneId;
        const scene = SCENES[sceneId];
        if (!scene) return;

        // Update UI Visuals
        this.nodes.image.style.display = 'block';
        this.nodes.canvas.className = `scene-${sceneId}`;
        this.nodes.canvas.setAttribute('data-placeholder', `Szene: ${scene.name}`);

        // Handle Button Visibility
        const finishBtn = document.getElementById('finish-scene');
        if (sceneId === 'counter') {
            finishBtn.classList.add('hidden-btn');
            this.nodes.nextRoomBtn.classList.remove('hidden-btn');
        } else {
            finishBtn.classList.remove('hidden-btn');
            this.nodes.nextRoomBtn.classList.add('hidden-btn');
        }

        // Handle Header Navigation (Sequential Lock)
        document.querySelectorAll('.nav-btn').forEach(btn => {
            const isRoom = btn.dataset.scene === 'room';
            btn.classList.remove('active');
            if (btn.dataset.scene === sceneId) btn.classList.add('active');

            // Lock room 2 until we are actually there
            if (isRoom && this.state.currentScene === 'counter') {
                btn.style.opacity = '0.5';
                btn.style.pointerEvents = 'none';
            } else {
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
            }
        });

        this.nodes.image.src = scene.image;
        this.renderHotspots(scene.objects, this.nodes.hotspots);
        this.renderChecklist(scene.objects);
    }

    renderHotspots(objects, container) {
        container.innerHTML = '';
        objects.forEach(obj => {
            const hotspot = document.createElement('div');
            const isVisited = this.state.visitedObjects.has(obj.id);
            hotspot.className = `hotspot ${obj.type === 'zoom' ? 'zoom-indicator pulsing' : ''} ${isVisited ? 'visited' : 'unvisited'}`;
            hotspot.style.left = `${obj.x}%`;
            hotspot.style.top = `${obj.y}%`;
            hotspot.style.width = `${obj.w}%`;
            hotspot.style.height = `${obj.h}%`;
            hotspot.addEventListener('click', () => this.handleObjectClick(obj));
            container.appendChild(hotspot);
        });
    }

    renderChecklist(objects) {
        this.nodes.checklist.innerHTML = '';
        const selections = this.state.selections[this.state.currentScene] || new Set();

        objects.forEach(obj => {
            if (obj.hidden) return;
            const item = document.createElement('div');
            item.className = 'checklist-item';
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = selections.has(obj.id);
            checkbox.id = `check-${obj.id}`;

            checkbox.addEventListener('change', (e) => {
                if (e.target.checked) selections.add(obj.id);
                else selections.delete(obj.id);
                this.updateCounters();
            });

            item.appendChild(checkbox);
            item.appendChild(document.createTextNode(obj.name));
            item.onclick = (e) => { if (e.target !== checkbox) checkbox.click(); };
            this.nodes.checklist.appendChild(item);
        });
        this.updateCounters();
    }

    handleObjectClick(obj) {
        // Mark as visited
        this.state.visitedObjects.add(obj.id);

        if (obj.type === 'zoom') {
            this.openZoom(obj.target);
            return;
        }
        this.showModal(obj);

        // Re-render hotspots to update visual state
        const scene = SCENES[this.state.currentScene];
        this.renderHotspots(scene.objects, this.nodes.hotspots);
    }

    openZoom(zoomId) {
        const scene = SCENES[zoomId];
        if (!scene) return;
        this.nodes.zoomImage.src = scene.image;
        this.nodes.zoomOverlay.classList.add('active');
        this.renderHotspots(scene.objects, this.nodes.zoomHotspots);
    }

    showModal(obj) {
        const selections = this.state.selections[this.state.currentScene] || this.state.selections.room;
        this.nodes.modalBody.innerHTML = `
      <h2>${obj.name}</h2>
      <div class="badge">Analysebeobachtung</div>
      <div class="description-box">
        ${obj.info || 'Keine weiteren Informationen verfügbar.'}
      </div>
      <div class="info-btns">
        <button class="primary-btn" id="mark-error-btn">
          ${selections.has(obj.id) ? 'Markierung entfernen' : 'Als Fehler markieren'}
        </button>
        <button class="secondary-btn" id="close-modal-btn">Schließen</button>
      </div>
    `;

        document.getElementById('close-modal-btn').onclick = () => {
            this.nodes.modalContainer.classList.remove('active');
        };

        document.getElementById('mark-error-btn').onclick = () => {
            if (selections.has(obj.id)) {
                selections.delete(obj.id);
                const cb = document.getElementById(`check-${obj.id}`);
                if (cb) cb.checked = false;
            } else {
                selections.add(obj.id);
                const cb = document.getElementById(`check-${obj.id}`);
                if (cb) cb.checked = true;
            }
            this.nodes.modalContainer.classList.remove('active');
            this.updateCounters();

            // Re-render hotspots to update visual state
            if (this.nodes.zoomOverlay.classList.contains('active')) {
                const zoomScene = SCENES.zvk_zoom;
                this.renderHotspots(zoomScene.objects, this.nodes.zoomHotspots);
            }
        };
        this.nodes.modalContainer.classList.add('active');
    }

    updateCounters() {
        const selections = this.state.selections[this.state.currentScene] || new Set();
        this.nodes.markCounter.textContent = `Markiert: ${selections.size}`;
    }

    calculatePoints(sceneId) {
        const scene = SCENES[sceneId];
        const selections = this.state.selections[sceneId];
        let points = 0;

        let allObjects = [...scene.objects];
        if (sceneId === 'room') allObjects = [...allObjects, ...SCENES.zvk_zoom.objects];

        allObjects.forEach(obj => {
            if (obj.type === 'zoom') return;
            const isSelected = selections.has(obj.id);
            if (obj.type === 'error') {
                if (isSelected) points += obj.points;
            } else {
                if (!isSelected) points += obj.points;
                else points -= 1.0;
            }
        });

        return Math.max(0, points);
    }

    getMedal(points, max) {
        // MEDAL_THRESHOLDS use absolute points (45, 35, 25, 0 out of 50 total)
        // For individual scenes, we need to scale the points to the 50-point scale
        // Counter max = 20, Room max = 30, Total = 50
        // So we compare the raw points directly against the thresholds
        // But since thresholds are for total game (50pts), we need to scale for individual scenes
        const scaledPoints = (points / max) * 50; // Scale to 50-point total

        if (scaledPoints >= 45) return MEDAL_THRESHOLDS[0]; // Gold: 90%+
        if (scaledPoints >= 35) return MEDAL_THRESHOLDS[1]; // Silver: 70%+
        if (scaledPoints >= 25) return MEDAL_THRESHOLDS[2]; // Bronze: 50%+
        return MEDAL_THRESHOLDS[3]; // Participation
    }

    showEvaluation() {
        const scene = SCENES[this.state.currentScene];
        const points = this.calculatePoints(this.state.currentScene);
        const medal = this.getMedal(points, scene.maxPoints);

        this.state.history[this.state.currentScene] = points;

        this.nodes.evalContainer.innerHTML = `
      <div class="evaluation-content">
        <header class="eval-header">
            <h2 id="eval-title">AUSWERTUNG - ${scene.name.toUpperCase()}</h2>
            <div id="eval-team">Team: ${this.state.teamName}</div>
        </header>
        <div class="eval-body">
            <div class="medal-card" style="border-color: ${medal.color}">
                <div class="medal-icon">${medal.icon}</div>
                <h3>${medal.name}</h3>
                <p>${medal.title}</p>
                <div class="stars">${'⭐'.repeat(medal.stars)}${'☆'.repeat(5 - medal.stars)}</div>
            </div>
            <table id="eval-table">
                <thead>
                    <tr>
                        <th>Objekt</th>
                        <th>Status</th>
                        <th>Info</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
        <footer class="eval-footer">
            <div id="eval-score">Punkte: ${points.toFixed(1)} / ${scene.maxPoints}</div>
            <div class="eval-btns">
                <button id="repeat-scene" class="secondary-btn">🔄 Wiederholen</button>
                <button id="next-scene" class="primary-btn">▶️ Weiter</button>
            </div>
        </footer>
      </div>
    `;

        const tbody = this.nodes.evalContainer.querySelector('tbody');
        let allObjects = [...scene.objects];
        if (this.state.currentScene === 'room') allObjects = [...allObjects, ...SCENES.zvk_zoom.objects];

        allObjects.forEach(obj => {
            if (obj.type === 'zoom') return;
            const isSelected = this.state.selections[this.state.currentScene].has(obj.id);
            const isError = obj.type === 'error';

            let statusClass = 'eval-status-neutral', statusText = 'Korrekt', rowClass = '', pts = 0;
            if (isSelected && isError) { statusClass = 'eval-status-passed'; statusText = '✅ Gefunden'; rowClass = 'eval-row-passed'; pts = obj.points || 0; }
            else if (!isSelected && isError) { statusClass = 'eval-status-failed'; statusText = '❌ Übersehen'; rowClass = 'eval-row-failed'; pts = 0; }
            else if (isSelected && !isError) { statusClass = 'eval-status-missed'; statusText = '⚠️ Falsch-Positiv'; rowClass = 'eval-row-missed'; pts = -1.0; }
            else { statusClass = 'eval-status-passed'; statusText = '✅ Korrekt ignoriert'; rowClass = 'eval-row-ignored'; pts = obj.points || 0; }

            const row = document.createElement('tr');
            row.className = rowClass;
            row.innerHTML = `
        <td><strong>${obj.name}</strong></td>
        <td><span class="${statusClass}">${statusText}</span> (${pts > 0 ? '+' : ''}${pts.toFixed(1)} Pkt)</td>
        <td><div class="eval-explanation">${isError ? obj.explanation : 'Kein Fehler.'}</div></td>
      `;
            tbody.appendChild(row);
        });

        document.getElementById('repeat-scene').onclick = () => this.nodes.evalContainer.classList.remove('active');
        document.getElementById('next-scene').onclick = () => {
            this.nodes.evalContainer.classList.remove('active');
            if (this.state.currentScene === 'counter') {
                this.loadScene('room');
                const roomBtn = document.querySelector('[data-scene="room"]');
                if (roomBtn) {
                    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                    roomBtn.classList.add('active');
                }
            } else {
                this.showFinalSummary();
            }
        };

        this.nodes.evalContainer.classList.add('active');
    }

    showFinalSummary() {
        // Calculate points dynamically to ensure skipped scenes are counted
        const counterPoints = this.calculatePoints('counter');
        const roomPoints = this.calculatePoints('room');
        const totalPoints = counterPoints + roomPoints;

        // Update history
        this.state.history.counter = counterPoints;
        this.state.history.room = roomPoints;

        // Total Max Points (20 + 21 = 41)
        const maxPointsTotal = 41;

        const medal = MEDAL_THRESHOLDS.find(m => totalPoints >= m.p) || MEDAL_THRESHOLDS[3];

        this.nodes.evalContainer.innerHTML = `
      <div class="evaluation-content final-summary">
        <header class="eval-header">
            <h2>🏆 GESAMT-AUSWERTUNG</h2>
            <div>Team: ${this.state.teamName}</div>
        </header>
        <div class="eval-body">
            <div class="medal-large" style="background: ${medal.color}22">
                <div class="medal-icon-large">${medal.icon}</div>
                <h1>${medal.name}</h1>
                <h2>${medal.title}</h2>
                <div class="stars-large">${'⭐'.repeat(medal.stars)}${'☆'.repeat(5 - medal.stars)}</div>
                <div class="total-score-box">
                    <span>GESAMTPUNKTZAHL:</span>
                    <strong>${totalPoints.toFixed(1)} von ${maxPointsTotal}</strong>
                    <small>(${((totalPoints / maxPointsTotal) * 100).toFixed(0)}%)</small>
                </div>
            </div>

            <div class="summary-grid">
                <div class="summary-room">
                    <h3>🧪 RAUM 1: THEKE</h3>
                    <p>${counterPoints.toFixed(1)} / 20 Pkt</p>
                </div>
                <div class="summary-room">
                    <h3>🛏️ RAUM 2: ZIMMER</h3>
                    <p>${roomPoints.toFixed(1)} / 21 Pkt</p>
                </div>
            </div>
            
            <div class="motivation-box">
                <p>${this.getMotivationText(medal)}</p>
            </div>
        </div>
        <footer class="eval-footer">
            <button onclick="location.reload()" class="secondary-btn">🔄 Neustarten</button>
            <button onclick="window.print()" class="primary-btn">📜 Zertifikat Drucken</button>
        </footer>
      </div>
    `;
        this.nodes.evalContainer.classList.add('active');
    }

    getMotivationText(medal) {
        if (medal.stars === 5) return "HERAUSRAGEND! Ihr seid absolute Hygiene-Experten! Eure Aufmerksamkeit für Details ist beeindruckend.";
        if (medal.stars === 4) return "SEHR GUT! Starke Leistung! Ihr zeigt ein solides Verständnis der Standards.";
        if (medal.stars === 3) return "GUT GEMACHT! Ihr habt ein grundlegendes Verständnis gezeigt. Nutzt die Auswertung zum Nachlernen.";
        return "DANKE FÜR EURE TEILNAHME! Hygiene ist komplex – nutzt dieses Lab zum risikofreien Üben.";
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new HygieneGameV3();
});
