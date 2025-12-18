const BackButton = () => {
    const onClick = () => {
        window.history.back();
    }
    return (
        <button className='back-button' onClick={onClick}>Back to Home</button>
    )
}

export default BackButton;