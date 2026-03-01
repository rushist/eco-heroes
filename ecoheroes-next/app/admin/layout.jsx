// Admin has its own layout — full viewport, no phone-frame centering
export const metadata = {
    title: 'EcoHeroes Admin — Teacher Portal',
};

export default function AdminLayout({ children }) {
    return (
        <div style={{ minHeight: '100dvh', display: 'flex', width: '100%' }}>
            {children}
        </div>
    );
}
