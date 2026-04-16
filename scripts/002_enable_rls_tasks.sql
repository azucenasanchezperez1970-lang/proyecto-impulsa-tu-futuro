-- Habilitar Row Level Security en tareas (ejecutar después de crear la tabla)
-- Este script prepara la tabla para producción con políticas de seguridad

-- Habilitar RLS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- Política para SELECT: los usuarios solo ven sus propias tareas
CREATE POLICY "Users can view their own tasks" ON public.tasks FOR SELECT
USING (auth.uid() = user_id);

-- Política para INSERT: los usuarios solo pueden insertar tareas suyas
CREATE POLICY "Users can create their own tasks" ON public.tasks FOR INSERT
WITH CHECK (auth.uid() = user_id);

-- Política para UPDATE: los usuarios solo pueden actualizar sus tareas
CREATE POLICY "Users can update their own tasks" ON public.tasks FOR UPDATE
USING (auth.uid() = user_id);

-- Política para DELETE: los usuarios solo pueden eliminar sus tareas
CREATE POLICY "Users can delete their own tasks" ON public.tasks FOR DELETE
USING (auth.uid() = user_id);
