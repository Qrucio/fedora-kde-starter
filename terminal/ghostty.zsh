# Interactive shell profile for Ghostty
[[ -o interactive ]] || return 0
[[ -n ${GHOSTTY_RESOURCES_DIR:-} || ${TERM_PROGRAM:-} == ghostty || $TERM == xterm-ghostty ]] || return 0
typeset -U path
path=("$HOME/.local/bin" "$HOME/bin" $path)
export LS_COLORS="${LS_COLORS:+${LS_COLORS}:}mi=01;30;41:su=30;41:ow=01;34:st=30;44"
# History
HISTFILE=~/.zsh_history
HISTSIZE=50000
SAVEHIST=50000
setopt SHARE_HISTORY HIST_IGNORE_DUPS HIST_IGNORE_SPACE

# Emacs line-editing & standard terminal keys (Home/End/Delete/Ctrl+Arrows)
bindkey -e
bindkey '^[[H'  beginning-of-line
bindkey '^[[F'  end-of-line
bindkey '^[OH'  beginning-of-line
bindkey '^[OF'  end-of-line
bindkey '^[[3~' delete-char
bindkey '^[[1;5C' forward-word
bindkey '^[[1;5D' backward-word

# Prefix-aware Up/Down history recall (Atuin handles Ctrl+R)
autoload -Uz up-line-or-beginning-search down-line-or-beginning-search
zle -N up-line-or-beginning-search
zle -N down-line-or-beginning-search
bindkey '^[[A' up-line-or-beginning-search
bindkey '^[OA' up-line-or-beginning-search
bindkey '^[[B' down-line-or-beginning-search
bindkey '^[OB' down-line-or-beginning-search

# Cache directory for completion stamp and static tool init scripts
_zsh_cache_dir="${XDG_CACHE_HOME:-$HOME/.cache}/zsh"
[[ -d "$_zsh_cache_dir" ]] || mkdir -p "$_zsh_cache_dir"

# Completion (check/rebuild dump at most once every 24h)
zmodload zsh/datetime
zmodload -F zsh/stat b:zstat
autoload -Uz compinit
_zcomp_stamp="$_zsh_cache_dir/compdump.stamp"
if [[ -f ~/.zcompdump && -f "$_zcomp_stamp" ]] && zstat -H _zcd "$_zcomp_stamp" && (( EPOCHSECONDS - _zcd[mtime] < 86400 )) && [[ ! /usr/share/zsh/site-functions -nt "$_zcomp_stamp" ]]; then
    compinit -C
else
    compinit
    printf '' >| "$_zcomp_stamp"
fi
unset _zcd _zcomp_stamp
zstyle ':completion:*' menu select
zstyle ':completion:*' matcher-list 'm:{a-zA-Z}={A-Za-z}'

_cache_init() {
    local name="$1" bin="$2"; shift 2
    local cache="$_zsh_cache_dir/${name}.zsh"
    local bin_path="${commands[$bin]:-}"
    [[ -n "$bin_path" ]] || return 1
    if [[ ! -s "$cache" || "$bin_path" -nt "$cache" || ~/.zshrc -nt "$cache" ]]; then
        local tmp="${cache}.$$"
        if "$@" >| "$tmp" && [[ -s "$tmp" ]]; then
            mv -f "$tmp" "$cache"
        else
            rm -f "$tmp"
            return 1
        fi
    fi
    source "$cache"
}

# fzf, zoxide, atuin
_cache_init fzf fzf fzf --zsh
_cache_init zoxide zoxide zoxide init zsh
_cache_init atuin atuin atuin init zsh --disable-up-arrow

# Interactive ls fuzzy-jumper (falls back to normal ls when flags or non-dir paths are passed)
unalias ls 2>/dev/null || true
function ls {
    if [[ ! -t 1 || $# -gt 1 || "$1" == -* || -z "${commands[fzf]}" ]]; then
        command ls --color=auto "$@"
        return
    fi
    local target="${1:-.}"
    if [[ ! -d "$target" ]]; then
        command ls --color=auto "$@"
        return
    fi
    local selection
    selection=$(command ls -Ap --group-directories-first --color=always "$target" | fzf --ansi --height 40% --layout=reverse --border) || return 0
    selection="${selection%/}"
    [[ -z "$selection" ]] && return 0
    local full_path
    if [[ "$target" == "." ]]; then
        full_path="$selection"
    else
        full_path="${target%/}/$selection"
    fi
    local dest
    if [[ -d "$full_path" ]]; then
        dest="$full_path"
    else
        dest="$(dirname "$full_path")"
    fi
    builtin cd -- "$dest" && printf '\e[36mNavigated to: %s\e[0m\n' "$PWD"
}

# Inline autosuggestions (Right/End to accept)
source /usr/share/zsh-autosuggestions/zsh-autosuggestions.zsh
ZSH_AUTOSUGGEST_HIGHLIGHT_STYLE='fg=242'

# Starship prompt
_cache_init starship starship starship init zsh
unset _zsh_cache_dir
unfunction _cache_init

# Syntax highlighting (keep near end of .zshrc)
source /usr/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh

# Startup banner (skip inside tmux splits)
[[ -t 1 && -z "$TMUX" ]] && command -v fastfetch >/dev/null && fastfetch
