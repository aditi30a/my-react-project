/**
 * proxy-server.js
 * 
 * Optional Express proxy to keep your Claude API key server-side.
 * Run alongside your Vite dev server:
 *   node proxy-server.js
 * 
 * Then change the fetch URL in useClaudeAPI.js to:
 *   http://localhost:3001/api/flags
 */

const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json({ limit: '10mb' }))

const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY || 'your-api-key-here'

app.post('/api/flags', async (req, res) => {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify(req.body),
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json(data)
    }

    res.json(data)
  } catch (err) {
    res.status(500).json({ error: { message: err.message } })
  }
})

app.listen(3001, () => {
  console.log('🚩 Red Flag Proxy running on http://localhost:3001')
})

// To use this server:
// npm install express cors
// CLAUDE_API_KEY=sk-ant-... node proxy-server.js
