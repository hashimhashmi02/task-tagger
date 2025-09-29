"use client";
import { Task } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export default function TaskList({
  tasks, onToggle, onDelete
}:{ tasks:Task[]; onToggle:(id:string)=>void; onDelete:(id:string)=>void }) {
  if(!tasks.length) return <p className="text-sm text-muted-foreground">No tasks yet.</p>;

  return (
    <ul className="space-y-2">
      {tasks.map(t=>(
        <li key={t.id} className="flex items-start justify-between rounded-xl border p-3">
          <div className="flex items-start gap-3">
            <Checkbox checked={t.done} onCheckedChange={()=>onToggle(t.id)} />
            <div>
              <p className={`font-medium ${t.done ? "line-through text-muted-foreground":""}`}>{t.title}</p>
              <div className="mt-1 flex flex-wrap gap-1">
                {t.tags.map(tag=> <Badge key={tag} variant="secondary">#{tag}</Badge>)}
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={()=>onDelete(t.id)}>Delete</Button>
        </li>
      ))}
    </ul>
  );
}
