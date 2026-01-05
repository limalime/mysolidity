import plugin from "../plugin.json";
import { format } from "./formatter";

const { editorManager } = acode.require("editorManager");
const aceModes = acode.require("aceModes");
const commands = acode.require("commands");

class MySolidity {
  async init(baseUrl, $page) {
    this.baseUrl = baseUrl;
    this.$page = $page;

    this.registerAceModules();
    aceModes.addMode("solidity", ["sol"], "Solidity");

    this.setupFileListener();
    this.addFormatCommand();

    console.log("MySolidity initialized successfully");
  }

  registerAceModules() {
    ace.config.setModuleUrl("ace/mode/solidity", `${this.baseUrl}mode-solidity.js`);
    ace.config.setModuleUrl(
      "ace/mode/solidity_highlight_rules",
      `${this.baseUrl}highlight_rules.js`
    );
  }

  isSolidityFile(filename) {
    return [
      /\.sol$/i,
      /\.t\.sol$/i,
      /\.s\.sol$/i,
      /\.test\.sol$/i,
      /\.script\.sol$/i,
    ].some((re) => re.test(filename));
  }

  setupFileListener() {
    editorManager.on("file-loaded", (file) => {
      const filename = file?.name || file?.filename || "";
      if (!this.isSolidityFile(filename)) return;

      const session = editorManager.editor.session;
      session.setMode("ace/mode/solidity");

      session.setTabSize(4);
      session.setUseSoftTabs(true);
      editorManager.editor.setOption("highlightActiveLine", true);
      editorManager.editor.setOption("enableBasicAutocompletion", true);
    });
  }

  addFormatCommand() {
    commands.add("solidity:format", {
      name: "Format Solidity Code",
      description: "Format the current Solidity file",
      exec: () => {
        try {
          const session = editorManager.editor.session;
          const code = session.getValue();
          const formatted = format(code);

          const cursorPos = editorManager.editor.getCursorPosition();
          session.setValue(formatted);
          editorManager.editor.moveCursorToPosition(cursorPos);

          acode.toast("Code formatted successfully");
        } catch (e) {
          console.error(e);
          acode.alert("Error", "Failed to format code: " + e.message);
        }
      },
    });
  }

  destroy() {
    aceModes.removeMode("solidity");
  }
}

if (window.acode) {
  const mySolidity = new MySolidity();

  acode.setPluginInit(plugin.id, async (baseUrl, $page) => {
    await mySolidity.init(baseUrl, $page);
  });

  acode.setPluginUnmount(plugin.id, () => {
    mySolidity.destroy();
  });
}