import { useRef, useState } from 'react'
import { useTranslation } from 'src/translations'

type Task = {
  id: number
  name: string
}

export default function TodoPage() {
  const { t } = useTranslation()
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputTask, setInputTask] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const [editID, setEditID] = useState<number | ''>('')

  return (
    <div style={{ flexDirection: 'row' }}>
      {tasks.map((item) => (
        <div
          key={item.id}
          style={{
            backgroundColor: 'rgb(220, 234, 212)',
            flexDirection: 'row',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <h1>{item.name}</h1>
          <button
            onClick={() => {
              const filtered = tasks.filter((it) => item.id !== it.id)
              setTasks(filtered)
            }}
            style={{ height: 20, width: 80, borderRadius: 4, marginLeft: 12 }}
          >
            {t('delete')}
          </button>
          <button
            onClick={() => {
              inputRef.current?.focus()
              setInputTask(item.name)
              setEditID(item.id)
            }}
            style={{ height: 20, width: 80, borderRadius: 4, marginLeft: 12 }}
          >
            {t('edit')}
          </button>
        </div>
      ))}
      <input
        ref={inputRef}
        value={inputTask}
        onChange={(e) => setInputTask(e.target.value)}
        style={{
          backgroundColor: 'rgb(238, 227, 227)',
          borderRadius: 6,
          padding: 6,
          borderWidth: 0.2,
          marginRight: 8,
        }}
        type="text"
        placeholder={t('enterTaskName')}
      />
      <button
        onClick={() => {
          if (editID) {
            const updated = tasks.map((it) =>
              it.id === editID ? { ...it, name: inputTask } : it,
            )
            setTasks(updated)
            setInputTask('')
            setEditID('')
          } else {
            const newTask: Task = {
              id: Date.now(),
              name: inputTask,
            }
            setTasks([...tasks, newTask])
            setInputTask('')
            setEditID('')
          }
        }}
        style={{
          backgroundColor: 'rgb(159, 193, 205)',
          borderRadius: 6,
          padding: 6,
          borderWidth: 0.2,
          marginRight: 8,
        }}
      >
        {editID ? t('update') : t('submit')}
      </button>
    </div>
  )
}
