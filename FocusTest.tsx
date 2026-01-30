import React, { useState } from 'react';

export default function FocusTest() {
  const [value, setValue] = useState('');
  return (
    <div style={{ padding: 40 }}>
      <label>Teste de Foco:&nbsp;
        <input
          value={value}
          onChange={e => setValue(e.target.value)}
          style={{ border: '1px solid #888', padding: 8, fontSize: 16 }}
        />
      </label>
      <div style={{ marginTop: 20 }}>Valor: {value}</div>
    </div>
  );
}
