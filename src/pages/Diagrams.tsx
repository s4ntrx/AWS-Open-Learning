import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ReactFlow, Background, Controls, MarkerType, Node, Edge } from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { diagrams, DNode } from '../data/diagrams'
const isDark = () => document.documentElement.classList.contains('dark')
function useDark() {
  const [d, setD] = useState(isDark)
  useEffect(() => {
    const o = new MutationObserver(() => setD(isDark()))
    o.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => o.disconnect()
  }, [])
  return d
}
export default function Diagrams() {
  const [di, setDi] = useState(0)
  const [adv, setAdv] = useState(false)
  const [flow, setFlow] = useState(true)
  const [sel, setSel] = useState<DNode | null>(null)
  const dark = useDark()
  const dg = diagrams[di]
  const data = useMemo(() => ({
    nodes: adv ? [...dg.base.nodes, ...dg.adv.nodes] : dg.base.nodes,
    edges: adv ? [...dg.base.edges, ...dg.adv.edges] : dg.base.edges,
  }), [dg, adv])
  const nodes: Node[] = data.nodes.map(x => ({
    id: x.id, position: { x: x.x, y: x.y }, data: { label: x.label },
    style: { width: 150, fontSize: 12, borderRadius: 8, background: dark ? '#172438' : '#fff', color: dark ? '#F1F5F9' : '#172B4D',
      border: `2px solid ${sel?.id === x.id ? '#FF9900' : '#64748B'}` },
  }))
  const edges: Edge[] = data.edges.map(([s, t, l], i) => ({
    id: `e${i}`, source: s, target: t, label: l, animated: flow, markerEnd: { type: MarkerType.ArrowClosed },
    labelStyle: { fontSize: 11, fill: dark ? '#F1F5F9' : '#172B4D' }, labelBgStyle: { fill: dark ? '#0B1220' : '#F5F7FA' },
  }))
  const label = (id: string) => data.nodes.find(x => x.id === id)?.label
  const tab = (on: boolean) => `rounded px-3 py-1 text-sm ${on ? 'bg-aws font-semibold text-navy' : 'border'}`
  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-bold">Architecture diagrams</h1>
      <p className="mt-1 text-muted">{dg.intro} Select a service to learn about it.</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose diagram">
        {diagrams.map((d, i) => <button key={d.id} aria-pressed={i === di} className={tab(i === di)} onClick={() => { setDi(i); setSel(null) }}>{d.title}</button>)}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm" role="group" aria-label="Detail level">
        <button aria-pressed={!adv} className={tab(!adv)} onClick={() => { setAdv(false); setSel(null) }}>Beginner</button>
        <button aria-pressed={adv} className={tab(adv)} onClick={() => setAdv(true)}>Advanced</button>
        <label className="ml-3"><input type="checkbox" checked={flow} onChange={e => setFlow(e.target.checked)} /> Animate data flow</label>
      </div>
      <div className="mt-3 h-[420px] rounded-lg border border-slate-300 dark:border-slate-600" aria-label={`${dg.title} diagram`}>
        <ReactFlow key={`${dg.id}-${adv}`} nodes={nodes} edges={edges} fitView nodesDraggable={false} nodesConnectable={false}
          colorMode={dark ? 'dark' : 'light'} onNodeClick={(_, nd) => setSel(data.nodes.find(x => x.id === nd.id) ?? null)}>
          <Background /><Controls showInteractive={false} />
        </ReactFlow>
      </div>
      <div className="mt-3 rounded border border-slate-300 p-3 dark:border-slate-600" aria-live="polite">
        {sel ? <><p className="font-semibold">{sel.label}</p><p>{sel.info}</p>
          {sel.lesson && <Link className="underline" to={`/lesson/${sel.lesson}`}>Read the lesson</Link>}</>
          : <p className="text-muted">No service selected.</p>}
      </div>
      <h2 className="mt-4 font-semibold">Data flow, step by step</h2>
      <ol className="ml-5 list-decimal">{data.edges.map(([s, t, l], i) => <li key={i}>{label(s)} to {label(t)}{l ? `: ${l}` : ''}</li>)}</ol>
    </div>
  )
}
