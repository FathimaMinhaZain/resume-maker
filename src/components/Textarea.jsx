export default function Textarea(
    { 
        label,
        value,
        onChange,
        placeholder 
    }
) {
    return (

        <div className="field-container">
            <label
                id={label}
                className={`field-label ${label}`}
            >
                {label}

                <textarea
                    id={label}
                    className="field-textarea"
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                >
                </textarea>
            </label>

        </div>

    )
}