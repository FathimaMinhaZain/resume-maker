import Textarea from '../Textarea.jsx'
import SectionCard from '../SectionCard.jsx'

export default function SkillForm({skill, update}) {
    return (
        <>
            <div className="skill-card">
                <SectionCard
                    eyebrow='05'
                    title='Skill'
                >
                    <div className="field-grid">


                        <Textarea
                            label='Skill'
                            value={skill}
                            onChange={(e) => update("skill", e.target.value)}
                            placeholder="Lethal with a knife..."
                        ></Textarea>


                    </div>


                </SectionCard>

            </div>

        </>
    )
}