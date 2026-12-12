"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import {
  discardSection,
  publishContent,
  saveLayout,
  saveSection,
  type ContentActionState,
} from "@/app/admin/content/actions";
import { toast } from "@/components/ui/toast";
import {
  sectionSpec,
  type FieldSpec,
  type LayoutItem,
  type SectionKey,
  type TextFieldSpec,
} from "@/lib/page-content";

const field =
  "w-full rounded-[10px] border border-border bg-surface px-3 text-sm text-foreground outline-none focus:border-primary focus:ring-3 focus:ring-primary/15";
const primaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-[22px] text-sm font-medium text-primary-foreground transition-opacity duration-200 hover:opacity-90 disabled:opacity-60";
const darkBtn =
  "inline-flex h-11 items-center justify-center rounded-full bg-foreground px-[22px] text-sm text-background transition-opacity duration-200 hover:opacity-90 disabled:opacity-50";
const secondaryBtn =
  "inline-flex h-11 items-center justify-center rounded-full border border-border bg-surface px-[18px] text-sm text-foreground transition-colors duration-200 hover:border-primary disabled:opacity-50";
const iconBtn =
  "flex size-9 shrink-0 items-center justify-center rounded-lg text-primary transition-colors duration-200 hover:bg-primary/10 disabled:text-border disabled:hover:bg-transparent";
const dashedBtn =
  "h-11 rounded-xl border border-dashed border-[#9fb5aa] text-sm text-primary transition-colors duration-200 hover:bg-primary/5 disabled:opacity-50";

// Whether the open section has edits that are not saved yet. Module state, so
// the publish button in the header can warn about them.
let unsavedEdits = false;

function Icon({ d, className = "size-[18px]" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={d} />
    </svg>
  );
}

const icons = {
  up: "m6 15 6-6 6 6",
  down: "m6 9 6 6 6-6",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",
  eyeOff:
    "M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3",
};

// ---------------------------------------------------------------- section list

type SectionListProps = {
  layout: LayoutItem[];
  active: SectionKey;
  /** Sections whose draft differs from the published copy. */
  changed: SectionKey[];
  /** One-line summary per section, such as "4 แถว". */
  summaries: Record<SectionKey, string>;
};

export function SectionList({ layout, active, changed, summaries }: SectionListProps) {
  const [pending, startTransition] = useTransition();

  function update(next: LayoutItem[]) {
    startTransition(async () => {
      const result = await saveLayout(JSON.stringify(next));
      if (result.error) toast.error(result.error);
    });
  }

  function move(index: number, by: -1 | 1) {
    const next = [...layout];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    update(next);
  }

  function toggle(index: number) {
    update(layout.map((item, i) => (i === index ? { ...item, visible: !item.visible } : item)));
  }

  // Hero is pinned first, so the movable ones start at 1.
  const firstMovable = layout.findIndex((item) => !sectionSpec(item.key).fixed);

  return (
    <ol className="flex flex-col gap-1" aria-busy={pending}>
      {layout.map((item, index) => {
        const spec = sectionSpec(item.key);
        const isActive = item.key === active;
        return (
          <li
            key={item.key}
            className={`flex items-center gap-1.5 rounded-xl py-1.5 pl-3 pr-1.5 transition-colors duration-200 ${
              isActive ? "bg-background shadow-[inset_0_0_0_1.5px_var(--color-primary)]" : "hover:bg-[#f6faf8]"
            }`}
          >
            <Link
              href={`/admin/content?section=${item.key}`}
              aria-current={isActive ? "page" : undefined}
              onClick={(event) => {
                if (unsavedEdits && !isActive && !confirm("มีการแก้ไขที่ยังไม่ได้บันทึก ต้องการออกจาก section นี้หรือไม่")) {
                  event.preventDefault();
                }
              }}
              className="flex min-w-0 flex-1 flex-col gap-0.5 py-1"
            >
              <span className={`flex items-center gap-2 text-[15px] ${isActive ? "font-medium" : ""} ${item.visible ? "" : "text-muted"}`}>
                <span className="truncate">{spec.label}</span>
                {changed.includes(item.key) && (
                  <span title="มีการแก้ไขที่ยังไม่เผยแพร่" className="size-2 shrink-0 rounded-full bg-accent" />
                )}
              </span>
              <span className="truncate text-xs text-muted">
                {item.visible ? summaries[item.key] : "ซ่อนอยู่"}
              </span>
            </Link>
            {!spec.fixed && (
              <>
                <button type="button" onClick={() => move(index, -1)} disabled={pending || index <= firstMovable} aria-label={`เลื่อน ${spec.label} ขึ้น`} className={iconBtn}>
                  <Icon d={icons.up} />
                </button>
                <button type="button" onClick={() => move(index, 1)} disabled={pending || index === layout.length - 1} aria-label={`เลื่อน ${spec.label} ลง`} className={iconBtn}>
                  <Icon d={icons.down} />
                </button>
              </>
            )}
            {spec.hideable ? (
              <button
                type="button"
                onClick={() => toggle(index)}
                disabled={pending}
                aria-label={`${item.visible ? "ซ่อน" : "แสดง"} section ${spec.label}`}
                aria-pressed={!item.visible}
                className={`${iconBtn} ${item.visible ? "" : "text-[#7d968a]"}`}
              >
                <Icon d={item.visible ? icons.eye : icons.eyeOff} />
              </button>
            ) : (
              <span className="size-9 shrink-0" />
            )}
          </li>
        );
      })}
    </ol>
  );
}

// ---------------------------------------------------------------- section editor

type Row = Record<string, string>;
type Value = Record<string, string | string[] | Row[]>;

function TextInput({ spec, id, value, onChange, label }: { spec: TextFieldSpec; id: string; value: string; onChange: (v: string) => void; label?: string }) {
  const shown = label ?? spec.label;
  const over = value.length > spec.max;
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm">
          {shown}
          {!spec.required && <span className="text-muted"> (ไม่บังคับ)</span>}
        </label>
        {spec.kind !== "select" && (
          <span className={`text-xs ${over ? "text-[#a33a2e]" : "text-muted"}`}>
            {value.length} / {spec.max}
          </span>
        )}
      </div>
      {spec.kind === "select" ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${field} h-11`}>
          {spec.options?.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : spec.kind === "textarea" ? (
        <textarea id={id} rows={2} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={over} className={`${field} resize-y py-2.5 leading-relaxed`} />
      ) : (
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={over} className={`${field} h-11`} />
      )}
    </div>
  );
}

function ListHeader({ spec, count }: { spec: Exclude<FieldSpec, TextFieldSpec>; count: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-[15px] font-medium">{spec.label}</h3>
      <span className="text-xs text-muted">
        {count} {spec.itemLabel} · ไม่เกิน {spec.maxItems}
      </span>
    </div>
  );
}

function RowButtons({ index, count, label, onMove, onRemove }: { index: number; count: number; label: string; onMove: (by: -1 | 1) => void; onRemove: () => void }) {
  return (
    <div className="flex shrink-0 flex-col items-center gap-0.5 sm:pt-6">
      <button type="button" onClick={() => onMove(-1)} disabled={index === 0} aria-label={`เลื่อน${label}ขึ้น`} className={iconBtn}>
        <Icon d={icons.up} />
      </button>
      <button type="button" onClick={() => onMove(1)} disabled={index === count - 1} aria-label={`เลื่อน${label}ลง`} className={iconBtn}>
        <Icon d={icons.down} />
      </button>
      <button type="button" onClick={onRemove} aria-label={`ลบ${label}`} className={`${iconBtn} text-[#a33a2e] hover:bg-[#fbeceb]`}>
        <Icon d={icons.trash} />
      </button>
    </div>
  );
}

function moved<T>(items: T[], index: number, by: -1 | 1): T[] {
  const next = [...items];
  [next[index], next[index + by]] = [next[index + by], next[index]];
  return next;
}

type SectionEditorProps = {
  sectionKey: SectionKey;
  /** The saved draft of this section. */
  saved: Value;
  /** Whether the saved draft differs from the published copy. */
  changed: boolean;
  visible: boolean;
};

export function SectionEditor({ sectionKey, saved, changed, visible }: SectionEditorProps) {
  const spec = sectionSpec(sectionKey);
  const [value, setValue] = useState<Value>(saved);
  const [state, action, saving] = useActionState(saveSection.bind(null, sectionKey), {} as ContentActionState);
  const [discarding, startDiscard] = useTransition();
  const dirty = JSON.stringify(value) !== JSON.stringify(saved);

  // A newer saved draft (after saving, or from another editor) replaces the form.
  const [savedJson, setSavedJson] = useState(() => JSON.stringify(saved));
  if (JSON.stringify(saved) !== savedJson) {
    setSavedJson(JSON.stringify(saved));
    setValue(saved);
  }

  const shown = useRef(state);
  useEffect(() => {
    if (state === shown.current) return;
    shown.current = state;
    if (state.error) toast.error(state.error);
    else if (state.ok) toast.success("บันทึกร่างแล้ว ยังไม่แสดงบนเว็บจนกว่าจะเผยแพร่");
  }, [state]);

  useEffect(() => {
    unsavedEdits = dirty;
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => {
      window.removeEventListener("beforeunload", warn);
      unsavedEdits = false;
    };
  }, [dirty]);

  const set = (name: string, v: Value[string]) => setValue((prev) => ({ ...prev, [name]: v }));

  function discard() {
    if (!confirm(`ยกเลิกการแก้ไขทั้งหมดของ ${spec.label} และกลับไปใช้ข้อความที่เผยแพร่อยู่?`)) return;
    startDiscard(async () => {
      const result = await discardSection(sectionKey);
      if (result.error) toast.error(result.error);
      else toast.success("กลับไปใช้ข้อความที่เผยแพร่อยู่แล้ว");
    });
  }

  return (
    <form action={action} className="flex flex-col gap-[22px]">
      <input type="hidden" name="value" value={JSON.stringify(value)} />

      <div className="flex flex-wrap items-center gap-2.5">
        <h2 className="text-lg font-medium">แก้ไข: {spec.label}</h2>
        <span className={`rounded-full px-2.5 py-0.5 text-xs ${visible ? "bg-[#e3f1e9] text-primary" : "border border-border text-muted"}`}>
          {visible ? "แสดงอยู่" : "ซ่อนอยู่"}
        </span>
        <span className="ml-auto text-[13px] text-muted" aria-live="polite">
          {dirty ? "ยังไม่ได้บันทึก" : changed ? "บันทึกร่างแล้ว · ยังไม่เผยแพร่" : "ตรงกับที่เผยแพร่อยู่"}
        </span>
      </div>

      {spec.fields.map((f) => {
        const id = `${sectionKey}-${f.name}`;

        if (f.kind === "list") {
          const rows = value[f.name] as Row[];
          const setRows = (next: Row[]) => set(f.name, next);
          return (
            <div key={f.name} className="flex flex-col gap-2.5">
              <ListHeader spec={f} count={rows.length} />
              <ol className="flex flex-col gap-2.5">
                {rows.map((row, i) => (
                  <li key={i} className="flex flex-col gap-2 rounded-xl border border-border p-3.5 sm:flex-row sm:items-start">
                    <div className={`grid min-w-0 flex-1 gap-3 ${f.fields.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                      {f.fields.map((sub) => (
                        <TextInput
                          key={sub.name}
                          spec={sub}
                          id={`${id}-${i}-${sub.name}`}
                          label={`${sub.label} #${i + 1}`}
                          value={row[sub.name] ?? ""}
                          onChange={(v) => setRows(rows.map((r, j) => (j === i ? { ...r, [sub.name]: v } : r)))}
                        />
                      ))}
                    </div>
                    <RowButtons
                      index={i}
                      count={rows.length}
                      label={`${f.itemLabel}ที่ ${i + 1}`}
                      onMove={(by) => setRows(moved(rows, i, by))}
                      onRemove={() => setRows(rows.filter((_, j) => j !== i))}
                    />
                  </li>
                ))}
              </ol>
              <button
                type="button"
                disabled={rows.length >= f.maxItems}
                onClick={() =>
                  setRows([...rows, Object.fromEntries(f.fields.map((sub) => [sub.name, sub.options?.[0]?.value ?? ""]))])
                }
                className={dashedBtn}
              >
                + เพิ่ม{f.itemLabel}
              </button>
            </div>
          );
        }

        if (f.kind === "strings") {
          const items = value[f.name] as string[];
          const setItems = (next: string[]) => set(f.name, next);
          const itemSpec: TextFieldSpec = { name: "", label: f.itemLabel, kind: "text", max: f.max, required: true };
          return (
            <div key={f.name} className="flex flex-col gap-2.5">
              <ListHeader spec={f} count={items.length} />
              <ol className="flex flex-col gap-2.5">
                {items.map((item, i) => (
                  <li key={i} className="flex flex-col gap-2 rounded-xl border border-border p-3.5 sm:flex-row sm:items-start">
                    <div className="min-w-0 flex-1">
                      <TextInput
                        spec={itemSpec}
                        id={`${id}-${i}`}
                        label={`${f.itemLabel} #${i + 1}`}
                        value={item}
                        onChange={(v) => setItems(items.map((x, j) => (j === i ? v : x)))}
                      />
                    </div>
                    <RowButtons
                      index={i}
                      count={items.length}
                      label={`${f.itemLabel}ที่ ${i + 1}`}
                      onMove={(by) => setItems(moved(items, i, by))}
                      onRemove={() => setItems(items.filter((_, j) => j !== i))}
                    />
                  </li>
                ))}
              </ol>
              <button type="button" disabled={items.length >= f.maxItems} onClick={() => setItems([...items, ""])} className={dashedBtn}>
                + เพิ่ม{f.itemLabel}
              </button>
            </div>
          );
        }

        return <TextInput key={f.name} spec={f} id={id} value={value[f.name] as string} onChange={(v) => set(f.name, v)} />;
      })}

      <div className="flex flex-wrap justify-end gap-2.5 border-t border-[#e1ece6] pt-[18px]">
        {dirty && (
          <button type="button" onClick={() => setValue(saved)} disabled={saving} className={secondaryBtn}>
            ล้างที่ยังไม่บันทึก
          </button>
        )}
        {!dirty && changed && (
          <button type="button" onClick={discard} disabled={discarding} className={secondaryBtn}>
            {discarding ? "กำลังยกเลิก..." : "ยกเลิกการแก้ไข"}
          </button>
        )}
        <button type="submit" disabled={!dirty || saving} className={darkBtn}>
          {saving ? "กำลังบันทึก..." : "บันทึกร่าง"}
        </button>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------- publish

export function PublishButton({ hasChanges }: { hasChanges: boolean }) {
  const [pending, startTransition] = useTransition();

  function publish() {
    const note = unsavedEdits ? "\n\nการแก้ไขที่ยังไม่ได้กดบันทึกร่างจะไม่ถูกเผยแพร่" : "";
    if (!confirm(`เผยแพร่ร่างที่บันทึกไว้ขึ้นเว็บไซต์?${note}`)) return;
    startTransition(async () => {
      const result = await publishContent();
      if (result.error) toast.error(result.error);
      else toast.success("เผยแพร่แล้ว หน้าเว็บอัปเดตเรียบร้อย");
    });
  }

  return (
    <button type="button" onClick={publish} disabled={!hasChanges || pending} className={primaryBtn}>
      {pending ? "กำลังเผยแพร่..." : "เผยแพร่"}
    </button>
  );
}
