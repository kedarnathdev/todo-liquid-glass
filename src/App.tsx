import { useState, useEffect } from 'react'
import { 
  GlassButton, 
  GlassCard, 
  GlassTabs,
  GlassStyles
} from '@/components/liquid-glass'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import './index.css'

type Todo = {
  id: number
  text: string
  done: boolean
}

type Filter = 'all' | 'active' | 'done'

const AddIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const DeleteIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos-liquid-glass')
    return saved ? JSON.parse(saved) : []
  })
  const [inputValue, setInputValue] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    localStorage.setItem('todos-liquid-glass', JSON.stringify(todos))
  }, [todos])

  const addTodo = () => {
    const text = inputValue.trim()
    if (!text) return
    setTodos(prev => [{ id: Date.now(), text, done: false }, ...prev])
    setInputValue('')
  }

  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(prev => prev.filter(t => !t.done))
  }

  const filteredTodos = todos.filter(t => {
    if (filter === 'active') return !t.done
    if (filter === 'done') return t.done
    return true
  })

  const remaining = todos.filter(t => !t.done).length

  return (
    <div className="app-container">
      <GlassStyles />
      <GlassCard className="p-6 w-full max-w-md">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
            My Todos
          </h1>
          <p className="text-sm text-white/50 mt-1">
            {remaining} task{remaining !== 1 ? 's' : ''} remaining
          </p>
        </header>

        <div className="flex gap-3 mb-4">
          <GlassInput
            placeholder="Add a new task..."
            value={inputValue}
            onValueChange={setInputValue}
            className="flex-1"
          />
          <GlassButton 
            onClick={addTodo}
            icon={<AddIcon />}
            aria-label="Add task"
          />
        </div>

        <div className="mb-4">
          <GlassTabs
            aria-label="Filter tasks"
            value={filter}
            onValueChange={(v) => setFilter(v as Filter)}
            options={[
              { value: 'all', label: 'All' },
              { value: 'active', label: 'Active' },
              { value: 'done', label: 'Done' },
            ]}
          />
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {filteredTodos.length === 0 ? (
            <div className="text-center py-8 text-white/40">
              {filter === 'done' ? 'No completed tasks yet.' : 
               filter === 'active' ? 'All done! Great work!' : 
               'Nothing here yet. Add a task above!'}
            </div>
          ) : (
            filteredTodos.map(todo => (
              <div 
                key={todo.id} 
                className={`flex items-center gap-3 p-3 rounded-xl bg-white/5 ${todo.done ? 'opacity-50' : ''}`}
              >
                <Checkbox
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className={`flex-1 ${todo.done ? 'line-through text-white/40' : 'text-white'}`}>
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="p-2 rounded-lg hover:bg-red-500/20 text-white/40 hover:text-red-400 transition-colors"
                  aria-label="Delete task"
                >
                  <DeleteIcon />
                </button>
              </div>
            ))
          )}
        </div>

        {todos.some(t => t.done) && (
          <footer className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center text-sm text-white/50">
            <span>{todos.length} item{todos.length !== 1 ? 's' : ''}</span>
            <GlassButton 
              size="sm" 
              onClick={clearCompleted}
              className="text-red-400"
            >
              Clear completed
            </GlassButton>
          </footer>
        )}
      </GlassCard>
    </div>
  )
}

export default App
