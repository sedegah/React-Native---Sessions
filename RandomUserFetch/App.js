import React, { useState } from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';

export default function App() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  const fetchUser = async () => {
    try {
      setError(null);
      const res = await fetch('https://randomuser.me/api/');
      const data = await res.json();
      const u = data.results[0];
      setUser({
        name: `${u.name.first} ${u.name.last}`,
        picture: u.picture.large,
      });
    } catch (err) {
      setError('Failed to fetch user');
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Get User" onPress={fetchUser} />
      {user && (
        <>
          <Text style={styles.name}>{user.name}</Text>
          <Image source={{ uri: user.picture }} style={styles.image} />
        </>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  name: { fontSize: 20, marginTop: 20 },
  image: { width: 120, height: 120, borderRadius: 60, marginTop: 10 },
  error: { color: 'red', marginTop: 10 },
});
