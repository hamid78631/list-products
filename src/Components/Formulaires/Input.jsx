/**
 * @params (string) placeholder
 * @params (string) value
 * @params {(s :string) => void)} onChange
 */
/** */
function Input({placeholder , value , onChange}){

    return <div>
        <input type = 'text'
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        
        />
    </div>
}
export default Input