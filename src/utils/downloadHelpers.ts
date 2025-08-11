// Modular download helper functions

export function downloadText(text: string, filename: string = 'generated-text.txt'): void {
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCode(code: string): void {
  const extension = detectCodeExtension(code);
  const filename = `generated-code${extension}`;
  
  const blob = new Blob([code], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadImage(imageUrl: string, filename: string = 'generated-image.png'): void {
  const link = document.createElement('a');
  link.href = imageUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function detectCodeExtension(code: string): string {
  const lowerCode = code.toLowerCase();
  
  if (lowerCode.includes('<html') || lowerCode.includes('<!doctype')) {
    return '.html';
  }
  if (lowerCode.includes('def ') || lowerCode.includes('import ') || lowerCode.includes('from ')) {
    return '.py';
  }
  if (lowerCode.includes('function') || lowerCode.includes('const ') || lowerCode.includes('let ')) {
    return '.js';
  }
  if (lowerCode.includes('class ') && lowerCode.includes('public ')) {
    return '.java';
  }
  if (lowerCode.includes('#include') || lowerCode.includes('int main')) {
    return '.cpp';
  }
  if (lowerCode.includes('interface ') || lowerCode.includes('type ')) {
    return '.ts';
  }
  
  return '.txt';
}

export function previewHTML(code: string): void {
  const newWindow = window.open('', '_blank');
  if (newWindow) {
    newWindow.document.write(code);
    newWindow.document.close();
  }
}