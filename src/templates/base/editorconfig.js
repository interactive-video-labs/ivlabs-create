export function getEditorconfigFile({ backend = 'none' } = {}) {
  const sections = [
    'root = true',
    '',
    '[*]',
    'charset = utf-8',
    'end_of_line = lf',
    'insert_final_newline = true',
    'trim_trailing_whitespace = true',
    'indent_style = space',
    'indent_size = 2',
    '',
    '[*.{json,md,yml,yaml}]',
    'indent_size = 2',
  ];

  if (backend !== 'none') {
    sections.push('', '[*.py]', 'indent_size = 4');
  }

  return `${sections.join('\n')}\n`;
}