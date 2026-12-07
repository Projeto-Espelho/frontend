import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import StrategySurface from './StrategySurface';

const fieldClass = 'mt-2 w-full ss-field px-3 py-3 text-sm text-gray-900';

function GuidedExerciseStep({ value, onChange, id }) {
  return <label htmlFor={id} className="block text-sm text-gray-700">Sua resposta
    <textarea id={id} value={value.text || ''} onChange={(e) => onChange({ ...value, text: e.target.value })} rows={4} maxLength={10000} required className={fieldClass} />
  </label>;
}
function ChoiceStep({ step, value, onChange, id }) {
  return <div className="space-y-2">{step.options.map((option) => <label key={option.id} className="flex gap-3 ss-option p-3 text-sm text-gray-700">
    <input type="radio" name={id} value={option.id} checked={value.option_id === option.id} onChange={() => onChange({ ...value, option_id: option.id })} required className="accent-purple-700" />
    {option.label}
  </label>)}</div>;
}
function MappingStep({ step, value, onChange, id }) {
  const key = step.type === 'classification' ? 'assignments' : 'allocations';
  return <div className="space-y-4">{step.items.map((item) => <label key={item.id} htmlFor={`${id}-${item.id}`} className="block text-sm text-gray-700">{item.label}
    <select id={`${id}-${item.id}`} required value={value[key]?.[item.id] || ''} onChange={(e) => onChange({ ...value, [key]: { ...value[key], [item.id]: e.target.value } })} className={fieldClass}>
      <option value="">{step.type === 'planning' ? 'Selecione um período ou espaço' : 'Selecione uma categoria'}</option>
      {step.options.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
    </select>
  </label>)}</div>;
}
function OrderItemContent({ index, label, disabled, total, onMove, isOverlay = false }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`touch-none px-1.5 py-2 text-gray-400 select-none ${disabled ? 'opacity-30' : 'cursor-grab active:cursor-grabbing'}`}
      >
        ⋮⋮
      </span>
      <span className="flex-1 min-w-0 text-sm text-gray-700 select-none">{index + 1}. {label}</span>
      {!isOverlay && (
        <div
          className="flex items-center gap-1"
          onPointerDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            disabled={disabled || index === 0}
            onClick={() => onMove(index, -1)}
            aria-label={`Mover ${label} para cima`}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-purple-800 transition-all duration-150 hover:bg-purple-100 hover:-translate-y-0.5 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:translate-y-0"
          >
            ↑
          </button>
          <button
            type="button"
            disabled={disabled || index === total - 1}
            onClick={() => onMove(index, 1)}
            aria-label={`Mover ${label} para baixo`}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-purple-800 transition-all duration-150 hover:bg-purple-100 hover:translate-y-0.5 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:translate-y-0"
          >
            ↓
          </button>
        </div>
      )}
    </>
  );
}

function SortableOrderItem({ id, index, total, label, disabled, highlighted, registerNode, onMove }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id, disabled });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
  };
  return (
    <li
      ref={(node) => {
        setNodeRef(node);
        registerNode(id, node);
      }}
      style={style}
      {...(!disabled ? attributes : {})}
      {...(!disabled ? listeners : {})}
      className={`flex items-center gap-2 ss-option p-3 transition-[box-shadow,border-color,background-color,opacity] duration-200 ${
        !disabled ? 'cursor-grab active:cursor-grabbing hover:shadow-sm' : ''
      } ${isDragging ? 'opacity-30 border-dashed' : ''} ${highlighted ? 'is-selected shadow-sm' : ''}`}
    >
      <OrderItemContent index={index} label={label} disabled={disabled} total={total} onMove={onMove} />
    </li>
  );
}

function OrderingStep({ step, value, onChange, disabled }) {
  const [activeId, setActiveId] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const itemNodes = useRef(new Map());
  const pendingFlip = useRef(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  function registerNode(id, node) {
    if (node) itemNodes.current.set(id, node);
    else itemNodes.current.delete(id);
  }

  useEffect(() => {
    if (!highlightedId) return undefined;
    const timer = setTimeout(() => setHighlightedId(null), 420);
    return () => clearTimeout(timer);
  }, [highlightedId]);

  useLayoutEffect(() => {
    const prevPositions = pendingFlip.current;
    if (!prevPositions) return;
    pendingFlip.current = null;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    for (const [id, node] of itemNodes.current.entries()) {
      const prevTop = prevPositions.get(id);
      if (prevTop == null) continue;
      const deltaY = prevTop - node.getBoundingClientRect().top;
      if (!deltaY) continue;
      node.style.transition = 'none';
      node.style.transform = `translateY(${deltaY}px)`;
      node.getBoundingClientRect();
      node.style.transition = 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1)';
      node.style.transform = '';
    }
  }, [value.option_ids]);

  function move(index, direction) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= value.option_ids.length) return;
    const snapshot = new Map();
    for (const [id, node] of itemNodes.current.entries()) {
      snapshot.set(id, node.getBoundingClientRect().top);
    }
    pendingFlip.current = snapshot;
    const ids = [...value.option_ids];
    const movedId = ids[index];
    [ids[index], ids[targetIndex]] = [ids[targetIndex], ids[index]];
    setHighlightedId(movedId);
    onChange({ ...value, option_ids: ids });
  }

  function handleDragStart(event) {
    setActiveId(event.active.id);
    setHighlightedId(null);
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    setActiveId(null);
    if (!over || active.id === over.id) return;
    const oldIndex = value.option_ids.indexOf(active.id);
    const newIndex = value.option_ids.indexOf(over.id);
    if (oldIndex === -1 || newIndex === -1) return;
    setHighlightedId(active.id);
    onChange({ ...value, option_ids: arrayMove(value.option_ids, oldIndex, newIndex) });
  }

  const activeIndex = activeId ? value.option_ids.indexOf(activeId) : -1;
  const activeLabel = activeId ? step.options.find((option) => option.id === activeId)?.label || '' : '';

  return (
    <div>
      {!disabled && <p className="text-xs text-gray-500 mb-3">Arraste os cartões para reordenar ou use as setas.</p>}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <SortableContext items={value.option_ids} strategy={verticalListSortingStrategy}>
          <ol className="space-y-2">
            {value.option_ids.map((optionId, index) => {
              const label = step.options.find((option) => option.id === optionId)?.label || '';
              return (
                <SortableOrderItem
                  key={optionId}
                  id={optionId}
                  index={index}
                  total={value.option_ids.length}
                  label={label}
                  disabled={disabled}
                  highlighted={highlightedId === optionId}
                  registerNode={registerNode}
                  onMove={move}
                />
              );
            })}
          </ol>
        </SortableContext>
        <DragOverlay>
          {activeId ? (
            <div className="flex items-center gap-2 ss-option is-selected p-3 shadow-xl scale-[1.02] cursor-grabbing">
              <OrderItemContent index={activeIndex} label={activeLabel} disabled={false} total={value.option_ids.length} isOverlay />
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

const renderers = {
  guided_exercise: GuidedExerciseStep,
  multiple_choice: ChoiceStep,
  branching_scenario: ChoiceStep,
  classification: MappingStep,
  planning: MappingStep,
  ordering: OrderingStep,
};

export default function ActivityStepRenderer({ step, number, answer, reflection, reflectionPrompt, reflectionProfile, reflectionCodes = [], completed, disabled, sending, onSubmit }) {
  const [value, setValue] = useState(() => answer || (step.type === 'ordering'
    ? { type: step.type, option_ids: step.options.map((option) => option.id) }
    : { type: step.type }));
  const [reflectionText, setReflectionText] = useState(reflection || '');
  const Renderer = renderers[step.type];
  function submit(event) {
    event.preventDefault();
    const response = value.type === 'guided_exercise' ? { ...value, text: value.text?.trim() } : value;
    onSubmit(step.id, { answer: response, ...(reflectionPrompt && reflectionText.trim() ? { reflection: reflectionText.trim() } : {}) });
  }
  return <section className="ss-card p-4 sm:p-5">
    <h2 className="font-semibold text-gray-900 mb-3">Etapa {number}{!step.required && ' · opcional'}{completed && ' · concluída'}</h2>
    <p className="text-gray-700 text-sm whitespace-pre-wrap mb-4">{step.prompt}</p>
    {!Renderer ? <p role="alert" className="text-sm text-red-700">Este tipo de etapa ainda não é suportado nesta versão da interface.</p> :
      <form onSubmit={submit}>
        <fieldset disabled={disabled || completed}>
          <legend className="sr-only">Resposta da etapa {number}</legend>
          <Renderer step={step} value={value} onChange={setValue} id={`step-${step.id}`} disabled={disabled || completed} />
          {reflectionPrompt && <StrategySurface profile={reflectionProfile} codes={reflectionCodes} className="mt-4">
            {recordUse => <label className="block text-sm text-gray-700">{reflectionPrompt} <span className="text-gray-500">(opcional)</span>
              {reflectionCodes.length > 0 && <span className="block text-xs text-gray-500 mt-1">Reserve um momento para pensar na sua resposta. Se quiser registrá-la, ela será salva junto com esta etapa.</span>}
              <textarea value={reflectionText} onChange={(event) => { setReflectionText(event.target.value); if (reflectionCodes.length) recordUse(); }} maxLength={10000} rows={3} className={fieldClass} />
            </label>}
          </StrategySurface>}
          {!completed && <button type="submit" disabled={disabled || (step.type === 'guided_exercise' && !value.text?.trim())} className="ss-action ss-action-primary mt-4 text-sm">{sending ? 'Enviando…' : 'Enviar resposta'}</button>}
        </fieldset>
        {completed && reflection && !reflectionPrompt && <p className="mt-3 whitespace-pre-wrap text-sm text-gray-600">Reflexão salva: {reflection}</p>}
      </form>}
  </section>;
}
