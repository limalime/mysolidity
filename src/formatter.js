export function format(code) {
  try {
    let formatted = code;
    
    formatted = formatted.replace(/\r\n/g, '\n');
    
    formatted = formatted.replace(/pragma\s+solidity\s+([^;]+);/g, 
      'pragma solidity $1;');
    
    formatted = formatted.replace(/import\s+"([^"]+)";/g, 
      'import "$1";');
    
    formatted = formatted.replace(/([^\s=<>!])([=<>!]=)([^\s=])/g, '$1 $2 $3');
    formatted = formatted.replace(/([^\s=])=([^=\s])/g, '$1 = $2');
    
    formatted = formatted.replace(/function\s+([a-zA-Z0-9_]+)\s*\(/g, 
      'function $1(');
    
    formatted = formatted.replace(/,([^\s])/g, ', $1');
    
    formatted = formatted.replace(/\b(if|for|while)\(/g, '$1 (');
    
    formatted = formatted.replace(/\{\s*\n\s*\n/g, '{\n');
    formatted = formatted.replace(/\n\s*\n\s*\}/g, '\n}');
    
    formatted = formatIndentation(formatted);
    
    return formatted;
  } catch (error) {
    console.error('Formatting error:', error);
    return code;
  }
}

function formatIndentation(code) {
  const lines = code.split('\n');
  let indentLevel = 0;
  const indentSize = 4;
  const result = [];
  
  for (let line of lines) {
    const trimmed = line.trim();
    
    // Decrease indent before closing braces
    if (trimmed.startsWith('}')) {
      indentLevel = Math.max(0, indentLevel - 1);
    }
    
    // Add indentation
    if (trimmed) {
      result.push(' '.repeat(indentLevel * indentSize) + trimmed);
    } else {
      result.push('');
    }
    
    // Increase indent after opening braces
    if (trimmed.endsWith('{')) {
      indentLevel++;
    }
    
    // Decrease indent after closing braces (for next line)
    if (trimmed.startsWith('}') && trimmed.endsWith('{')) {
      // If line has both } and {, maintain level
      indentLevel++;
    }
  }
  
  return result.join('\n');
}

window.formatter = { format };