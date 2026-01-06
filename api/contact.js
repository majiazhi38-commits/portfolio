export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' })
    return
  }
  const { name, email, message } = req.body || {}
  if (!name || !email || !message) {
    res.status(400).json({ error: '缺少必填字段' })
    return
  }
  res.status(200).json({ ok: true })
}
