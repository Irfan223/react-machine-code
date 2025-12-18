const ProblemStatements = ({ title, statements }) => {
    return (
        <>
            <h2>Problem Statement</h2>
            <h4>{title}</h4>
            <ul>
                {statements.map(statement => (
                    <li key={statement}>{statement}</li>
                ))}
            </ul>
        </>
    )
}

export default ProblemStatements;