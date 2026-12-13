const share = document.querySelector('#shareGame')
const label = share.querySelector('span')
const manual = document.querySelector('#shareAddress')
const address = new URL('./', location.href).href
let reset
share.addEventListener('click', async () => {
  clearTimeout(reset)
  try {
    await navigator.clipboard.writeText(address)
    manual.hidden = true
    label.textContent = 'Link copied'
    reset = setTimeout(() => { label.textContent = 'Copy link' }, 2500)
  } catch {
    manual.value = address
    manual.hidden = false
    manual.focus()
    manual.select()
    label.textContent = 'Select link'
  }
})
