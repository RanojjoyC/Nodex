import { useState } from 'react'
import { useStudy } from '../context/StudyContext'
import { askAI } from '../services/aiService'
import { toast } from 'react-toastify'
import { Sparkles, Loader2 } from 'lucide-react'

const TOOLS = [
  { id: 'summary',   label: 'Summary',    prompt: (t) => `Give a clear, concise summary of "${t}" for a student. Use bullet points.` },
  { id: 'questions', label: 'Practice Qs',prompt: (t) => `Generate 5 practice questions on "${t}" with brief answers.` },
  { id: 'flashcard', label: 'Flashcards', prompt: (t) => `Create 5 flashcards (Q & A format) on "${t}".` },
]

export default function AITools() {
  const { topics, subjects } = useStudy()

  const [tool,     setTool]     = useState('summary')
  const [topicId,  setTopicId]  = useState('')
  const [custom,   setCustom]   = useState('')   // manual topic input
  const [response, setResponse] = useState('')
  const [loading,  setLoading]  = useState(false)

  async function handleGenerate() {
    const selectedTopic = topics.find(t => t.id === topicId)
    const topicName = selectedTopic ? selectedTopic.name : custom.trim()

    if (!topicName) {
      toast.error('Please select a topic or type one.')
      return
    }

    const activeTool = TOOLS.find(t => t.id === tool)
    const prompt     = activeTool.prompt(topicName)

    setLoading(true)
    setResponse('')

    try {
      const result = await askAI(prompt)
      setResponse(result)
    } catch (err) {
      toast.error('AI request failed. Check your API key in .env')
      setResponse('Error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 py-4">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles size={22} className="text-violet-400" /> AI Study Tools
        </h1>
        <p className="text-gray-400 text-sm">Generate summaries, questions, and flashcards with AI</p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
        {/* Tool selector */}
        <div className="flex gap-2">
          {TOOLS.map(t => (
            <button key={t.id} onClick={() => setTool(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${tool === t.id ? 'bg-violet-600 text-white' : 'bg-gray-800 text-gray-300 hover:text-white'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Topic selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <select className="input" value={topicId} onChange={e => { setTopicId(e.target.value); setCustom('') }}>
            <option value="">Pick a topic from your list</option>
            {subjects.map(s => (
              <optgroup key={s.id} label={s.name}>
                {topics.filter(t => t.subjectId === s.id).map(t =>
                  <option key={t.id} value={t.id}>{t.name}</option>
                )}
              </optgroup>
            ))}
          </select>
          <input className="input" placeholder="Or type any topic manually..."
            value={custom}
            onChange={e => { setCustom(e.target.value); setTopicId('') }} />
        </div>

        <button onClick={handleGenerate} disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2">
          {loading ? <><Loader2 size={16} className="animate-spin" /> Generating...</> : <><Sparkles size={16} /> Generate</>}
        </button>
      </div>

      {/* AI Response */}
      {response && (
        <div className="bg-gray-900 border border-violet-800/40 rounded-xl p-5">
          <p className="text-xs text-violet-400 font-semibold mb-3 uppercase tracking-wider">AI Response</p>
          <pre className="text-sm text-gray-200 whitespace-pre-wrap font-sans leading-relaxed">
            {response}
          </pre>
        </div>
      )}
    </div>
  )
}