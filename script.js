/**
 * StickyCraft Studio 3.0 - Motion Design, Micro-Interactions & Confetti Engine
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. Celebratory Confetti & Particle Burst Engine
     ========================================================================== */
  class ConfettiBurst {
    static pop(x, y) {
      const colors = ['#22c55e', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6'];
      const count = 18;

      for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'confetti-particle';
        const color = colors[i % colors.length];
        
        const size = Math.random() * 6 + 4;
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 45 + 15;
        const destX = Math.cos(angle) * dist;
        const destY = Math.sin(angle) * dist;

        Object.assign(particle.style, {
          position: 'fixed',
          left: `${x}px`,
          top: `${y}px`,
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: color,
          borderRadius: Math.random() > 0.5 ? '50%' : '2px',
          zIndex: '99999',
          pointerEvents: 'none',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease-out'
        });

        document.body.appendChild(particle);

        requestAnimationFrame(() => {
          particle.style.transform = `translate(${destX}px, ${destY}px) scale(0)`;
          particle.style.opacity = '0';
        });

        setTimeout(() => particle.remove(), 420);
      }
    }
  }

  /* ==========================================================================
     2. Ambient Canvas Particle & Mesh Background Engine
     ========================================================================== */
  class AmbientBackground {
    constructor(canvasEl) {
      this.canvas = canvasEl;
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.particles = [];
      this.style = 'orbs';
      this.animId = null;

      this.resize();
      this.initParticles();
      this.start();

      window.addEventListener('resize', () => this.resize());
    }

    resize() {
      if (!this.canvas) return;
      this.width = this.canvas.width = window.innerWidth;
      this.height = this.canvas.height = window.innerHeight;
    }

    initParticles() {
      this.particles = [];
      const count = 24;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          radius: Math.random() * 80 + 40,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          color: ['rgba(79, 70, 229, 0.12)', 'rgba(250, 204, 21, 0.12)', 'rgba(244, 63, 94, 0.10)', 'rgba(56, 189, 248, 0.12)'][i % 4]
        });
      }
    }

    setStyle(style) {
      this.style = style;
      if (style === 'clean' && this.ctx) {
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    }

    start() {
      const render = () => {
        if (this.style !== 'clean' && this.ctx) {
          this.ctx.clearRect(0, 0, this.width, this.height);

          this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < -100) p.x = this.width + 100;
            if (p.x > this.width + 100) p.x = -100;
            if (p.y < -100) p.y = this.height + 100;
            if (p.y > this.height + 100) p.y = -100;

            this.ctx.beginPath();
            const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            grad.addColorStop(0, p.color);
            grad.addColorStop(1, 'transparent');
            this.ctx.fillStyle = grad;
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fill();
          });
        }
        this.animId = requestAnimationFrame(render);
      };
      render();
    }
  }

  /* ==========================================================================
     3. Web Audio Synthesizer Engine
     ========================================================================== */
  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.isMuted = false;
    }

    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    }

    toggleMute(muted) {
      this.isMuted = muted;
    }

    playPeelSound() {
      if (this.isMuted) return;
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(580, this.ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.12);
    }

    playPinSound() {
      if (this.isMuted) return;
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    }

    playTrashSound() {
      if (this.isMuted) return;
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(300, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(60, this.ctx.currentTime + 0.18);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.18);
    }

    playClickSound() {
      if (this.isMuted) return;
      this.init();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.03);
    }

    playCelebrateSound() {
      if (this.isMuted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.05);

        gain.gain.setValueAtTime(0.1, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.12);
      });
    }
  }

  /* ==========================================================================
     4. Storage & Persistence Engine
     ========================================================================== */
  const STORAGE_KEY = 'stickycraft_app_data_v2';

  class StorageEngine {
    static getDefaultData() {
      return {
        boards: [
          { id: 'board_main', name: 'Main Workspace' },
          { id: 'board_personal', name: 'Personal Ideas' }
        ],
        activeBoardId: 'board_main',
        notes: [
          {
            id: 'note_demo_1',
            boardId: 'board_main',
            type: 'text',
            title: 'Welcome to StickyCraft 3.0! ✨',
            content: 'Hover notes for smooth 3D cursor tilt physics!\n\n• Drag anywhere on freeform canvas\n• Double click text to edit\n• Pan with Space + Drag\n\n#welcome #stickycraft #3D',
            checklist: [],
            sketchData: null,
            color: 'yellow',
            font: 'handwriting',
            x: 120,
            y: 90,
            width: 280,
            height: 280,
            rotation: -2,
            pinned: true,
            locked: false,
            tags: ['welcome', 'stickycraft', '3D'],
            zIndex: 10,
            createdAt: Date.now(),
            updatedAt: Date.now()
          },
          {
            id: 'note_demo_2',
            boardId: 'board_main',
            type: 'checklist',
            title: 'Daily Action Items 📋',
            content: '',
            checklist: [
              { id: 'c1', text: 'Review project timeline', done: true },
              { id: 'c2', text: 'Design custom note themes', done: true },
              { id: 'c3', text: 'Test 3D tilt physics smoothness', done: false },
              { id: 'c4', text: 'Ship portfolio-ready demo', done: false }
            ],
            sketchData: null,
            color: 'mint',
            font: 'sans',
            x: 440,
            y: 110,
            width: 290,
            height: 300,
            rotation: 1.5,
            pinned: false,
            locked: false,
            tags: ['tasks'],
            zIndex: 11,
            createdAt: Date.now(),
            updatedAt: Date.now()
          },
          {
            id: 'note_demo_3',
            boardId: 'board_main',
            type: 'sketch',
            title: 'Architecture Diagram 🎨',
            content: '',
            checklist: [],
            sketchData: null,
            color: 'cyan',
            font: 'sans',
            x: 770,
            y: 130,
            width: 290,
            height: 290,
            rotation: -1,
            pinned: false,
            locked: false,
            tags: ['design'],
            zIndex: 12,
            createdAt: Date.now(),
            updatedAt: Date.now()
          }
        ],
        trash: [],
        settings: {
          theme: 'light',
          sound: true,
          snapGrid: false,
          viewMode: 'board',
          bgStyle: 'orbs',
          defaultColor: 'yellow',
          defaultFont: 'handwriting'
        }
      };
    }

    static load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return this.getDefaultData();
        const parsed = JSON.parse(raw);
        return Object.assign(this.getDefaultData(), parsed);
      } catch (err) {
        console.error('Failed to load local storage:', err);
        return this.getDefaultData();
      }
    }

    static save(data) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (err) {
        console.error('Failed to save to local storage:', err);
      }
    }
  }

  /* ==========================================================================
     5. Freeform Canvas Viewport (Pan & Zoom Matrix)
     ========================================================================== */
  class CanvasViewport {
    constructor(containerEl, worldEl, onChangeCallback) {
      this.container = containerEl;
      this.world = worldEl;
      this.onChange = onChangeCallback;

      this.panX = 0;
      this.panY = 0;
      this.zoom = 1;
      this.minZoom = 0.3;
      this.maxZoom = 2.5;

      this.isPanning = false;
      this.startX = 0;
      this.startY = 0;
      this.isSpacePressed = false;

      this.initEvents();
    }

    initEvents() {
      this.container.addEventListener('wheel', (e) => {
        if (e.target.closest('.sticky-note') && !e.ctrlKey && !e.metaKey && !this.isSpacePressed) {
          return;
        }
        e.preventDefault();

        const rect = this.container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
        const newZoom = Math.min(Math.max(this.zoom * zoomFactor, this.minZoom), this.maxZoom);

        this.panX = mouseX - (mouseX - this.panX) * (newZoom / this.zoom);
        this.panY = mouseY - (mouseY - this.panY) * (newZoom / this.zoom);
        this.zoom = newZoom;

        this.updateTransform();
      }, { passive: false });

      this.container.addEventListener('pointerdown', (e) => {
        const isMiddleClick = e.button === 1;
        const isBackgroundClick = e.target === this.container || e.target === this.world;

        if (isMiddleClick || isBackgroundClick || this.isSpacePressed) {
          this.isPanning = true;
          this.startX = e.clientX - this.panX;
          this.startY = e.clientY - this.panY;
          this.container.classList.add('panning');
          this.container.setPointerCapture(e.pointerId);
        }
      });

      this.container.addEventListener('pointermove', (e) => {
        if (!this.isPanning) return;
        this.panX = e.clientX - this.startX;
        this.panY = e.clientY - this.startY;
        this.updateTransform();
      });

      const endPan = (e) => {
        if (this.isPanning) {
          this.isPanning = false;
          this.container.classList.remove('panning');
          try { this.container.releasePointerCapture(e.pointerId); } catch (_) {}
        }
      };

      this.container.addEventListener('pointerup', endPan);
      this.container.addEventListener('pointercancel', endPan);

      window.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
          this.isSpacePressed = true;
          this.container.style.cursor = 'grab';
        }
      });

      window.addEventListener('keyup', (e) => {
        if (e.code === 'Space') {
          this.isSpacePressed = false;
          this.container.style.cursor = '';
        }
      });
    }

    setZoom(newZoom) {
      this.zoom = Math.min(Math.max(newZoom, this.minZoom), this.maxZoom);
      this.updateTransform();
    }

    resetView() {
      this.panX = 0;
      this.panY = 0;
      this.zoom = 1;
      this.updateTransform();
    }

    updateTransform() {
      this.world.style.transform = `translate3d(${this.panX}px, ${this.panY}px, 0) scale(${this.zoom})`;
      if (typeof this.onChange === 'function') {
        this.onChange(this.panX, this.panY, this.zoom);
      }
    }
  }

  /* ==========================================================================
     6. Main Application Engine & Page Controller
     ========================================================================== */
  class StickyCraftApp {
    constructor() {
      this.sound = new SoundEngine();
      this.data = StorageEngine.load();

      const ambientCanvasEl = document.getElementById('ambientCanvas');
      if (ambientCanvasEl) {
        this.ambientBg = new AmbientBackground(ambientCanvasEl);
        this.ambientBg.setStyle(this.data.settings.bgStyle || 'orbs');
      }

      this.activeNoteId = null;
      this.maxZIndex = 100;
      this.searchQuery = '';
      this.selectedColorFilter = 'all';

      this.applyTheme(this.data.settings.theme);
      this.sound.toggleMute(!this.data.settings.sound);

      if (document.getElementById('boardViewport')) {
        this.initWorkspacePage();
      } else if (document.getElementById('statTotalNotes')) {
        this.initDashboardPage();
      } else if (document.getElementById('galleryGrid')) {
        this.initGalleryPage();
      } else if (document.getElementById('settingExportBtn')) {
        this.initSettingsPage();
      }

      this.initSharedHeaderEvents();
    }

    initSharedHeaderEvents() {
      const themeBtn = document.getElementById('themeToggleBtn');
      if (themeBtn) {
        themeBtn.addEventListener('click', () => {
          const nextTheme = this.data.settings.theme === 'dark' ? 'light' : 'dark';
          this.applyTheme(nextTheme);
          this.saveData();
        });
      }
    }

    initWorkspacePage() {
      this.dom = {
        boardTabs: document.getElementById('boardTabs'),
        addBoardBtn: document.getElementById('addBoardBtn'),
        searchInput: document.getElementById('searchInput'),
        clearSearchBtn: document.getElementById('clearSearchBtn'),
        colorFilterBar: document.getElementById('colorFilterBar'),
        viewBoardBtn: document.getElementById('viewBoardBtn'),
        viewGridBtn: document.getElementById('viewGridBtn'),
        boardViewport: document.getElementById('boardViewport'),
        gridViewport: document.getElementById('gridViewport'),
        canvasWorld: document.getElementById('canvasWorld'),
        masonryGrid: document.getElementById('masonryGrid'),
        emptyState: document.getElementById('emptyState'),
        newNotePrimaryBtn: document.getElementById('newNotePrimaryBtn'),
        newNoteDropdownToggle: document.getElementById('newNoteDropdownToggle'),
        newNoteDropdownMenu: document.getElementById('newNoteDropdownMenu'),
        templatesBtn: document.getElementById('templatesBtn'),
        soundToggleBtn: document.getElementById('soundToggleBtn'),
        trashBinBtn: document.getElementById('trashBinBtn'),
        trashBadge: document.getElementById('trashBadge'),
        moreMenuBtn: document.getElementById('moreMenuBtn'),
        moreDropdownMenu: document.getElementById('moreDropdownMenu'),
        exportJsonOption: document.getElementById('exportJsonOption'),
        importJsonOption: document.getElementById('importJsonOption'),
        jsonFileInput: document.getElementById('jsonFileInput'),
        arrangeNotesOption: document.getElementById('arrangeNotesOption'),
        shortcutsOption: document.getElementById('shortcutsOption'),
        clearAllOption: document.getElementById('clearAllOption'),
        zoomInBtn: document.getElementById('zoomInBtn'),
        zoomOutBtn: document.getElementById('zoomOutBtn'),
        zoomLevelText: document.getElementById('zoomLevelText'),
        resetZoomBtn: document.getElementById('resetZoomBtn'),
        snapGridBtn: document.getElementById('snapGridBtn'),
        minimapViewportRect: document.getElementById('minimapViewportRect'),
        minimapContent: document.getElementById('minimapContent'),
        emptyCreateBtn: document.getElementById('emptyCreateBtn'),
        emptyTemplateBtn: document.getElementById('emptyTemplateBtn'),
        
        templatesModal: document.getElementById('templatesModal'),
        trashModal: document.getElementById('trashModal'),
        shortcutsModal: document.getElementById('shortcutsModal'),
        newBoardModal: document.getElementById('newBoardModal'),
        emptyTrashBtn: document.getElementById('emptyTrashBtn'),
        trashList: document.getElementById('trashList'),
        trashEmptyState: document.getElementById('trashEmptyState'),
        newBoardNameInput: document.getElementById('newBoardNameInput'),
        confirmCreateBoardBtn: document.getElementById('confirmCreateBoardBtn'),
        toastContainer: document.getElementById('toastContainer')
      };

      this.viewport = new CanvasViewport(
        this.dom.boardViewport,
        this.dom.canvasWorld,
        (panX, panY, zoom) => {
          this.dom.zoomLevelText.textContent = `${Math.round(zoom * 100)}%`;
          this.updateMinimap();
        }
      );

      this.initWorkspaceEvents();
      this.renderBoards();
      this.renderNotes();
      this.updateTrashBadge();
    }

    initWorkspaceEvents() {
      this.dom.addBoardBtn.addEventListener('click', () => this.openModal('newBoardModal'));
      this.dom.confirmCreateBoardBtn.addEventListener('click', () => this.handleCreateBoard());

      this.dom.newNotePrimaryBtn.addEventListener('click', () => this.createNote('text'));
      this.dom.newNoteDropdownToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        this.dom.newNoteDropdownMenu.classList.toggle('show');
      });

      this.dom.newNoteDropdownMenu.addEventListener('click', (e) => {
        const item = e.target.closest('[data-action]');
        if (!item) return;
        const action = item.getAttribute('data-action');
        if (action === 'create-text') this.createNote('text');
        if (action === 'create-checklist') this.createNote('checklist');
        if (action === 'create-sketch') this.createNote('sketch');
        this.dom.newNoteDropdownMenu.classList.remove('show');
      });

      this.dom.viewBoardBtn.addEventListener('click', () => this.switchViewMode('board'));
      this.dom.viewGridBtn.addEventListener('click', () => this.switchViewMode('grid'));

      this.dom.searchInput.addEventListener('input', (e) => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.dom.clearSearchBtn.classList.toggle('hidden', !this.searchQuery);
        this.renderNotes();
      });

      this.dom.clearSearchBtn.addEventListener('click', () => {
        this.dom.searchInput.value = '';
        this.searchQuery = '';
        this.dom.clearSearchBtn.classList.add('hidden');
        this.renderNotes();
      });

      this.dom.colorFilterBar.addEventListener('click', (e) => {
        const dot = e.target.closest('.color-filter-dot');
        if (!dot) return;
        this.dom.colorFilterBar.querySelectorAll('.color-filter-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        this.selectedColorFilter = dot.getAttribute('data-color');
        this.renderNotes();
      });

      this.dom.zoomInBtn.addEventListener('click', () => this.viewport.setZoom(this.viewport.zoom + 0.15));
      this.dom.zoomOutBtn.addEventListener('click', () => this.viewport.setZoom(this.viewport.zoom - 0.15));
      this.dom.resetZoomBtn.addEventListener('click', () => this.viewport.resetView());
      this.dom.snapGridBtn.addEventListener('click', () => {
        this.data.settings.snapGrid = !this.data.settings.snapGrid;
        this.dom.snapGridBtn.classList.toggle('active', this.data.settings.snapGrid);
        this.showToast(this.data.settings.snapGrid ? 'Snap to Grid: ON' : 'Snap to Grid: OFF', 'info');
        this.saveData();
      });

      this.dom.soundToggleBtn.addEventListener('click', () => {
        this.data.settings.sound = !this.data.settings.sound;
        this.sound.toggleMute(!this.data.settings.sound);
        this.dom.soundToggleBtn.querySelector('.sound-on-icon').classList.toggle('hidden', !this.data.settings.sound);
        this.dom.soundToggleBtn.querySelector('.sound-off-icon').classList.toggle('hidden', this.data.settings.sound);
        if (this.data.settings.sound) this.sound.playClickSound();
        this.showToast(this.data.settings.sound ? 'Sound FX Enabled' : 'Sound FX Muted', 'info');
        this.saveData();
      });

      this.dom.templatesBtn.addEventListener('click', () => this.openModal('templatesModal'));
      this.dom.trashBinBtn.addEventListener('click', () => this.openTrashModal());
      this.dom.shortcutsOption.addEventListener('click', () => this.openModal('shortcutsModal'));
      this.dom.emptyCreateBtn.addEventListener('click', () => this.createNote('text'));
      this.dom.emptyTemplateBtn.addEventListener('click', () => this.openModal('templatesModal'));

      this.dom.templatesModal.addEventListener('click', (e) => {
        const card = e.target.closest('.template-card');
        if (!card) return;
        const type = card.getAttribute('data-template');
        this.createNoteFromTemplate(type);
        this.closeModal('templatesModal');
      });

      this.dom.moreMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.dom.moreDropdownMenu.classList.toggle('show');
      });

      this.dom.exportJsonOption.addEventListener('click', () => this.exportWorkspaceJson());
      this.dom.importJsonOption.addEventListener('click', () => this.dom.jsonFileInput.click());
      this.dom.jsonFileInput.addEventListener('change', (e) => this.importWorkspaceJson(e));
      this.dom.arrangeNotesOption.addEventListener('click', () => this.autoArrangeNotes());
      this.dom.clearAllOption.addEventListener('click', () => this.clearCurrentBoard());

      document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
          const modalId = btn.getAttribute('data-modal');
          this.closeModal(modalId);
        });
      });

      document.addEventListener('click', () => {
        if (this.dom.newNoteDropdownMenu) this.dom.newNoteDropdownMenu.classList.remove('show');
        if (this.dom.moreDropdownMenu) this.dom.moreDropdownMenu.classList.remove('show');
        document.querySelectorAll('.note-color-picker-popover').forEach(p => p.classList.remove('show'));
      });

      window.addEventListener('keydown', (e) => this.handleGlobalShortcuts(e));
    }

    createNote(type = 'text', customProps = {}) {
      this.sound.playPeelSound();

      const rect = this.dom.boardViewport.getBoundingClientRect();
      const centerX = (-this.viewport.panX + rect.width / 2 - 140) / this.viewport.zoom;
      const centerY = (-this.viewport.panY + rect.height / 2 - 140) / this.viewport.zoom;

      const newNote = Object.assign({
        id: `note_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        boardId: this.data.activeBoardId,
        type: type,
        title: type === 'text' ? 'New Sticky Note' : type === 'checklist' ? 'To-Do List' : 'Sketch Pad',
        content: '',
        checklist: type === 'checklist' ? [
          { id: `c_${Date.now()}_1`, text: 'First task item', done: false },
          { id: `c_${Date.now()}_2`, text: 'Second task item', done: false }
        ] : [],
        sketchData: null,
        color: this.data.settings.defaultColor || 'yellow',
        font: this.data.settings.defaultFont || 'handwriting',
        x: centerX + (Math.random() * 40 - 20),
        y: centerY + (Math.random() * 40 - 20),
        width: 270,
        height: 270,
        rotation: (Math.random() * 4 - 2),
        pinned: false,
        locked: false,
        tags: [],
        zIndex: ++this.maxZIndex,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }, customProps);

      this.data.notes.push(newNote);
      this.saveData();
      this.renderNotes();
      this.showToast('Sticky Note created!', 'success');
      return newNote;
    }

    renderNotes() {
      this.dom.canvasWorld.innerHTML = '';
      this.dom.masonryGrid.innerHTML = '';

      const activeNotes = this.data.notes.filter(n => n.boardId === this.data.activeBoardId);

      const filteredNotes = activeNotes.filter(note => {
        const matchesColor = this.selectedColorFilter === 'all' || note.color === this.selectedColorFilter;
        if (!matchesColor) return false;

        if (!this.searchQuery) return true;
        const q = this.searchQuery;
        const titleMatch = note.title.toLowerCase().includes(q);
        const contentMatch = note.content.toLowerCase().includes(q);
        const tagsMatch = note.tags.some(t => t.toLowerCase().includes(q));
        const checklistMatch = note.checklist.some(c => c.text.toLowerCase().includes(q));

        return titleMatch || contentMatch || tagsMatch || checklistMatch;
      });

      this.dom.emptyState.classList.toggle('hidden', filteredNotes.length > 0);

      filteredNotes.forEach(note => {
        const noteEl = this.buildNoteElement(note);
        if (this.data.settings.viewMode === 'board') {
          this.dom.canvasWorld.appendChild(noteEl);
        } else {
          this.dom.masonryGrid.appendChild(noteEl.cloneNode(true));
        }
      });

      this.updateMinimap();
    }

    buildNoteElement(note) {
      const el = document.createElement('div');
      el.className = `sticky-note ${note.pinned ? 'pinned' : ''} ${note.locked ? 'locked' : ''}`;
      el.setAttribute('data-id', note.id);
      el.setAttribute('data-color', note.color);
      el.setAttribute('data-font', note.font);
      el.style.left = `${note.x}px`;
      el.style.top = `${note.y}px`;
      el.style.width = `${note.width}px`;
      el.style.height = `${note.height}px`;
      el.style.transform = `rotate(${note.rotation}deg)`;
      el.style.zIndex = note.zIndex;

      const hashtags = this.extractTags(note.content + ' ' + note.title);
      note.tags = hashtags;

      el.innerHTML = `
        <div class="note-header" data-drag-handle="true">
          <div class="note-drag-handle">
            <span class="note-drag-dots"></span>
          </div>
          <div class="note-actions">
            <button class="note-btn note-pin-btn" title="${note.pinned ? 'Unpin Note' : 'Pin Note'}">
              <svg class="svg-icon" viewBox="0 0 24 24"><path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0 1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/></svg>
            </button>
            <button class="note-btn note-palette-btn" title="Change Color">
              <svg class="svg-icon" viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 18.2c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l.61-.61C7.93 20.26 9.88 21 12 21c4.97 0 9-4.03 9-9 0-4.97-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7 0-1.84.72-3.51 1.9-4.76l9.86 9.86C15.51 18.28 13.84 19 12 19z"/></svg>
            </button>
            <button class="note-btn note-font-btn" title="Toggle Font Style">
              <span style="font-family:var(--font-handwriting); font-weight:bold; font-size:1rem;">Aa</span>
            </button>
            <button class="note-btn note-delete-btn danger" title="Delete Note">
              <svg class="svg-icon" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          </div>
        </div>

        <div class="note-color-picker-popover">
          <button class="swatch-btn" data-color="yellow" style="background:#fef08a;"></button>
          <button class="swatch-btn" data-color="coral" style="background:#fecdd3;"></button>
          <button class="swatch-btn" data-color="mint" style="background:#bbf7d0;"></button>
          <button class="swatch-btn" data-color="cyan" style="background:#bae6fd;"></button>
          <button class="swatch-btn" data-color="lavender" style="background:#e9d5ff;"></button>
          <button class="swatch-btn" data-color="orange" style="background:#fed7aa;"></button>
          <button class="swatch-btn" data-color="dark" style="background:#334155;"></button>
        </div>

        <div class="note-body">
          <input type="text" class="note-title-input" value="${this.escapeHTML(note.title)}" placeholder="Note Title...">

          ${note.type === 'text' ? `
            <textarea class="note-content-editor" placeholder="Write your notes here...">${this.escapeHTML(note.content)}</textarea>
          ` : ''}

          ${note.type === 'checklist' ? `
            <div class="checklist-container">
              <div class="checklist-progress-bar">
                <div class="checklist-progress-fill" style="width: ${this.calculateChecklistProgress(note)}%"></div>
              </div>
              <div class="checklist-items-list">
                ${note.checklist.map(item => `
                  <div class="checklist-item ${item.done ? 'completed' : ''}" data-item-id="${item.id}">
                    <input type="checkbox" class="checklist-checkbox" ${item.done ? 'checked' : ''}>
                    <input type="text" class="checklist-item-text" value="${this.escapeHTML(item.text)}" placeholder="Task item...">
                    <button class="icon-btn-subtle remove-checklist-item">&times;</button>
                  </div>
                `).join('')}
              </div>
              <button class="add-checklist-btn">
                <svg class="svg-icon" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
                <span>Add Item</span>
              </button>
            </div>
          ` : ''}

          ${note.type === 'sketch' ? `
            <div class="sketch-container">
              <canvas class="sketch-canvas"></canvas>
              <div class="sketch-toolbar">
                <div class="sketch-colors">
                  <span class="sketch-color-dot" data-pen="#0f172a" style="background:#0f172a;"></span>
                  <span class="sketch-color-dot" data-pen="#ef4444" style="background:#ef4444;"></span>
                  <span class="sketch-color-dot" data-pen="#3b82f6" style="background:#3b82f6;"></span>
                  <span class="sketch-color-dot" data-pen="#10b981" style="background:#10b981;"></span>
                </div>
                <button class="btn btn-secondary btn-sm clear-sketch-btn">Clear</button>
              </div>
            </div>
          ` : ''}
        </div>

        <div class="note-footer">
          <div class="note-tags">
            ${note.tags.map(t => `<span class="note-tag">#${this.escapeHTML(t)}</span>`).join('')}
          </div>
          <span class="note-date">${this.formatDate(note.updatedAt)}</span>
        </div>

        <div class="note-resize-handle"></div>
      `;

      this.wireNoteEvents(el, note);
      return el;
    }

    wireNoteEvents(el, note) {
      let curTiltX = 0, curTiltY = 0;
      let targetTiltX = 0, targetTiltY = 0;

      el.addEventListener('pointermove', (e) => {
        if (el.classList.contains('dragging')) return;
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        targetTiltX = -relY * 16;
        targetTiltY = relX * 16;
        
        curTiltX += (targetTiltX - curTiltX) * 0.25;
        curTiltY += (targetTiltY - curTiltY) * 0.25;

        el.style.transform = `rotate(${note.rotation}deg) rotateX(${curTiltX}deg) rotateY(${curTiltY}deg) translateZ(12px)`;
      });

      el.addEventListener('pointerleave', () => {
        el.style.transform = `rotate(${note.rotation}deg) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
      });

      el.addEventListener('pointerdown', () => {
        note.zIndex = ++this.maxZIndex;
        el.style.zIndex = note.zIndex;
        this.activeNoteId = note.id;
      });

      if (this.data.settings.viewMode === 'board') {
        let isDragging = false;
        let startX = 0, startY = 0;
        let initialX = note.x, initialY = note.y;

        const header = el.querySelector('[data-drag-handle="true"]');
        header.addEventListener('pointerdown', (e) => {
          if (note.pinned || note.locked) return;
          if (e.target.closest('.note-btn')) return;

          isDragging = true;
          startX = e.clientX;
          startY = e.clientY;
          initialX = note.x;
          initialY = note.y;

          el.classList.add('dragging');
          header.setPointerCapture(e.pointerId);
          this.sound.playClickSound();
        });

        header.addEventListener('pointermove', (e) => {
          if (!isDragging) return;
          const dx = (e.clientX - startX) / this.viewport.zoom;
          const dy = (e.clientY - startY) / this.viewport.zoom;

          let newX = initialX + dx;
          let newY = initialY + dy;

          if (this.data.settings.snapGrid) {
            newX = Math.round(newX / 20) * 20;
            newY = Math.round(newY / 20) * 20;
          }

          note.x = newX;
          note.y = newY;
          el.style.left = `${newX}px`;
          el.style.top = `${newY}px`;
          this.updateMinimap();
        });

        const endDrag = (e) => {
          if (isDragging) {
            isDragging = false;
            el.classList.remove('dragging');
            try { header.releasePointerCapture(e.pointerId); } catch (_) {}
            this.saveData();
          }
        };

        header.addEventListener('pointerup', endDrag);
        header.addEventListener('pointercancel', endDrag);
      }

      const titleInput = el.querySelector('.note-title-input');
      titleInput.addEventListener('input', (e) => {
        note.title = e.target.value;
        note.updatedAt = Date.now();
        this.saveDataDebounced();
      });

      const contentEditor = el.querySelector('.note-content-editor');
      if (contentEditor) {
        contentEditor.addEventListener('input', (e) => {
          note.content = e.target.value;
          note.updatedAt = Date.now();
          this.saveDataDebounced();

          const tags = this.extractTags(note.content + ' ' + note.title);
          const tagsContainer = el.querySelector('.note-tags');
          tagsContainer.innerHTML = tags.map(t => `<span class="note-tag">#${this.escapeHTML(t)}</span>`).join('');
        });
      }

      const pinBtn = el.querySelector('.note-pin-btn');
      pinBtn.addEventListener('click', () => {
        note.pinned = !note.pinned;
        el.classList.toggle('pinned', note.pinned);
        this.sound.playPinSound();
        this.saveData();
        this.showToast(note.pinned ? 'Note pinned' : 'Note unpinned', 'info');
      });

      const paletteBtn = el.querySelector('.note-palette-btn');
      const popover = el.querySelector('.note-color-picker-popover');
      paletteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        popover.classList.toggle('show');
      });

      popover.addEventListener('click', (e) => {
        const swatch = e.target.closest('.swatch-btn');
        if (!swatch) return;
        note.color = swatch.getAttribute('data-color');
        el.setAttribute('data-color', note.color);
        popover.classList.remove('show');
        this.saveData();
      });

      const fontBtn = el.querySelector('.note-font-btn');
      fontBtn.addEventListener('click', () => {
        note.font = note.font === 'handwriting' ? 'sans' : 'handwriting';
        el.setAttribute('data-font', note.font);
        this.saveData();
      });

      // Delete Note with Exit Crumple Animation
      const deleteBtn = el.querySelector('.note-delete-btn');
      deleteBtn.addEventListener('click', () => {
        this.sound.playTrashSound();
        el.classList.add('crumple-out');
        setTimeout(() => this.moveNoteToTrash(note.id), 240);
      });

      if (note.type === 'checklist') this.wireChecklistEvents(el, note);
      if (note.type === 'sketch') this.wireSketchEvents(el, note);

      const resizeHandle = el.querySelector('.note-resize-handle');
      let isResizing = false;
      let startW = 0, startH = 0, startX = 0, startY = 0;

      resizeHandle.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        isResizing = true;
        startW = note.width;
        startH = note.height;
        startX = e.clientX;
        startY = e.clientY;
        resizeHandle.setPointerCapture(e.pointerId);
      });

      resizeHandle.addEventListener('pointermove', (e) => {
        if (!isResizing) return;
        const dw = (e.clientX - startX) / this.viewport.zoom;
        const dh = (e.clientY - startY) / this.viewport.zoom;

        note.width = Math.max(200, startW + dw);
        note.height = Math.max(200, startH + dh);

        el.style.width = `${note.width}px`;
        el.style.height = `${note.height}px`;
      });

      const endResize = (e) => {
        if (isResizing) {
          isResizing = false;
          try { resizeHandle.releasePointerCapture(e.pointerId); } catch (_) {}
          this.saveData();
        }
      };

      resizeHandle.addEventListener('pointerup', endResize);
      resizeHandle.addEventListener('pointercancel', endResize);
    }

    wireChecklistEvents(el, note) {
      const itemsList = el.querySelector('.checklist-items-list');
      const addBtn = el.querySelector('.add-checklist-btn');
      const progressFill = el.querySelector('.checklist-progress-fill');

      const updateProgress = () => {
        const pct = this.calculateChecklistProgress(note);
        progressFill.style.width = `${pct}%`;
      };

      itemsList.addEventListener('change', (e) => {
        if (e.target.classList.contains('checklist-checkbox')) {
          const itemEl = e.target.closest('.checklist-item');
          const itemId = itemEl.getAttribute('data-item-id');
          const item = note.checklist.find(i => i.id === itemId);
          if (item) {
            item.done = e.target.checked;
            itemEl.classList.toggle('completed', item.done);
            updateProgress();

            if (item.done) {
              const rect = e.target.getBoundingClientRect();
              ConfettiBurst.pop(rect.left + 10, rect.top + 10);
              this.sound.playCelebrateSound();
            } else {
              this.sound.playClickSound();
            }

            this.saveData();
          }
        }
      });

      itemsList.addEventListener('input', (e) => {
        if (e.target.classList.contains('checklist-item-text')) {
          const itemEl = e.target.closest('.checklist-item');
          const itemId = itemEl.getAttribute('data-item-id');
          const item = note.checklist.find(i => i.id === itemId);
          if (item) {
            item.text = e.target.value;
            this.saveDataDebounced();
          }
        }
      });

      itemsList.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-checklist-item')) {
          const itemEl = e.target.closest('.checklist-item');
          const itemId = itemEl.getAttribute('data-item-id');
          note.checklist = note.checklist.filter(i => i.id !== itemId);
          itemEl.remove();
          updateProgress();
          this.saveData();
        }
      });

      addBtn.addEventListener('click', () => {
        const newItem = { id: `c_${Date.now()}`, text: '', done: false };
        note.checklist.push(newItem);

        const itemEl = document.createElement('div');
        itemEl.className = 'checklist-item';
        itemEl.setAttribute('data-item-id', newItem.id);
        itemEl.innerHTML = `
          <input type="checkbox" class="checklist-checkbox">
          <input type="text" class="checklist-item-text" placeholder="Task item...">
          <button class="icon-btn-subtle remove-checklist-item">&times;</button>
        `;
        itemsList.appendChild(itemEl);
        itemEl.querySelector('.checklist-item-text').focus();
        updateProgress();
        this.saveData();
      });
    }

    calculateChecklistProgress(note) {
      if (!note.checklist || note.checklist.length === 0) return 0;
      const doneCount = note.checklist.filter(i => i.done).length;
      return Math.round((doneCount / note.checklist.length) * 100);
    }

    wireSketchEvents(el, note) {
      const canvas = el.querySelector('.sketch-canvas');
      const ctx = canvas.getContext('2d');
      let isDrawing = false;
      let penColor = '#0f172a';

      canvas.width = 250;
      canvas.height = 180;

      if (note.sketchData) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = note.sketchData;
      }

      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) * (canvas.width / rect.width),
          y: (e.clientY - rect.top) * (canvas.height / rect.height)
        };
      };

      canvas.addEventListener('pointerdown', (e) => {
        isDrawing = true;
        const pos = getPos(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
        ctx.strokeStyle = penColor;
        canvas.setPointerCapture(e.pointerId);
      });

      canvas.addEventListener('pointermove', (e) => {
        if (!isDrawing) return;
        const pos = getPos(e);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      });

      const stopDrawing = (e) => {
        if (isDrawing) {
          isDrawing = false;
          try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
          note.sketchData = canvas.toDataURL();
          this.saveData();
        }
      };

      canvas.addEventListener('pointerup', stopDrawing);
      canvas.addEventListener('pointercancel', stopDrawing);

      el.querySelectorAll('.sketch-color-dot').forEach(dot => {
        dot.addEventListener('click', () => {
          penColor = dot.getAttribute('data-pen');
        });
      });

      el.querySelector('.clear-sketch-btn').addEventListener('click', () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        note.sketchData = null;
        this.saveData();
      });
    }

    /* --------------------------------------------------------------------------
       Dashboard Page Analytics
       -------------------------------------------------------------------------- */
    initDashboardPage() {
      const activeNotes = this.data.notes;

      document.getElementById('statTotalNotes').textContent = activeNotes.length;
      document.getElementById('statTotalBoards').textContent = this.data.boards.length;
      document.getElementById('statTrashCount').textContent = this.data.trash.length;

      let totalItems = 0, doneItems = 0;
      activeNotes.forEach(n => {
        if (n.checklist) {
          totalItems += n.checklist.length;
          doneItems += n.checklist.filter(i => i.done).length;
        }
      });

      const pct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;
      document.getElementById('statChecklistPct').textContent = `${pct}%`;
      document.getElementById('statChecklistItems').textContent = `${doneItems} of ${totalItems}`;

      const colorCounts = {};
      activeNotes.forEach(n => colorCounts[n.color] = (colorCounts[n.color] || 0) + 1);

      const colorList = document.getElementById('colorDistributionList');
      colorList.innerHTML = Object.keys(colorCounts).map(color => {
        const cnt = colorCounts[color];
        const barPct = Math.round((cnt / activeNotes.length) * 100);
        return `
          <div class="color-bar-item">
            <span style="width:70px; text-transform:capitalize; font-weight:600;">${color}</span>
            <div class="color-bar-fill-wrap">
              <div class="color-bar-fill" style="width:${barPct}%; background:var(--note-${color}-header, #facc15);"></div>
            </div>
            <span style="width:40px; text-align:right; font-weight:700;">${cnt}</span>
          </div>
        `;
      }).join('');

      const tagMap = {};
      activeNotes.forEach(n => {
        (n.tags || []).forEach(t => tagMap[t] = (tagMap[t] || 0) + 1);
      });

      const tagContainer = document.getElementById('tagCloudContainer');
      tagContainer.innerHTML = Object.keys(tagMap).length > 0 ? Object.keys(tagMap).map(t => `
        <span class="tag-cloud-pill">#${this.escapeHTML(t)} (${tagMap[t]})</span>
      `).join('') : '<p style="color:var(--text-muted); font-size:0.85rem;">No hashtags found in notes yet.</p>';

      const tbody = document.getElementById('boardTableBody');
      tbody.innerHTML = this.data.boards.map(b => {
        const bNotes = activeNotes.filter(n => n.boardId === b.id);
        const bChecklists = bNotes.filter(n => n.type === 'checklist').length;
        const bSketches = bNotes.filter(n => n.type === 'sketch').length;
        return `
          <tr>
            <td><strong>${this.escapeHTML(b.name)}</strong></td>
            <td>${bNotes.length} notes</td>
            <td>${bChecklists} checklists</td>
            <td>${bSketches} sketches</td>
            <td>Active</td>
          </tr>
        `;
      }).join('');
    }

    /* --------------------------------------------------------------------------
       Gallery Showcase Page
       -------------------------------------------------------------------------- */
    initGalleryPage() {
      const grid = document.getElementById('galleryGrid');
      const renderGallery = (filterType = 'all') => {
        grid.innerHTML = '';
        const notes = this.data.notes.filter(n => filterType === 'all' || n.type === filterType);
        notes.forEach(n => {
          const el = this.buildNoteElement(n);
          grid.appendChild(el);
        });
      };

      renderGallery('all');

      document.querySelectorAll('.gallery-type-filters button').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.gallery-type-filters button').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderGallery(btn.getAttribute('data-type'));
        });
      });
    }

    /* --------------------------------------------------------------------------
       Settings Page
       -------------------------------------------------------------------------- */
    initSettingsPage() {
      const exportBtn = document.getElementById('settingExportBtn');
      const importBtn = document.getElementById('settingImportBtn');
      const resetBtn = document.getElementById('settingResetBtn');
      const bgRadios = document.querySelectorAll('input[name="bgStyle"]');
      const colorSelect = document.getElementById('settingDefaultColor');
      const fontSelect = document.getElementById('settingDefaultFont');
      const soundToggle = document.getElementById('settingSoundToggle');

      if (colorSelect) colorSelect.value = this.data.settings.defaultColor || 'yellow';
      if (fontSelect) fontSelect.value = this.data.settings.defaultFont || 'handwriting';
      if (soundToggle) soundToggle.checked = this.data.settings.sound;

      bgRadios.forEach(radio => {
        if (radio.value === this.data.settings.bgStyle) radio.checked = true;
        radio.addEventListener('change', () => {
          this.data.settings.bgStyle = radio.value;
          if (this.ambientBg) this.ambientBg.setStyle(radio.value);
          this.saveData();
        });
      });

      if (colorSelect) {
        colorSelect.addEventListener('change', () => {
          this.data.settings.defaultColor = colorSelect.value;
          this.saveData();
        });
      }

      if (fontSelect) {
        fontSelect.addEventListener('change', () => {
          this.data.settings.defaultFont = fontSelect.value;
          this.saveData();
        });
      }

      if (soundToggle) {
        soundToggle.addEventListener('change', () => {
          this.data.settings.sound = soundToggle.checked;
          this.sound.toggleMute(!soundToggle.checked);
          this.saveData();
        });
      }

      exportBtn.addEventListener('click', () => this.exportWorkspaceJson());
      importBtn.addEventListener('click', () => {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = '.json';
        fileInput.onchange = (e) => this.importWorkspaceJson(e);
        fileInput.click();
      });

      resetBtn.addEventListener('click', () => {
        if (confirm('Reset StickyCraft to factory default settings?')) {
          localStorage.removeItem(STORAGE_KEY);
          window.location.reload();
        }
      });
    }

    /* --------------------------------------------------------------------------
       Shared Utilities
       -------------------------------------------------------------------------- */
    renderBoards() {
      if (!this.dom.boardTabs) return;
      this.dom.boardTabs.innerHTML = '';
      this.data.boards.forEach(board => {
        const tab = document.createElement('button');
        tab.className = `board-tab ${board.id === this.data.activeBoardId ? 'active' : ''}`;
        tab.innerHTML = `
          <span>${this.escapeHTML(board.name)}</span>
          ${this.data.boards.length > 1 ? `<span class="board-delete-btn" title="Delete Board">&times;</span>` : ''}
        `;

        tab.addEventListener('click', (e) => {
          if (e.target.classList.contains('board-delete-btn')) {
            e.stopPropagation();
            this.deleteBoard(board.id);
            return;
          }
          this.data.activeBoardId = board.id;
          this.saveData();
          this.renderBoards();
          this.renderNotes();
        });

        this.dom.boardTabs.appendChild(tab);
      });
    }

    handleCreateBoard() {
      const name = this.dom.newBoardNameInput.value.trim();
      if (!name) return;
      const newBoard = { id: `board_${Date.now()}`, name: name };
      this.data.boards.push(newBoard);
      this.data.activeBoardId = newBoard.id;
      this.dom.newBoardNameInput.value = '';
      this.closeModal('newBoardModal');
      this.saveData();
      this.renderBoards();
      this.renderNotes();
      this.showToast(`Board "${name}" created!`, 'success');
    }

    deleteBoard(boardId) {
      if (this.data.boards.length <= 1) return;
      if (!confirm('Move board notes to Trash and delete board?')) return;

      const boardNotes = this.data.notes.filter(n => n.boardId === boardId);
      this.data.trash.push(...boardNotes);
      this.data.notes = this.data.notes.filter(n => n.boardId !== boardId);
      this.data.boards = this.data.boards.filter(b => b.id !== boardId);
      this.data.activeBoardId = this.data.boards[0].id;

      this.saveData();
      this.renderBoards();
      this.renderNotes();
      this.updateTrashBadge();
      this.showToast('Board moved to Trash', 'info');
    }

    moveNoteToTrash(noteId) {
      const idx = this.data.notes.findIndex(n => n.id === noteId);
      if (idx !== -1) {
        const [deleted] = this.data.notes.splice(idx, 1);
        this.data.trash.push(deleted);
        this.saveData();
        this.renderNotes();
        this.updateTrashBadge();
        this.showToast('Note moved to Trash', 'warning');
      }
    }

    openTrashModal() {
      this.dom.trashList.innerHTML = '';
      this.dom.trashEmptyState.classList.toggle('hidden', this.data.trash.length > 0);

      this.data.trash.forEach(note => {
        const card = document.createElement('div');
        card.className = 'trash-card';
        card.innerHTML = `
          <div>
            <div class="trash-card-title">${this.escapeHTML(note.title || 'Untitled Note')}</div>
            <div class="trash-card-meta">Deleted from ${this.getBoardName(note.boardId)} • ${this.formatDate(note.updatedAt)}</div>
          </div>
          <div style="display:flex; gap:0.4rem;">
            <button class="btn btn-secondary btn-sm restore-btn">Restore</button>
            <button class="btn btn-danger-subtle btn-sm purge-btn">Delete</button>
          </div>
        `;

        card.querySelector('.restore-btn').addEventListener('click', () => {
          this.data.trash = this.data.trash.filter(n => n.id !== note.id);
          this.data.notes.push(note);
          this.saveData();
          this.openTrashModal();
          this.renderNotes();
          this.updateTrashBadge();
          this.showToast('Note restored to board!', 'success');
        });

        card.querySelector('.purge-btn').addEventListener('click', () => {
          this.data.trash = this.data.trash.filter(n => n.id !== note.id);
          this.saveData();
          this.openTrashModal();
          this.updateTrashBadge();
        });

        this.dom.trashList.appendChild(card);
      });

      this.dom.emptyTrashBtn.onclick = () => {
        if (confirm('Permanently purge all deleted notes?')) {
          this.data.trash = [];
          this.saveData();
          this.openTrashModal();
          this.updateTrashBadge();
        }
      };

      this.openModal('trashModal');
    }

    updateTrashBadge() {
      if (!this.dom.trashBadge) return;
      const count = this.data.trash.length;
      this.dom.trashBadge.textContent = count;
      this.dom.trashBadge.classList.toggle('hidden', count === 0);
    }

    createNoteFromTemplate(templateType) {
      if (templateType === 'todo') {
        this.createNote('checklist', {
          title: 'Daily To-Do List 📋',
          checklist: [
            { id: 'c1', text: 'Prioritize top 3 tasks for today', done: true },
            { id: 'c2', text: 'Respond to urgent emails', done: false },
            { id: 'c3', text: 'Team sync meeting at 2 PM', done: false }
          ],
          color: 'yellow'
        });
      } else if (templateType === 'meeting') {
        this.createNote('text', {
          title: 'Meeting Notes 👥',
          content: 'Date: ' + new Date().toLocaleDateString() + '\n\nAttendees:\n• Alex, Sarah, David\n\nAgenda:\n1. Q3 Roadmap Review\n2. Feature Prioritization',
          color: 'cyan'
        });
      } else if (templateType === 'brainstorm') {
        this.createNote('text', {
          title: 'Brainstorm & Ideas 💡',
          content: 'Core Question:\nHow can we make digital notes feel tactile?\n\nKey Concepts:\n• Web Audio FX\n• Dynamic 3D tilt tracking\n• Multi-page workspace suite',
          color: 'lavender'
        });
      } else if (templateType === 'proscons') {
        this.createNote('checklist', {
          title: 'Pros & Cons Matrix ⚖️',
          checklist: [
            { id: 'c1', text: 'PRO: Hardware accelerated 3D tilt', done: true },
            { id: 'c2', text: 'PRO: Zero external frameworks', done: true }
          ],
          color: 'coral'
        });
      } else if (templateType === 'sketch') {
        this.createNote('sketch', {
          title: 'Diagram Sketch Pad 🎨',
          color: 'mint'
        });
      }
    }

    updateMinimap() {
      if (!this.dom.minimapContent || this.data.settings.viewMode !== 'board') return;

      const rect = this.dom.boardViewport.getBoundingClientRect();
      const minimapRect = this.dom.minimapContent.getBoundingClientRect();

      const worldScale = 0.04;
      const viewW = rect.width * worldScale;
      const viewH = rect.height * worldScale;

      const rectEl = this.dom.minimapViewportRect;
      rectEl.style.width = `${Math.min(viewW, minimapRect.width)}px`;
      rectEl.style.height = `${Math.min(viewH, minimapRect.height)}px`;

      const offsetX = (-this.viewport.panX / this.viewport.zoom) * worldScale;
      const offsetY = (-this.viewport.panY / this.viewport.zoom) * worldScale;

      rectEl.style.left = `${Math.max(0, Math.min(offsetX, minimapRect.width - viewW))}px`;
      rectEl.style.top = `${Math.max(0, Math.min(offsetY, minimapRect.height - viewH))}px`;
    }

    switchViewMode(mode) {
      this.data.settings.viewMode = mode;
      this.dom.viewBoardBtn.classList.toggle('active', mode === 'board');
      this.dom.viewGridBtn.classList.toggle('active', mode === 'grid');

      this.dom.boardViewport.classList.toggle('hidden', mode !== 'board');
      this.dom.gridViewport.classList.toggle('hidden', mode !== 'grid');

      this.saveData();
      this.renderNotes();
    }

    autoArrangeNotes() {
      const activeNotes = this.data.notes.filter(n => n.boardId === this.data.activeBoardId);
      const cols = 4;
      const spacingX = 300;
      const spacingY = 300;

      activeNotes.forEach((note, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        note.x = 60 + col * spacingX;
        note.y = 60 + row * spacingY;
      });

      this.saveData();
      this.renderNotes();
      this.showToast('Notes arranged into grid', 'info');
    }

    clearCurrentBoard() {
      if (confirm('Clear all notes from current board?')) {
        const currentNotes = this.data.notes.filter(n => n.boardId === this.data.activeBoardId);
        this.data.trash.push(...currentNotes);
        this.data.notes = this.data.notes.filter(n => n.boardId !== this.data.activeBoardId);

        this.saveData();
        this.renderNotes();
        this.updateTrashBadge();
        this.showToast('Board cleared', 'info');
      }
    }

    exportWorkspaceJson() {
      const jsonStr = JSON.stringify(this.data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `stickycraft-backup-${new Date().toISOString().slice(0,10)}.json`;
      a.click();

      URL.revokeObjectURL(url);
      this.showToast('Workspace backup exported!', 'success');
    }

    importWorkspaceJson(e) {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (evt) => {
        try {
          const imported = JSON.parse(evt.target.result);
          if (imported.notes && imported.boards) {
            this.data = imported;
            this.saveData();
            window.location.reload();
          }
        } catch (err) {
          alert('Failed to parse JSON file.');
        }
      };
      reader.readAsText(file);
    }

    handleGlobalShortcuts(e) {
      const isInput = ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName);

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        this.createNote('text');
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f' && this.dom.searchInput) {
        e.preventDefault();
        this.dom.searchInput.focus();
      }
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
        if (this.dom.newNoteDropdownMenu) this.dom.newNoteDropdownMenu.classList.remove('show');
        if (this.dom.moreDropdownMenu) this.dom.moreDropdownMenu.classList.remove('show');
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && !isInput && this.activeNoteId) {
        this.moveNoteToTrash(this.activeNoteId);
        this.activeNoteId = null;
      }
    }

    applyTheme(theme) {
      this.data.settings.theme = theme;
      document.documentElement.setAttribute('data-theme', theme);
      const sun = document.querySelector('.sun-icon');
      const moon = document.querySelector('.moon-icon');
      if (sun && moon) {
        sun.classList.toggle('hidden', theme === 'dark');
        moon.classList.toggle('hidden', theme !== 'dark');
      }
    }

    openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.remove('hidden');
    }

    closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) modal.classList.add('hidden');
    }

    showToast(message, type = 'info') {
      const toastContainer = document.getElementById('toastContainer');
      if (!toastContainer) return;
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.textContent = message;
      toastContainer.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(40px)';
        setTimeout(() => toast.remove(), 300);
      }, 2600);
    }

    saveData() {
      StorageEngine.save(this.data);
    }

    saveDataDebounced() {
      if (this._saveTimeout) clearTimeout(this._saveTimeout);
      this._saveTimeout = setTimeout(() => this.saveData(), 400);
    }

    extractTags(text) {
      const matches = text.match(/#([\w-]+)/g);
      if (!matches) return [];
      return Array.from(new Set(matches.map(m => m.substring(1))));
    }

    getBoardName(boardId) {
      const b = this.data.boards.find(item => item.id === boardId);
      return b ? b.name : 'Workspace';
    }

    formatDate(timestamp) {
      const d = new Date(timestamp);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }

    escapeHTML(str) {
      return (str || '').replace(/[&<>"']/g, (m) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
      })[m]);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.app = new StickyCraftApp();
  });

})();
