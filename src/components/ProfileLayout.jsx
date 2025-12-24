const ProfileLayout = ({ children }) => {
    return (
        <div style={{
            maxWidth: '1128px',
            margin: '0 auto',
            padding: '120px 1rem 2rem 1rem', // Increased top padding for floating nav
            display: 'grid',
            gridTemplateColumns: '1fr 300px',
            gap: '24px',
            alignItems: 'start'
        }}>
            {children}
            <style jsx>{`
        @media (max-width: 900px) {
            div[style*="grid-template-columns"] {
                grid-template-columns: 1fr !important;
            }
        }
      `}</style>
        </div>
    )
}

export default ProfileLayout
