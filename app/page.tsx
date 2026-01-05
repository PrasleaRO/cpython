import Link from 'next/link';

export default function Home() {
  return (
    <div className="card">
      <div className="heading">
        <div>
          <p className="chip">Next.js + vis-network</p>
          <h1>Family Tree Explorer</h1>
          <p className="text-muted">
            Dive into an interactive visualization of family members and how they connect.
          </p>
        </div>
      </div>
      <div style={{ marginTop: '1.5rem' }}>
        <Link href="/family-tree">Open the family tree →</Link>
      </div>
    </div>
  );
}
