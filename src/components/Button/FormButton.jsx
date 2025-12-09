export const FormButton = ({className, text, submitForm }) => {
    return (
        <>
            <button className={`btn ${className} px-4 py-3 `} onClick={submitForm}>{text}</button>
            
        </>
    )
}