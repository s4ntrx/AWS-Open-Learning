import { Link } from 'react-router-dom'
import { ProgressApi } from '../hooks/useProgress'
import { lessons } from '../data/lessons'
type Item = { t: string; lesson?: string }
const phases: { name: string; weeks: string; goal: string; items: Item[]; out: string }[] = [
{ name: 'Phase 1: Foundations', weeks: 'Weeks 1–3', goal: 'Understand how AWS is organised and how access is controlled.',
  items: [{ t: 'Identity and access', lesson: 'iam' }, { t: 'Regions, Availability Zones, pricing basics (see the Glossary)' }], out: 'A one-page glossary in your own words.' },
{ name: 'Phase 2: Core services', weeks: 'Weeks 4–10', goal: 'Learn compute, storage, networking and databases.',
  items: [{ t: 'Virtual servers', lesson: 'ec2' }, { t: 'Object storage', lesson: 's3' }, { t: 'Private networks', lesson: 'vpc' }, { t: 'Relational databases', lesson: 'rds' }, { t: 'NoSQL', lesson: 'dynamodb' }, { t: 'DNS', lesson: 'route53' }, { t: 'Content delivery', lesson: 'cloudfront' }], out: 'A three-tier design with reasons for each choice.' },
{ name: 'Phase 3: Modern architecture', weeks: 'Weeks 11–16', goal: 'Build with serverless, queues, monitoring and infrastructure as code.',
  items: [{ t: 'Functions', lesson: 'lambda' }, { t: 'Queues', lesson: 'sqs' }, { t: 'Monitoring', lesson: 'cloudwatch' }, { t: 'Infrastructure as code', lesson: 'cloudformation' }, { t: 'Containers (ECS/EKS), Terraform, CI/CD' }], out: 'A serverless API design with validated templates.' },
{ name: 'Phase 4: Architect-level thinking', weeks: 'Weeks 17–22', goal: 'Design for security, cost and failure.',
  items: [{ t: 'Well-Architected Framework', lesson: 'wellarch' }, { t: 'Security services' }, { t: 'Cost optimization' }, { t: 'Backup and disaster recovery' }], out: 'Three or four documented architectures. Compare them with the diagrams page.' },
]
export default function Roadmap({ kind, pr }: { kind: 'start' | 'roadmap'; pr: ProgressApi }) {
  const box = 'mt-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-d-surf'
  if (kind === 'start') return (
    <div className="max-w-3xl leading-relaxed">
      <h1 className="text-3xl font-bold">Getting started</h1>
      <p className="mt-2">Everything here is free, with no account. You can learn AWS using reading, diagrams, quizzes and simulated labs, without an AWS account or any keys.</p>
      <h2 className="mt-5 text-xl font-semibold">A simple loop for each topic</h2>
      <ol className="ml-5 list-decimal space-y-1">
        <li>Read the lesson.</li><li>Look at the matching <Link className="underline" to="/diagrams">architecture diagram</Link>.</li>
        <li>Answer the knowledge check, then retake it later.</li><li>Practise commands in the <Link className="underline" to="/labs">CLI labs</Link>.</li>
        <li>Mark the lesson completed, then move on.</li></ol>
      <h2 className="mt-5 text-xl font-semibold">Where to begin</h2>
      <p>Follow the <Link className="underline" to="/roadmap">learning roadmap</Link>, or look something up in the <Link className="underline" to="/glossary">glossary</Link> and <Link className="underline" to="/services">service directory</Link>.</p>
      <h2 className="mt-5 text-xl font-semibold">About your progress</h2>
      <p>Progress is saved in this browser only. It does not sync to other devices. Use Export on the home page to back it up.</p>
    </div>)
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold">Learning roadmap</h1>
      <p className="mt-2 text-muted">About 6 months at 8–10 hours a week. Topics without a link do not have a lesson yet.</p>
      {phases.map(ph => {
        const ids = ph.items.flatMap(i => (i.lesson ? [i.lesson] : []))
        const done = ids.filter(id => pr.p.done.includes(id)).length
        return (
          <section key={ph.name} className={box}>
            <h2 className="text-xl font-semibold text-navy dark:text-aws">{ph.name} <span className="text-sm font-normal text-muted">({ph.weeks})</span></h2>
            <p>{ph.goal}</p>
            <ul className="ml-5 mt-2 list-disc">
              {ph.items.map(i => {
                const l = lessons.find(x => x.id === i.lesson)
                return <li key={i.t}>{l ? <><Link className="underline" to={`/lesson/${l.id}`}>{l.title}</Link>{pr.p.done.includes(l.id) ? ' (completed)' : ''}</> : `${i.t} (lesson not written yet)`}</li>
              })}
            </ul>
            <p className="mt-2 text-sm">Output: {ph.out}</p>
            {ids.length > 0 && <p className="text-sm text-muted">{done} of {ids.length} available lessons completed</p>}
          </section>)
      })}
      <section className={box}><h2 className="text-xl font-semibold">After month 6</h2><p>Pick one depth track (security, DevOps, data, or AI/ML) and repeat the read, diagram and quiz loop.</p></section>
    </div>)
}
