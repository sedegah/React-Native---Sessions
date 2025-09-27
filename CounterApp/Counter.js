import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Counter({ incLabel, decLabel }) {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.box}>
      <Text style={styles.count}>{count}</Text>
      <Button title={incLabel} onPress={() => setCount(count + 1)} />
      <Button title={decLabel} onPress={() => setCount(count - 1)} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center' },
  count: { fontSize: 40, marginBottom: 20 }
});
