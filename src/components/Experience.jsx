const history = [
    {
        role: 'Senior Pixel Pusher',
        company: 'TechCorp [Sector 7]',
        date: 'Jan 2023 - Present',
        desc: 'Alignment of div elements within the hyperspace grid.'
    },
    {
        role: 'Chief of Turning It Off & On',
        company: 'WebSolutions Galactic',
        date: '2021 - 2022',
        desc: 'Rebooted the mainframe 400 times manually.'
    },
    {
        role: 'Intern',
        company: 'CodeAcademy',
        date: '2020',
        desc: 'Fetched coffee from the nebula breakroom.'
    }
]

const Experience = () => {
    return (
        <div className="holographic-card" style={{ padding: '24px', marginBottom: '1rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="neon-text" style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0, fontFamily: 'var(--font-mono)' }}>// EXPERIENCE_LOG</h2>
            </div>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {history.map((item, index) => (
                    <li key={index} style={{ marginBottom: '1.5rem', paddingLeft: '20px', borderLeft: '1px solid var(--dim-purple)', position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '-5px', top: '5px', width: '9px', height: '9px', background: 'var(--corporate-blue)', borderRadius: '50%' }}></div>

                        <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: 0, color: 'var(--text-main)' }}>{item.role}</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--corporate-blue)', margin: '2px 0' }}>{item.company} · {item.date}</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{item.desc}</p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Experience
