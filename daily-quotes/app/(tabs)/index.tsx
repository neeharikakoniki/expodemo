import React, { useEffect, useState } from "react";
import { ActivityIndicator, Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const [quote, setQuote] = useState<string | null>(null);
  const [author, setAuthor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
  try {
    setLoading(true);
    const res = await fetch("https://zenquotes.io/api/random");
    const data = await res.json();
    setQuote(data[0].q);
    setAuthor(data[0].a);
  } catch (err) {
    console.error("Error fetching quote:", err);
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Quote</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          <Text style={styles.quote}>"{quote}"</Text>
          <Text style={styles.author}>— {author}</Text>
        </>
      )}

      <Button title="New Quote" onPress={fetchQuote} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  quote: { fontSize: 18, fontStyle: "italic", textAlign: "center", marginVertical: 20 },
  author: { fontSize: 16, color: "gray", marginBottom: 30 },
});
