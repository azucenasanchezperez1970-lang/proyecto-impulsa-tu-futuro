"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Plus, Trash2, Check, Circle, Loader2, ListTodo, AlertCircle } from "lucide-react"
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
  const [error, setError] = useState<string | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  
  const supabase = createClient()

  useEffect(() => {
    initializeUser()
  }, [])

  async function initializeUser() {
    try {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      if (authError) throw authError
      
      if (user) {
        setUserId(user.id)
        await fetchTasks(user.id)
      } else {
        setError("Por favor, inicia sesión para usar esta aplicación")
        setLoading(false)
      }
    } catch (err) {
      console.error("[v0] Error de autenticación:", err)
      setError("Error al inicializar. Verifica tu conexión a Supabase.")
      setLoading(false)
    }
  }

  async function fetchTasks(userIdParam: string) {
    try {
      setLoading(true)
      const { data, error: fetchError } = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", userIdParam)
        .order("created_at", { ascending: false })
      
      if (fetchError) throw fetchError
      
      setTasks(data || [])
      setError(null)
    } catch (err) {
      console.error("[v0] Error al cargar tareas:", err)
      setError("No se pudieron cargar las tareas. Intenta de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTask.trim() || !userId) return

    setAdding(true)
    setError(null)
    
    try {
      const { data, error: insertError } = await supabase
        .from("tasks")
        .insert([{ 
          title: newTask.trim(), 
          completed: false,
          user_id: userId 
        }])
        .select()
        .single()

      if (insertError) throw insertError
      
      if (data) {
        setTasks([data, ...tasks])
        setNewTask("")
      }
    } catch (err) {
      console.error("[v0] Error al agregar tarea:", err)
      setError("No se pudo agregar la tarea. Intenta de nuevo.")
    } finally {
      setAdding(false)
    }
  }

  async function toggleTask(id: string, completed: boolean) {
    try {
      const { error: updateError } = await supabase
        .from("tasks")
        .update({ completed: !completed })
        .eq("id", id)
        .eq("user_id", userId)

      if (updateError) throw updateError
      
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, completed: !completed } : task
      ))
      setError(null)
    } catch (err) {
      console.error("[v0] Error al actualizar tarea:", err)
      setError("No se pudo actualizar la tarea. Intenta de nuevo.")
    }
  }

  async function deleteTask(id: string) {
    try {
      const { error: deleteError } = await supabase
        .from("tasks")
        .delete()
        .eq("id", id)
        .eq("user_id", userId)

      if (deleteError) throw deleteError
      
      setTasks(tasks.filter(task => task.id !== id))
      setError(null)
    } catch (err) {
      console.error("[v0] Error al eliminar tarea:", err)
      setError("No se pudo eliminar la tarea. Intenta de nuevo.")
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

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
          >
            <AlertCircle className="h-5 w-5 text-red-600" />
            <p className="text-sm text-red-700">{error}</p>
          </motion.div>
        )}

        {/* Stats */}
        {!loading && userId && (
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
        )}

        {/* Add Task Form */}
        {userId && (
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
        )}

        {/* Tasks List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="mt-3 text-muted-foreground">Cargando tareas...</p>
          </div>
        ) : !userId ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 py-12">
            <div className="rounded-full bg-muted p-4">
              <AlertCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 font-medium text-foreground">Inicia sesión</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Necesitas iniciar sesión para usar el gestor de tareas
            </p>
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
