import Link from 'next/link';

export default function Home() {
    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#020617',
            color: 'white',
            flexDirection: 'column',
            gap: '2rem'
        }}>
            <h1>Xeno-Dimension Hub</h1>
            <Link href="/open-to-work" style={{
                padding: '1rem 2rem',
                background: '#0ea5e9',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '8px',
                fontWeight: 'bold'
            }}>
                Access "Open to Work" Module
            </Link>
        </div>
    );
}
