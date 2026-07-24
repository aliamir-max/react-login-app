function FormInput({
    type,
    name,
    placeholder,
    value,
    onChange,
    required
  }) {
    return (
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    );
  }
  
  export default FormInput;