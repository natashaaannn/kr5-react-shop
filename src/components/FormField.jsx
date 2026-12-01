import { TextField } from '@mui/material';

export default function FormField({ name, label, value, error, onChange, ...props }) {
  return <TextField {...props} fullWidth name={name} label={label} value={value} onChange={(event) => onChange(name, event.target.value)} error={Boolean(error)} helperText={error || props.helperText} />;
}
