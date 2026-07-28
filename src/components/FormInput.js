import TextField from "@mui/material/TextField";

function FormInput({
  type,
  name,
  label,
 register,
  required,
}) {
  return (
    <TextField
    {...register(name, {
      required: `${label} is required`,
    })}
    type={type}
    label={label}
    variant="outlined"
    fullWidth
    margin="normal"
  />
  );
}

export default FormInput;