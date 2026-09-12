#!/usr/bin/env bash
#
# Ambiente di sviluppo senza logout: avvia un GNOME Shell "annidato" dentro una
# finestra, in una sessione D-Bus separata. L'estensione viene caricata da zero,
# quindi le modifiche a extension.js/defaults.js sono immediate senza uscire
# dalla sessione Wayland. dconf è condiviso: valgono provider, chiavi e modello
# della sessione principale.
#
#   ./dev-nested.sh        avvia la shell annidata (Ctrl+C per uscire)
#   ./dev-nested.sh logs   segue solo le righe di log dell'estensione
#
set -euo pipefail

UUID="dictate@opencode.local"
EXT_DIR="$(cd "$(dirname "$0")" && pwd)"
LOG_FILE="${DICTATE_NESTED_LOG:-/tmp/dictate-nested-shell.log}"

cd "$EXT_DIR"

case "${1:-run}" in
  logs)
    if [ ! -f "$LOG_FILE" ]; then
      echo "Nessun log in $LOG_FILE: avvia prima ./$0" >&2
      exit 1
    fi
    echo ">> seguo le righe dell'estensione su $LOG_FILE (Ctrl+C per uscire)"
    exec tail -n +1 -f "$LOG_FILE" | grep --line-buffered -E '\[Dictate\]|dictate@|JS ERROR'
    ;;
  run) : ;;
  *)
    echo "uso: $0 [run|logs]" >&2
    exit 1
    ;;
esac

if [ -z "${WAYLAND_DISPLAY:-}" ]; then
  echo "ERRORE: WAYLAND_DISPLAY non impostato: lancia lo script dall'interno della sessione Wayland" >&2
  exit 1
fi

# Ricompila lo schema se il sorgente XML è più recente del binario
if [ schemas/org.gnome.shell.extensions.dictate.gschema.xml -nt schemas/gschemas.compiled ]; then
  echo ">> ricompilo lo schema GSettings"
  glib-compile-schemas schemas
fi

# dconf è condiviso con la sessione principale: se l'estensione è disabilitata
# lì, lo è anche nella shell annidata
if ! gsettings get org.gnome.shell enabled-extensions 2>/dev/null | grep -q "$UUID"; then
  echo ">> NOTA: '$UUID' non risulta abilitato; dalla sessione principale esegui:"
  echo "         gnome-extensions enable $UUID"
fi

echo ">> avvio shell annidata — log completo: $LOG_FILE"
echo ">> in un altro terminale: ./$0 logs"
export GJS_DEBUG_OUTPUT=stderr
export GJS_DEBUG_TOPICS='JS ERROR:JS LOG'

status=0
# dbus-run-session crea un bus di sessione isolato: gnome-shell --wayland senza
# --display-server gira annidato, come client del compositore principale
dbus-run-session -- gnome-shell --wayland 2>&1 | tee "$LOG_FILE" || status=$?
echo ">> shell annidata terminata (exit $status)"
