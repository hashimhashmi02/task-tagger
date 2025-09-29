"use client";
import { Filter } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export default function Filters({
  value, onChange, tags
}:{ value:Filter; onChange:(f:Filter)=>void; tags:string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Input
        placeholder="Search…"
        value={value.q ?? ""}
        onChange={e=>onChange({...value, q:e.target.value })}
        className="w-56"
      />
      <select
        className="border rounded-md h-10 px-2"
        value={value.tag ?? ""}
        onChange={e=>onChange({...value, tag: e.target.value || undefined})}
      >
        <option value="">All tags</option>
        {tags.map(t=> <option key={t} value={t}>{t}</option>)}
      </select>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox checked={value.showDone} onCheckedChange={(v)=>onChange({...value, showDone: Boolean(v)})} />
        Show done
      </label>
    </div>
  );
}
