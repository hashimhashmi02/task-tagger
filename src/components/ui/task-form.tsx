"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TaskForm({ onAdd }:{ onAdd:(title:string,tags:string[])=>void }) {
  const [title,setTitle] = useState("");
  const [tagLine,setTagLine] = useState("");

  function submit(e:React.FormEvent) {
    e.preventDefault();
    const tags = tagLine.split(",").map(s=>s.trim()).filter(Boolean);
    if(title.trim()) {
      onAdd(title.trim(), tags);
      setTitle("");
      setTagLine("");
    }
  }


  useEffect(()=>{
    function onKey(e:KeyboardEvent){
      if((e.ctrlKey || e.metaKey) && e.key.toLowerCase()==="enter"){
        (document.activeElement as HTMLElement)?.blur();
      }
    }
    window.addEventListener("keydown", onKey);
    return ()=>window.removeEventListener("keydown", onKey);
  },[]);

  return (
    <form onSubmit={submit} className="flex gap-2 w-full">
      <Input placeholder="Add task… (e.g., Fix navbar)" value={title} onChange={e=>setTitle(e.target.value)} />
      <Input placeholder="tags (comma-separated)" value={tagLine} onChange={e=>setTagLine(e.target.value)} className="max-w-xs" />
      <Button type="submit">Add</Button>
    </form>
  );
}
