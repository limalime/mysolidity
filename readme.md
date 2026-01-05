# MySolidity

<img src="https://raw.githubusercontent.com/limalime/mysolidity/refs/heads/main/mysolidity.png" alt="MySolidity" widht="100" height="100" />

![GitHub Repo stars](https://img.shields.io/github/stars/limalime/mysolidity?style=social)
[![BuyMeACoffee](https://raw.githubusercontent.com/pachadotdev/buymeacoffee-badges/main/bmc-blue.svg)](https://www.buymeacoffee.com/limalime)
![GitHub Release](https://img.shields.io/github/v/release/limalime/mysolidity?include_prereleases&display_name=release&style=social&logoColor=4A81BD&labelColor=4A81BD&color=4A81BD)


A comprehensive Solidity development plugin for Acode editor with modern features and support for Foundry projects.

## Features

### Syntax Highlighting

- Full Solidity Latest Version (0.8.30 ~ 0.8.33) syntax support
- Keywords, types, operators, and constants
- NatSpec documentation tags
- Proper comment highlighting
- Number formats (decimal, hex)
- String and hex string literals

### File Support

- Standard Solidity files (.sol)
- Foundry test files (.t.sol)
- Foundry script files (.s.sol)
- Alternative patterns (.test.sol, .script.sol)

### Code Features

- Auto-indentation
- Bracket matching
- Code folding
- C-style behavior (auto-closing brackets, quotes)
- Basic code formatting

### Formatting

- Auto-format command (Ctrl+Shift+P → "Format Solidity Code")
- Indentation normalization
- Spacing around operators
- Bracket formatting

## Installation

1. Download the plugin ZIP file
2. Open Acode
3. Go to Settings → Plugins
4. Install from ZIP or via plugin manager

## Usage

### Opening Solidity Files
Simply open any .sol file, and syntax highlighting will be applied automatically. This includes:
- `Contract.sol` - Regular contracts
- `MyContract.t.sol` - Foundry tests
- `Deploy.s.sol` - Foundry scripts

### Formatting Code
1. Open a Solidity file
2. Press Ctrl+Shift+P
3. Type & Select "Command Pallete"
4. Type "Format Solidity Code"
5. Press Enter

### Supported Syntax

#### Keywords
```solidity
pragma solidity ^0.8.33;

contract MyContract is ERC20 {
    function transfer(address to, uint256 amount) public returns (bool) {
        require(amount > 0, "Amount must be positive");
        emit Transfer(msg.sender, to, amount);
        return true;
    }
}
```

#### Types
- Address types: `address`, `address payable`
- Integers: `uint8` to `uint256`, `int8` to `int256`
- Fixed-size: `bytes1` to `bytes32`
- Dynamic: `string`, `bytes`
- Boolean: `bool`

#### Built-in Variables
- `msg.sender`, `msg.value`, `msg.data`
- `block.number`, `block.timestamp`
- `tx.origin`, `tx.gasprice`

## TODO

Future enhancements planned:
- [ ] Integration with Solidity compiler
- [ ] Real-time error detection
- [ ] Advanced linting
- [ ] Code completion suggestions
- [ ] Import path resolution
- [ ] Integration with Prettier for advanced formatting

## Contributing

[Contributions](https://github.com/limalime/mysolidity/issues) are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## License

See License [here](https://github.com/limalime/mysolidity/blob/main/LICENSE)

> [!NOTE]
> This repository is based on Ace Editor's syntax highlighting system and inspired by the original acode-solidity-highlighting plugin by [Zinda-Lukman](https://github.com/Zinda-Lukman/acode-solidity-highlighting.git).
