"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, Check, Circle, Loader2, ListTodo } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface Task {
  id: string
  title: string
  completed: boolean
  created_at: string
}

export default function TareasPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState("")
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)
  
  const supabase = createClient()

  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    setLoading(true)
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false })
    
    if (!error && data) {
      setTasks(data)
    }
    setLoading(false)
  }

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTask.trim()) return

    setAdding(true)
    const { data, error } = await supabase
      .from("tasks")
      .insert([{ title: newTask.trim(), completed: false }])
      .select()
      .single()

    if (!error && data) {
      setTasks([data, ...tasks])
      setNewTask("")
    }
    setAdding(false)
  }

  async function toggleTask(id: string, completed: boolean) {
    const { error } = await supabase
      .from("tasks")
      .update({ completed: !completed })
      .eq("id", id)

    if (!error) {
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, completed: !completed } : task
      ))
    }
  }

  async function deleteTask(id: string) {
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id)

    if (!error) {
      setTasks(tasks.filter(task => task.id !== id))
    }
  }

  const completedCount = tasks.filter(t => t.completed).length
  const pendingCount = tasks.filter(t => !t.completed).length

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
            <ListTodo className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            Gestor de Tareas
          </h1>
          <p className="mt-2 text-muted-foreground">
            Organiza tu día de forma sencilla
          </p>
        </div>

        {/* Stats */}
        <div className="mb-6 flex justify-center gap-6">
          <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
            <Circle className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-medium">{pendingCount} pendientes</span>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-secondary px-4 py-2">
            <Check className="h-4 w-4 text-emerald-500" />
            <span className="text-sm font-medium">{completedCount} completadas</span>
          </div>
        </div>

        {/* Add Task Form */}
        <form onSubmit={addTask} className="mb-8">
          <div className="flex gap-3">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Escribe una nueva tarea..."
              className="flex-1 rounded-xl border border-border bg-card px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
            <button
              type="submit"
              disabled={adding || !newTask.trim()}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-medium text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {adding ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Plus className="h-5 w-5" />
              )}
              <span className="hidden sm:inline">Agregar</span>
            </button>
          </div>
        </form>

        {/* Tasks List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-3 text-muted-foreground">Cargando tareas...</p>
          </div>
        ) : tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-12">
            <div className="rounded-full bg-muted p-4">
              <ListTodo className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 font-medium text-foreground">No hay tareas</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Comienza agregando tu primera tarea
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {tasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.2 }}
                  className={`group flex items-center gap-4 rounded-xl border bg-card p-4 transition-all hover:shadow-md ${
                    task.completed ? "border-emerald-200 bg-emerald-50/50" : "border-border"
                  }`}
                >
                  <button
                    onClick={() => toggleTask(task.id, task.completed)}
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
                      task.completed
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-muted-foreground/30 hover:border-primary"
                    }`}
                  >
                    {task.completed && <Check className="h-4 w-4" />}
                  </button>
                  
                  <span
                    className={`flex-1 text-foreground transition-all ${
                      task.completed ? "text-muted-foreground line-through" : ""
                    }`}
                  >
                    {task.title}
                  </span>

                  <button
                    onClick={() => deleteTask(task.id)}
                    className="rounded-lg p-2 text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
                    aria-label="Eliminar tarea"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center">
          <a
            href="/"
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Volver al inicio
          </a>
        </div>
      </div>
    </main>
  )
}
