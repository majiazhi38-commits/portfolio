const links = document.querySelectorAll('.nav-link')
const sections = ['hero','education','projects','skills','contact'].map(id => document.getElementById(id))
const themeToggle = document.getElementById('themeToggle')
const downloadCV = document.getElementById('downloadCV')
const contactForm = document.getElementById('contactForm')
const contactStatus = document.getElementById('contactStatus')
function setActive(id) {
  links.forEach(a => {
    const href = a.getAttribute('href')
    const target = href.includes('#') ? href.split('#')[1] : href.split('/').pop()
    const current = id || window.location.pathname.split('/').pop()
    a.classList.toggle('text-engineering', target === current)
    a.classList.toggle('font-semibold', target === current)
  })
}
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('reveal-visible')
      const id = e.target.id
      if (id) setActive(id)
    }
  })
}, { threshold: 0.3 })
sections.forEach(sec => {
  if (!sec) return
  observer.observe(sec)
})
themeToggle.addEventListener('click', () => {
  const html = document.documentElement
  const dark = html.classList.toggle('dark')
  themeToggle.textContent = dark ? '浅色' : '深色'
})
downloadCV.addEventListener('click', () => {
  const blob = new Blob([`Qihang Zhang\n机械工程 · FEA\n邮箱: example@example.com`], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'QihangZhang-CV.txt'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
})
contactForm.addEventListener('submit', async e => {
  e.preventDefault()
  const formData = new FormData(contactForm)
  const payload = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  }
  contactStatus.textContent = '提交中...'
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    if (res.ok) {
      contactStatus.textContent = '已提交成功'
      contactForm.reset()
    } else {
      contactStatus.textContent = data.error || '提交失败'
    }
  } catch (err) {
    contactStatus.textContent = '网络错误'
  }
})
links.forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href')
    const isSamePage = href.startsWith('#') || href.startsWith('./')
    if (document.startViewTransition && isSamePage) {
      e.preventDefault()
      document.startViewTransition(() => {
        window.location.href = href
      })
    }
  })
})
