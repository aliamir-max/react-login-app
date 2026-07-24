function FormInput(props) {
    return (
      <input
        type={props.type}
        name={props.name}
        placeholder={props.placeholder}
        value={props.value}
        onChange={props.onChange}
        required={props.required}
      />
    );
  }
  
  export default FormInput;