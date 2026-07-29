// Support.js - Sistema di rendering minimale per Aureo
(function() {
  class DataContext {
    constructor(root, app) {
      this.root = root;
      this.app = app;
      this.render();
    }

    render() {
      this.processNode(this.root);
    }

    processNode(node) {
      if (node.nodeType !== 1) return; // Non è elemento

      // Processa sc-if
      this.processSCIf(node);
      
      // Processa binding {{ }}
      this.processBindings(node);
      
      // Processa event listeners
      this.processEvents(node);
      
      // Ricorsione figli
      Array.from(node.childNodes).forEach(child => this.processNode(child));
    }

    processSCIf(node) {
      if (node.tagName !== 'SC-IF') return;
      
      const value = node.getAttribute('value');
      const match = value.match(/\{\{\s*(\w+)\s*\}\}/);
      if (!match) return;
      
      const key = match[1];
      const data = this.app.state[key];
      const show = data === true || data === 1 || (typeof data === 'string' && data.length > 0);
      
      if (!show) {
        node.style.display = 'none';
      } else {
        node.style.display = '';
      }
    }

    processBindings(node) {
      if (node.nodeType === 3) { // Text node
        const text = node.textContent;
        const newText = text.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
          const val = this.app.state[key];
          return val !== undefined ? val : match;
        });
        if (newText !== text) {
          node.textContent = newText;
        }
        return;
      }

      // Attributi
      if (node.attributes) {
        Array.from(node.attributes).forEach(attr => {
          const value = attr.value;
          if (value.includes('{{')) {
            const newValue = value.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
              const val = this.app.state[key];
              return val !== undefined ? val : match;
            });
            attr.value = newValue;
          }
        });
      }
    }

    processEvents(node) {
      if (!node.attributes) return;
      
      Array.from(node.attributes).forEach(attr => {
        if (attr.name.startsWith('on')) {
          const eventName = attr.name.substring(2).toLowerCase();
          const match = attr.value.match(/\{\{\s*(\w+)\s*\}\}/);
          if (match) {
            const fnName = match[1];
            const fn = this.app.state[fnName];
            if (typeof fn === 'function') {
              node.addEventListener(eventName, fn);
            }
          }
        }
      });
    }

    update() {
      this.render();
    }
  }

  // Definisce custom element x-dc
  customElements.define('x-dc', class extends HTMLElement {
    connectedCallback() {
      // Aspetta che lo script della app sia caricato
      setTimeout(() => {
        if (window.currentApp) {
          this.context = new DataContext(this, window.currentApp);
          // Re-render quando state cambia
          const originalSetState = window.currentApp.setState;
          window.currentApp.setState = function(updates) {
            originalSetState.call(this, updates);
            if (this.context) this.context.update();
          }.bind(window.currentApp);
          window.currentApp.context = this.context;
        }
      }, 100);
    }
  });

  // Utility
  window.scIf = (condition) => condition;
  window.eur = (n) => `€${n.toFixed(2)}`;
})();
