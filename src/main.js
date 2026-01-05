const plugin = require('../plugin.json');
const { editor, editorManager } = acode.require('editorManager');
const aceModes = acode.require('aceModes');

class MySolidity {
  async init() {
    try {
      await this.loadMode();
      
      aceModes.addMode(
        'solidity',
        ['sol'], 
        'Solidity'
      );

      this.registerFilePatterns();
      this.addFormatCommand();
      this.setupFileListener();
      
      console.log('MySolidity initialized successfully');
    } catch (error) {
      console.error('Failed to initialize MySolidity:', error);
      acode.alert('Error', 'Failed to initialize MySolidity: ' + error.message);
    }
  }

  async loadMode() {
    const baseUrl = this.baseUrl;
    
    await ace.config.loadModule(`${baseUrl}/highlight_rules.js`);
    
    await ace.config.loadModule(`${baseUrl}/mode-solidity.js`);
    
    window.solidityFormatter = await import(`${baseUrl}/formatter.js`);
  }

  registerFilePatterns() {
    // Override the file extension check to support Foundry patterns
    const originalIsMatch = editorManager.editor.session.$modeId;
    
    editorManager.on('file-loaded', (file) => {
      const filename = file.name || file.filename || '';
      
      if (this.isSolidityFile(filename)) {
        const session = editorManager.editor.session;
        session.setMode('ace/mode/solidity');
      }
    });
  }

  isSolidityFile(filename) {
    const solidityPatterns = [
      /\.sol$/i,           // Standard Solidity files
      /\.t\.sol$/i,       // Test files (Foundry)
      /\.s\.sol$/i,       // Script files (Foundry)
      /\.test\.sol$/i,    // Alternative test pattern
      /\.script\.sol$/i   // Alternative script pattern
    ];
    
    return solidityPatterns.some(pattern => pattern.test(filename));
  }

  addFormatCommand() {
    const commands = acode.require('commands');
    
    commands.add('solidity:format', {
      name: 'Format Solidity Code',
      description: 'Format the current Solidity file',
      exec: () => {
        this.formatCode();
      }
    });
  }

  setupFileListener() {
    editorManager.on('file-loaded', (file) => {
      const filename = file.name || file.filename || '';
      if (this.isSolidityFile(filename)) {
        this.applySettings();
      }
    });
  }

  applySettings() {
    const session = editorManager.editor.session;
    
    session.setTabSize(4);
    session.setUseSoftTabs(true);
    editorManager.editor.setOption('highlightActiveLine', true);
    editorManager.editor.setOption('enableBasicAutocompletion', true);
  }

  async formatCode() {
    try {
      const session = editorManager.editor.session;
      const code = session.getValue();
      
      const formatted = window.solidityFormatter.format(code);
      
      const cursorPos = editorManager.editor.getCursorPosition();
      session.setValue(formatted);
      editorManager.editor.moveCursorToPosition(cursorPos);
      
      acode.toast('Code formatted successfully');
    } catch (error) {
      console.error('Formatting error:', error);
      acode.alert('Error', 'Failed to format code: ' + error.message);
    }
  }

  async destroy() {
    aceModes.removeMode('solidity');
    console.log('MySolidity destroyed');
  }

  get baseUrl() {
    return this.$page.getAttribute('src').replace(/[^/]*$/, '');
  }
}

if (window.acode) {
  const mySolidity = new MySolidity();
  acode.setPluginInit(plugin.id, async (baseUrl, $page, options) => {
    if (!mySolidity.baseUrl) {
      mySolidity.$page = $page;
    }
    await mySolidity.init();
  });
  
  acode.setPluginUnmount(plugin.id, () => {
    mySolidity.destroy();
  });
}