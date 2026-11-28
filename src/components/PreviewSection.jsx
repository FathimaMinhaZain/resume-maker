export default function PreviewSection({ title, children }) {
    return (
        <>
            <section className="preview-section">
                <div className="preview-section-title">
                    {title}
                </div>
                <div className="preview-section-content">
                    {children}
                </div>
            </section>

        </>
    )
}