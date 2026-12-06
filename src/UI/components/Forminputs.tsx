import '../auth/form.css'
interface FormInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>,'onChange'>{
    label: string,
    type?: string,//it can be set undefined.
    value: string,
    onChange: (value:string) => void,
    msg?:string
}
export function FormInput({
    label,type="text",value,onChange,msg,...rest
}:FormInputProps){
    return(
        <>
      <label>{label}</label>
      <input
        className="auth-input"
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...rest} />
        {msg && <p id='msg'>{msg}</p>}
    </>
    )
}