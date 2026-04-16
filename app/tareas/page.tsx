"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Trash2, Check, Circle, ArrowLeft, ListTodo } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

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

  // Cargar tareas al iniciar
  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    setLoading(true)
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error cargando tareas:", error)
    } else {
      setTasks(data || [])
    }
    setLoading(false)
  }

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTask.trim()) return

    setAdding(true)
    const { data, error } = await supabase
      .from("tasks")
      .insert([{ 
        title: newTask.trim(), 
        completed: false,
        user_id: crypto.randomUUID()
      }])
      .select()
      .single()

    if (error) {
      console.error("Error agregando tarea:", error)
    } else if (data) {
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

    if (error) {
      console.error("Error actualizando tarea:", error)
    } else {
      setTasks(tasks.map(t => t.id === id ? { ...t, completed: !completed } : t))
    }
  }

  async function deleteTask(id: string) {
    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id)

    if (error) {
      console.error("Error eliminando tarea:", error)
    } else {
      setTasks(tasks.filter(t => t.id !== id))
    }
  }

  const pendingTasks = tasks.filter(t => !t.completed).length
  const completedTasks = tasks.filter(t => t.completed).length

  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ListTodo className="w-6 h-6 text-primary" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-foreground">
              Gestión de Tareas
            </h1>
          </div>
          <p className="text-muted-foreground">
            Organiza tus actividades de forma sencilla
          </p>
        </div>

        {/* Formulario para agregar tarea */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <form onSubmit={addTask} className="flex gap-3">
              <Input
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Nueva tarea..."
                className="flex-1"
                disabled={adding}
              />
              <Button type="submit" disabled={adding || !newTask.trim()}>
                <Plus className="w-4 h-4 mr-2" />
                Agregar
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contador de tareas */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 bg-card border rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-primary">{pendingTasks}</p>
            <p className="text-sm text-muted-foreground">Pendientes</p>
          </div>
          <div className="flex-1 bg-card border rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-accent">{completedTasks}</p>
            <p className="text-sm text-muted-foreground">Completadas</p>
          </div>
        </div>

        {/* Lista de tareas */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Mis Tareas</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : tasks.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <ListTodo className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p>No hay tareas todavia</p>
                <p className="text-sm">Agrega tu primera tarea arriba</p>
              </div>
            ) : (
              <ul className="space-y-2">
                <AnimatePresence mode="popLayout">
                  {tasks.map((task) => (
                    <motion.li
                      key={task.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      layout
                      className="group flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                    >
                      <button
                        onClick={() => toggleTask(task.id, task.completed)}
                        className="flex-shrink-0"
                      >
                        {task.completed ? (
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-primary-foreground" />
                          </div>
                        ) : (
                          <Circle className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors" />
                        )}
                      </button>
                      
                      <span className={`flex-1 ${task.completed ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {task.title}
                      </span>
                      
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
