import * as prettier from 'prettier';

export async function formatHTML(
  html: string,
): Promise<string> {

  try {
    const formatted = await prettier.format(html, {
      parser: 'html',
      printWidth: 500,
      tabWidth: 2,
      useTabs: false,
      htmlWhitespaceSensitivity: 'css',
      bracketSameLine: true,
      singleAttributePerLine: false,
      endOfLine: 'lf',
      objectWrap: 'collapse'
    });

    return formatted;
  } catch (error) {
    console.error('Error formatting HTML: ', error);
    return html;
  }
}
