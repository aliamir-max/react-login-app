import TextField from "@mui/material/TextField";

function FormInput({
  type,
  name,
  label,
  value,
  onChange,
  required,
}) {
  return (
    <TextField
      type={type}
      name={name}
      label={label}
      value={value}
      onChange={onChange}
      required={required}
      variant="outlined"
      fullWidth
      margin="normal"
    />
  );
}

export default FormInput;