const Skeleton = ({ rows = 10, cols = 4 }) => {

    return (
        <>
            {Array.from({ length: rows }).map((_, i) => {
                return (<tr key={i}>
                    {Array.from({ length: cols }).map((_, j) => {
                        return (<td key={j}>
                            <div className="skeleton"></div>
                        </td>
                        )
                    })}
                </tr>
                )
            })}
        </>
    )
}

export default Skeleton;