import { useState, useEffect } from 'react'
import { Button } from "./components/ui/button"
import { Card, CardContent } from "./components/ui/card"
import { Input } from "./components/ui/input"
import { Textarea } from "./components/ui/textarea"
import { Mic, Volume2, Send, Loader2, AlarmClock } from "lucide-react"

export default function ReaderApp() {
  const [text, setText] = useState("Hello, I am an elephant.")
  const [recording, setRecording] = useState(false)
  const [feedback, setFeedback] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [taskList, setTaskList] = useState([
    "Hello, I am an elephant.",
    "Where is the library?",
    "Let's read a book.",
    "This is your review task.",
    "Repeat what you learned yesterday."
  ])
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0)
  const [recordings, setRecordings] = useState([])
  const [score, setScore] = useState(null)
  const [reminderShown, setReminderShown] = useState(false)

  useEffect(() => {
    setText(taskList[currentTaskIndex])
    const reminderTimer = setTimeout(() => {
      setReminderShown(true)
    }, 5000)
    return () => clearTimeout(reminderTimer)
  }, [currentTaskIndex])

  const handleRecord = () => {
    setRecording(true)
    setIsLoading(true)
    setTimeout(() => {
      setRecording(false)
      const simulatedScore = Math.floor(Math.random() * 40) + 60
      setScore(simulatedScore)
      setFeedback(simulatedScore >= 85 ? "🎉 Excellent pronunciation!" : "📝 Try to improve your intonation.")
      setRecordings(prev => [...prev, { sentence: text, score: simulatedScore }])
      setIsLoading(false)
    }, 3000)
  }

  const handleNextTask = () => {
    if (currentTaskIndex < taskList.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1)
      setFeedback("")
      setScore(null)
      setReminderShown(false)
    }
  }

  return (
    <div className="min-h-screen p-4 grid gap-6 bg-gray-50">
      <h1 className="text-2xl font-bold text-center">AI 英语伴读小程序</h1>

      <Card>
        <CardContent className="grid gap-4 py-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium">📖 今日跟读：</span>
            <Button variant="ghost" size="sm"><Volume2 className="w-4 h-4 mr-1" /> 播放原音</Button>
          </div>

          <Textarea value={text} onChange={e => setText(e.target.value)} rows={2} />

          <Button onClick={handleRecord} disabled={recording || isLoading}>
            {recording || isLoading ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />录音中...</> : <><Mic className="w-4 h-4 mr-2" />开始录音</>}
          </Button>

          {score !== null && (
            <div className="p-3 bg-blue-50 border rounded text-sm text-blue-800">
              本次评分：{score} 分
            </div>
          )}

          {feedback && (
            <div className="p-3 bg-green-50 border rounded text-sm text-green-700">
              AI反馈：{feedback}
            </div>
          )}

          {reminderShown && (
            <div className="p-3 bg-yellow-50 border rounded text-sm text-yellow-800 flex items-center gap-2">
              <AlarmClock className="w-4 h-4" /> 抗遗忘提醒：你有一条前日任务待复习！点击“下一条任务”复习它。
            </div>
          )}

          <Button onClick={handleNextTask} variant="secondary" className="w-fit">下一条任务</Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-4">
          <h2 className="font-semibold mb-2">📊 我的打卡记录</h2>
          {recordings.length === 0 ? (
            <p className="text-gray-500 text-sm">还没有任何记录</p>
          ) : (
            <ul className="text-sm text-gray-700 list-disc pl-4 space-y-1">
              {recordings.map((r, i) => (
                <li key={i}>✅ “{r.sentence}” — 评分：{r.score} 分</li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <div className="text-center">
        <Button variant="outline" className="gap-2"><Send className="w-4 h-4" /> 分享我的本周进度</Button>
      </div>
    </div>
  )
}
