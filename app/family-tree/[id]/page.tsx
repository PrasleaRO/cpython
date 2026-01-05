import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { familyMembers } from '../members';

export const dynamicParams = false;

export function generateStaticParams() {
  return familyMembers.map((member) => ({ id: member.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const member = familyMembers.find((item) => item.id === params.id);

  return {
    title: member ? `${member.name} • Family Tree` : 'Member not found',
    description: member ? `${member.name} profile page from the family tree.` : undefined,
  };
}

export default function MemberProfilePage({ params }: { params: { id: string } }) {
  const member = familyMembers.find((item) => item.id === params.id);

  if (!member) {
    notFound();
  }

  const parents = (member.parents ?? [])
    .map((parentId) => familyMembers.find((item) => item.id === parentId)?.name ?? parentId)
    .filter(Boolean);

  return (
    <div className="card">
      <div className="heading" style={{ marginBottom: '1rem' }}>
        <div>
          <p className="chip">Family member</p>
          <h2>{member.name}</h2>
          {member.title ? <p className="text-muted" style={{ margin: '0.25rem 0 0' }}>{member.title}</p> : null}
        </div>
        <Link href="/family-tree">← Back to tree</Link>
      </div>

      <div style={{ display: 'grid', gap: '1.25rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        <section>
          <h3>Profile</h3>
          <p className="text-muted" style={{ margin: '0.35rem 0 0.5rem' }}>
            This page centralizes the basics for {member.name}. Use the main tree to adjust positioning or explore
            relationships.
          </p>
          <ul className="list">
            <li>
              <strong>Name:</strong> {member.name}
            </li>
            {member.title ? (
              <li>
                <strong>Title:</strong> {member.title}
              </li>
            ) : null}
            <li>
              <strong>Identifier:</strong> {member.id}
            </li>
          </ul>
        </section>

        <section>
          <h3>Relationships</h3>
          <p className="text-muted" style={{ margin: '0.35rem 0 0.5rem' }}>
            Parents are expressed in the graph as incoming edges. Drag-and-drop nodes from the main tree to quickly
            adjust visual layout for planning sessions.
          </p>
          <ul className="list">
            <li>
              <strong>Parents:</strong> {parents.length ? parents.join(', ') : 'Not listed yet'}
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
