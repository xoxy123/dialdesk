// A Home Screen launch opens the same protected dashboard as the Mac shortcut.
// Use the fixed link only. Never accept a destination from the URL.
const standalone = window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches
if (standalone || new URLSearchParams(location.search).get('launch') === '1') {
  document.querySelector('aside').hidden = true
  window.location.replace(document.getElementById('open').href)
}
