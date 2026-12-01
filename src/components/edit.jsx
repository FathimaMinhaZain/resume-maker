    //    certification  academy date Date desc

<div className="preview-certificate">
                    {certificate.length > 0 && (
                        <PreviewSection title="certificate">

                            {certificate.map((item) => (
                                <div key={item.id}>
                                    {item.certification && <h3>{item.certification}</h3>}

                                    {(item.academy || item.date) && (
                                        <h6>
                                            {item.academy}
                                            {item.academy && item.date && ' | '}
                                            {item.date}
                                        </h6>
                                    )}
                                    {item.description && <p>{item.description}</p>}
                                </div>
                            ))}

                        </PreviewSection>
                    )}
                </div>