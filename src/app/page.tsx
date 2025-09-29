"use client";
import { useEffect, useMemo, useState } from "react";
import { Task, Filter } from "@/lib/types";
import { uid } from "@/lib/id";
import { loadTasks, saveTasks } from "@/lib/storage";
import TaskForm from "@/components/ui/task-form";
import TaskList from "@/components/ui/task-list";
import Filters from "@/components/ui/filters";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>({ showDone: true });

  useEffect(()=> setTasks(loadTasks()), []);
  useEffect(()=> saveTasks(tasks), [tasks]);

  const tags = useMemo(()=>Array.from(new Set(tasks.flatMap(t=>t.tags))).sort(), [tasks]);

  const filtered = useMemo(()=>{
    return tasks.filter(t=>{
      if(!filter.showDone && t.done) return false;
      if(filter.tag && !t.tags.includes(filter.tag)) return false;
      if(filter.q && !`${t.title} ${t.tags.join(" ")}`.toLowerCase().includes(filter.q.toLowerCase())) return false;
      return true;
    }).sort((a,b)=> b.createdAt - a.createdAt);
  }, [tasks, filter]);

  function addTask(title:string, tags:string[]) {
    setTasks(prev=> [{ id: uid(), title, tags, done:false, createdAt: Date.now() }, ...prev]);
  }
  function toggle(id:string){
    setTasks(prev=> prev.map(t=> t.id===id ? {...t, done: !t.done} : t));
  }
  function del(id:string){
    setTasks(prev=> prev.filter(t=> t.id!==id));
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Task Tagger</h1>
      <p className="text-muted-foreground mb-6">Add tasks, tag them, and filter fast. (Ctrl/Cmd+Enter to submit)</p>

      <TaskForm onAdd={addTask} />
      <Separator className="my-4" />
      <Filters value={filter} onChange={setFilter} tags={tags} />
      <div className="mt-4" />
      <TaskList tasks={filtered} onToggle={toggle} onDelete={del} />
    </main>
  );
}
