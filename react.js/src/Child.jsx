function Child({ onIncrease, onDecrease }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Child Component</h3>
      
      {/* استدعاء دوال الـ Callback عند النقر */}
      <button onClick={onIncrease} style={{ marginRight: '10px', padding: '8px 16px' }}>
        + Increase
      </button>

      <button onClick={onDecrease} style={{ padding: '8px 16px' }}>
        - Decrease
      </button>
    </div>
  );
}

export default Child;