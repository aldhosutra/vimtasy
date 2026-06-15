export function generateVimrc(options, level) {
  const safeTitle = level.title.replaceAll(" ", "\\ ");
  const lines = [
    "set nocompatible",
    "set encoding=utf-8",
    "set mouse=",
    "set noundofile noswapfile nobackup nowritebackup",
    "set number",
    "set laststatus=2",
    "set shortmess+=I",
    "set noshowmode",
    `set statusline=\\ Vimtasy\\ ${level.id}:\\ ${safeTitle}\\ \\ %m\\ %=\\ %l:%c`
  ];
  if (!options.allowArrows) {
    lines.push(
      'nnoremap <Up> :echo "Use k - hjkl only!"<CR>',
      'nnoremap <Down> :echo "Use j - hjkl only!"<CR>',
      'nnoremap <Left> :echo "Use h - hjkl only!"<CR>',
      'nnoremap <Right> :echo "Use l - hjkl only!"<CR>',
      "inoremap <Up> <Nop>",
      "inoremap <Down> <Nop>",
      "inoremap <Left> <Nop>",
      "inoremap <Right> <Nop>"
    );
  }
  if (level.vimrcExtra) lines.push(level.vimrcExtra);
  return `${lines.join("\n")}\n`;
}
