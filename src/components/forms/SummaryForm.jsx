import Textarea from '../Textarea.jsx'
import SectionCard from '../SectionCard.jsx'

export default function SummaryForm({summary, update}) {
    return (
        <>
            <div className="summary-card">
                <SectionCard
                    eyebrow='02'
                    title='Summary'
                >
                    <div className="field-grid">


                        <Textarea
                            label='Summary'
                            value={summary}
                            onChange={(e) => update("summary", e.target.value)}
                            placeholder="Software Engineer with an interest in..."
                        ></Textarea>


                    </div>


                </SectionCard>

            </div>

        </>
    )
}