// Teste simples para verificar se o React está funcionando
import React from 'react';

export default function TestApp() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1 style={{ color: '#333', fontSize: '24px', marginBottom: '20px' }}>
        ✅ React está funcionando!
      </h1>
      <p style={{ color: '#666' }}>
        Se você está vendo esta mensagem, o React está renderizando corretamente.
      </p>
      <div style={{ marginTop: '20px', padding: '15px', backgroundColor: 'white', borderRadius: '8px' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '10px' }}>Informações do Sistema:</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>✓ React: Funcionando</li>
          <li>✓ Vite: Funcionando</li>
          <li>✓ TypeScript: Funcionando</li>
        </ul>
      </div>
    </div>
  );
}

