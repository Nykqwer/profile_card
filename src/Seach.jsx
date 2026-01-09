
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Autocomplete from '@mui/material/Autocomplete';
import React from 'react';

export default function Search({inputValue, setInputValue, profiles}) {




    return (
    <Stack spacing={2} sx={{ width: 300 }}>
<Autocomplete
  freeSolo
  disableClearable
  options={profiles.map(option => option.name || "")} // fallback to empty string
  value={inputValue || ""} // avoid undefined
  onChange={(event, value) => setInputValue(value || "")}
  onInputChange={(event, newValue) => setInputValue(newValue)}
  renderInput={(params) => (
    <TextField
      {...params}
      label="Search input"
      type="search"
    />
  )}
/>

    </Stack>
  );
}

