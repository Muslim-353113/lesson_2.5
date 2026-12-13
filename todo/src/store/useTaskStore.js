import { create } from 'zustand'

export const useTaskStore = create((set) => ({
  tasks: [],

  addTask: (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: Date.now().toString(),
          text: trimmed,
          done: false,
        },
      ],
    }))
  },

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      ),
    })),
}))