let count = 0
export default async function handler(req, res) {
  if (req.method === 'POST') {
    count += 1
    res.status(200).json({ visits: count })
    return
  }
  res.status(200).json({ visits: count })
}
