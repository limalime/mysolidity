define(function(require, exports, module) {
  "use strict";

  var oop = require("ace/lib/oop");
  var TextHighlightRules = require("ace/mode/text_highlight_rules").TextHighlightRules;

  var HighlightRules = function() {
    var keywords = (
      "pragma|import|contract|library|interface|is|" +
      "constructor|function|modifier|event|enum|struct|" +
      "mapping|return|returns|" +
      "public|private|internal|external|pure|view|payable|" +
      "memory|storage|calldata|" +
      "if|else|for|while|do|break|continue|" +
      "throw|assert|require|revert|" +
      "emit|new|delete|" +
      "try|catch|" +
      "abstract|virtual|override|" +
      "constant|immutable|" +
      "indexed|anonymous|" +
      "assembly|unchecked|" +
      "using|type"
    );

    var types = (
      "address|bool|string|bytes|byte|" +
      "int|int8|int16|int24|int32|int40|int48|int56|int64|" +
      "int72|int80|int88|int96|int104|int112|int120|int128|" +
      "int136|int144|int152|int160|int168|int176|int184|int192|" +
      "int200|int208|int216|int224|int232|int240|int248|int256|" +
      "uint|uint8|uint16|uint24|uint32|uint40|uint48|uint56|uint64|" +
      "uint72|uint80|uint88|uint96|uint104|uint112|uint120|uint128|" +
      "uint136|uint144|uint152|uint160|uint168|uint176|uint184|uint192|" +
      "uint200|uint208|uint216|uint224|uint232|uint240|uint248|uint256|" +
      "bytes1|bytes2|bytes3|bytes4|bytes5|bytes6|bytes7|bytes8|" +
      "bytes9|bytes10|bytes11|bytes12|bytes13|bytes14|bytes15|bytes16|" +
      "bytes17|bytes18|bytes19|bytes20|bytes21|bytes22|bytes23|bytes24|" +
      "bytes25|bytes26|bytes27|bytes28|bytes29|bytes30|bytes31|bytes32|" +
      "fixed|ufixed"
    );

    var constants = (
      "true|false|null|" +
      "this|super|" +
      "block|msg|tx|gasleft|" +
      "now|abi|" +
      "wei|kwei|mwei|gwei|szabo|finney|ether|kether|mether|gether|tether|seconds|minutes|hours|days|weeks"
    );

    var builtinFunctions = (
      "keccak256|sha256|ripemd160|ecrecover|" +
      "addmod|mulmod|" +
      "selfdestruct|suicide|" +
      "send|transfer|call|delegatecall|staticcall|" +
      "encode|encodePacked|encodeWithSelector|encodeWithSignature|" +
      "decode"
    );

    var keywordMapper = this.createKeywordMapper({
      "keyword": keywords,
      "storage.type": types,
      "constant.language": constants,
      "support.function": builtinFunctions
    }, "identifier");

    this.$rules = {
      "start": [
        {
          token: "comment.line.double-slash",
          regex: "\\/\\/.*$"
        },
        {
          token: "comment.block.documentation",
          regex: "\\/\\*\\*",
          next: "doc_comment"
        },
        {
          token: "comment.block",
          regex: "\\/\\*",
          next: "comment"
        },
        {
          token: "comment.doc.tag",
          regex: "@(title|author|notice|dev|param|return|inheritdoc|custom)\\b"
        },
        {
          token: "string.quoted.double",
          regex: '"',
          next: "string_double"
        },
        {
          token: "string.quoted.single",
          regex: "'",
          next: "string_single"
        },
        {
          token: "string.hex",
          regex: "hex'[0-9a-fA-F]*'|hex\"[0-9a-fA-F]*\""
        },
        {
          token: "constant.numeric.hex",
          regex: "0[xX][0-9a-fA-F]+\\b"
        },
        {
          token: "constant.numeric.decimal",
          regex: "\\b\\d+(\\.\\d+)?([eE][+-]?\\d+)?\\b"
        },
        {
          token: ["keyword", "text", "string"],
          regex: "(pragma)(\\s+)(solidity|abicoder|experimental)\\b"
        },
        {
          token: "constant.numeric.version",
          regex: "\\^?\\d+\\.\\d+\\.\\d+"
        },
        {
          token: "string.import",
          regex: 'import\\s+(?:"[^"]*"|\'[^\']*)\'',
          next: "start"
        },
        {
          token: "storage.modifier",
          regex: "\\b(public|private|internal|external|pure|view|payable|constant|immutable)\\b"
        },
        {
          token: "storage.location",
          regex: "\\b(memory|storage|calldata)\\b"
        },
        {
          token: "variable.language",
          regex: "\\b(msg\\.sender|msg\\.value|msg\\.data|msg\\.sig|block\\.number|block\\.timestamp|block\\.difficulty|block\\.gaslimit|tx\\.origin|tx\\.gasprice)\\b"
        },
        {
          token: keywordMapper,
          regex: "[a-zA-Z_$][a-zA-Z0-9_$]*\\b"
        },
        {
          token: "keyword.operator",
          regex: "\\+\\+|--|\\+=|-=|\\*=|\\/=|%=|&=|\\|=|\\^=|<<=|>>=|" +
                 "&&|\\|\\||!|~|\\^|&|\\||<<|>>|" +
                 "===|!==|==|!=|<=|>=|<|>|" +
                 "\\+|-|\\*|\\/|%|\\*\\*|="
        },
        {
          token: "punctuation",
          regex: "[{}()\\[\\];,.]"
        },
        {
          token: "text",
          regex: "\\s+"
        }
      ],

      "comment": [
        {
          token: "comment.block",
          regex: "\\*\\/",
          next: "start"
        },
        {
          defaultToken: "comment.block"
        }
      ],

      "doc_comment": [
        {
          token: "comment.block.documentation",
          regex: "\\*\\/",
          next: "start"
        },
        {
          token: "comment.doc.tag",
          regex: "@(title|author|notice|dev|param|return|inheritdoc|custom)\\b"
        },
        {
          defaultToken: "comment.block.documentation"
        }
      ],

      "string_double": [
        {
          token: "string.quoted.double",
          regex: '"|$',
          next: "start"
        },
        {
          token: "constant.character.escape",
          regex: "\\\\[nrtbf\\\\/\"\\']|\\\\u[0-9a-fA-F]{4}"
        },
        {
          defaultToken: "string.quoted.double"
        }
      ],

      "string_single": [
        {
          token: "string.quoted.single",
          regex: "'|$",
          next: "start"
        },
        {
          token: "constant.character.escape",
          regex: "\\\\[nrtbf\\\\/\"\\']|\\\\u[0-9a-fA-F]{4}"
        },
        {
          defaultToken: "string.quoted.single"
        }
      ]
    };

    this.normalizeRules();
  };

  oop.inherits(HighlightRules, TextHighlightRules);
  exports.HighlightRules = HighlightRules;
});