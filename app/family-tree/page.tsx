"use client";

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DataSet, Network, type Edge, type Node, type Options } from 'vis-network/standalone';
import { familyMembers, type FamilyMember } from './members';

type FamilyNode = Node & { profileUrl: string };

type Relationship = Edge & { from: string; to: string };

export default function FamilyTreePage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const networkRef = useRef<Network | null>(null);
  const [manualLayoutEnabled, setManualLayoutEnabled] = useState(false);

  const membersById = useMemo(
    () => new Map<string, FamilyMember>(familyMembers.map((member) => [member.id, member])),
    [],
  );

  const nodes = useMemo(
    () =>
      new DataSet<FamilyNode>(
        familyMembers.map((member) => ({
          id: member.id,
          label: member.name,
          title: member.title,
          profileUrl: member.profileUrl,
          shape: member.avatarUrl ? 'circularImage' : 'dot',
          image: member.avatarUrl,
          size: 32,
          mass: 2,
          margin: 10,
          font: {
            size: 14,
            color: '#0f172a',
            face: 'Inter, system-ui',
          },
          color: member.avatarUrl
            ? undefined
            : {
                border: '#312e81',
                background: '#c7d2fe',
                highlight: {
                  border: '#4c1d95',
                  background: '#e0e7ff',
                },
              },
        })),
      ),
    [],
  );

  const edges = useMemo(
    () =>
      new DataSet<Relationship>(
        familyMembers.flatMap((member) =>
          (member.parents ?? []).map((parentId) => ({
            from: parentId,
            to: member.id,
            arrows: 'to',
            color: { color: '#94a3b8', highlight: '#4338ca' },
            width: 2,
            smooth: { enabled: true, type: 'cubicBezier' },
          })),
        ),
      ),
    [],
  );

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const options: Options = {
      interaction: {
        hover: true,
        navigationButtons: true,
        keyboard: true,
      },
      edges: {
        smooth: {
          enabled: true,
          type: 'cubicBezier',
          roundness: 0.3,
        },
      },
    };

    const createdNetwork = new Network(containerRef.current, { nodes, edges }, options);
    networkRef.current = createdNetwork;

    createdNetwork.setOptions({
      layout: {
        hierarchical: {
          direction: 'UD',
          sortMethod: 'directed',
          nodeSpacing: 180,
          levelSeparation: 180,
        },
      },
      physics: { enabled: false },
    });

    createdNetwork.on('click', (params) => {
      if (params.nodes.length !== 1) {
        return;
      }

      const clickedId = params.nodes[0] as string;
      const member = membersById.get(clickedId);

      if (member?.profileUrl) {
        window.open(member.profileUrl, '_blank', 'noopener,noreferrer');
      }
    });

    return () => createdNetwork.destroy();
  }, [edges, membersById, nodes]);

  useEffect(() => {
    if (!networkRef.current) {
      return;
    }

    if (manualLayoutEnabled) {
      networkRef.current.setOptions({
        layout: { hierarchical: false },
        physics: {
          enabled: true,
          solver: 'forceAtlas2Based',
          stabilization: { iterations: 120 },
        },
      });
      networkRef.current.fit({ animation: true });
    } else {
      networkRef.current.setOptions({
        layout: {
          hierarchical: {
            direction: 'UD',
            sortMethod: 'directed',
            nodeSpacing: 180,
            levelSeparation: 180,
          },
        },
        physics: { enabled: false },
      });
      networkRef.current.setData({ nodes, edges });
      networkRef.current.fit({ animation: true });
    }
  }, [edges, manualLayoutEnabled, nodes]);

  return (
    <div className="card">
      <div className="heading">
        <div>
          <p className="chip">Interactive graph • vis-network</p>
          <h2>Family Tree</h2>
          <p className="text-muted">
            Tap a member node to open their profile, or enable free-drag mode to rearrange the graph for planning.
          </p>
        </div>
        <Link href="/">← Back to overview</Link>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <button
          type="button"
          onClick={() => setManualLayoutEnabled((value) => !value)}
          style={{
            background: manualLayoutEnabled ? '#0ea5e9' : '#312e81',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.6rem 1rem',
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 6px 18px rgba(49,46,129,0.25)',
          }}
        >
          {manualLayoutEnabled ? 'Lock to hierarchical layout' : 'Enable free-drag layout'}
        </button>
        <button
          type="button"
          onClick={() => networkRef.current?.fit({ animation: true })}
          style={{
            background: '#0f172a',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            padding: '0.6rem 1rem',
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          Center & zoom to fit
        </button>
      </div>

      <div
        ref={containerRef}
        className="vis-container"
        style={{ height: '560px', margin: '1.5rem 0' }}
        aria-label="Family tree graph"
      />

      <div className="grid">
        <section>
          <h3>Members</h3>
          <ul className="list">
            {familyMembers.map((member) => (
              <li key={member.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span>
                    {member.name}
                    {member.title ? <span className="badge">{member.title}</span> : null}
                  </span>
                  <Link href={member.profileUrl}>View profile</Link>
                </div>
                {member.parents?.length ? (
                  <p className="text-muted" style={{ margin: '0.35rem 0 0' }}>
                    Parents: {member.parents.map((parentId) => membersById.get(parentId)?.name ?? parentId).join(', ')}
                  </p>
                ) : (
                  <p className="text-muted" style={{ margin: '0.35rem 0 0' }}>No listed parents</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3>How it works</h3>
          <p className="text-muted">
            Nodes represent people while directed edges point from each parent to their children. You can pan, zoom,
            and use the navigation controls to explore. Clicking a node opens the linked profile in a new tab.
          </p>
          <p className="text-muted">
            The visualization is powered by <code>vis-network</code> with a hierarchical layout so parents appear above
            their descendants.
          </p>
        </section>
      </div>
    </div>
  );
}
