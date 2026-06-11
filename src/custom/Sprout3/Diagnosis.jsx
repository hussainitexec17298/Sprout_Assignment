import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";

export default function App() {
  const [stars, setStars] = useState(0);
  const [taps, setTaps] = useState(0);
  const [sessionTime, setSessionTime] = useState(0);
  const [rewardUnlocked, setRewardUnlocked] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSessionTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const collectStar = () => {
    const newStars = stars + 1;

    setStars(newStars);
    setTaps((prev) => prev + 1);

    if (newStars >= 5 && !rewardUnlocked) {
      setRewardUnlocked(true);

      Alert.alert(
        "🎉 Reward Unlocked!",
        "Great Job! You earned an Adventure Badge!"
      );
    }
  };

  const progressPercentage = Math.min((stars / 5) * 100, 100);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <Text style={styles.title}>Animal Adventure</Text>

        <Text style={styles.subtitle}>
          Tap the animals to earn stars!
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <View
            style={[
              styles.progressFill,
              { width: `${progressPercentage}%` },
            ]}
          />
        </View>

        <Text style={styles.progressText}>
          Progress: {Math.floor(progressPercentage)}%
        </Text>

        {/* Animals */}
        <TouchableOpacity
          style={styles.animalCard}
          onPress={collectStar}
        >
          <Text style={styles.emoji}>🦁</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.animalCard}
          onPress={collectStar}
        >
          <Text style={styles.emoji}>🐘</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.animalCard}
          onPress={collectStar}
        >
          <Text style={styles.emoji}>🐵</Text>
        </TouchableOpacity>

        {/* Analytics Dashboard */}
        <View style={styles.analyticsContainer}>
          <Text style={styles.analyticsTitle}>
            Analytics Dashboard
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Session Time
            </Text>
            <Text style={styles.cardValue}>
              {sessionTime} sec
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Total Taps
            </Text>
            <Text style={styles.cardValue}>
              {taps}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Stars Collected
            </Text>
            <Text style={styles.cardValue}>
              ⭐ {stars}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Reward Status
            </Text>
            <Text style={styles.cardValue}>
              {rewardUnlocked
                ? "Unlocked 🎉"
                : "Locked 🔒"}
            </Text>
          </View>

          {/* Extra cards to demonstrate scrolling */}
          {Array.from({ length: 10 }).map((_, index) => (
            <View
              key={index}
              style={styles.card}
            >
              <Text style={styles.cardTitle}>
                Engagement Metric {index + 1}
              </Text>

              <Text style={styles.cardValue}>
                {Math.floor(Math.random() * 100)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f8ff",
  },

  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#1a237e",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 20,
    color: "#555",
    textAlign: "center",
  },

  progressContainer: {
    width: "100%",
    height: 20,
    backgroundColor: "#ddd",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 10,
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#4CAF50",
  },

  progressText: {
    marginBottom: 20,
    fontWeight: "bold",
  },

  animalCard: {
    width: 150,
    height: 120,
    backgroundColor: "white",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 10,
    elevation: 5,
  },

  emoji: {
    fontSize: 60,
  },

  analyticsContainer: {
    width: "100%",
    marginTop: 20,
  },

  analyticsTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 16,
    color: "#555",
  },

  cardValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 5,
  },
});