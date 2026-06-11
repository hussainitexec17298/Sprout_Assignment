import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

export default function App() {
  const cameraRef = useRef(null);

  const [permission, requestPermission] =
    useCameraPermissions();

  const [photo, setPhoto] = useState(null);

  const [challenge, setChallenge] =
    useState("flowers");

  const [identifiedItems, setIdentifiedItems] =
    useState([]);

  const [rewardUnlocked, setRewardUnlocked] =
    useState(false);

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Checking permissions...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.heading}>
          Camera Permission Required
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Grant Permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePhoto = async () => {
    if (cameraRef.current) {
      const picture =
        await cameraRef.current.takePictureAsync();

      setPhoto(picture.uri);
    }
  };

  const addItem = (item) => {
    const updated = [...identifiedItems, item];

    setIdentifiedItems(updated);

    setPhoto(null);

    if (
      updated.length >= 5 &&
      !rewardUnlocked
    ) {
      setRewardUnlocked(true);

      Alert.alert(
        "🏆 Badge Unlocked!",
        challenge === "flowers"
          ? "Nature Explorer Badge"
          : "Tech Detective Badge"
      );
    }
  };

  const resetChallenge = (type) => {
    setChallenge(type);
    setPhoto(null);
    setIdentifiedItems([]);
    setRewardUnlocked(false);
  };

  const renderLabels = () => {
    if (challenge === "flowers") {
      return (
        <>
          <TouchableOpacity
            style={styles.labelButton}
            onPress={() => addItem("Rose")}
          >
            <Text>🌹 Rose</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.labelButton}
            onPress={() =>
              addItem("Sunflower")
            }
          >
            <Text>🌻 Sunflower</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.labelButton}
            onPress={() => addItem("Lily")}
          >
            <Text>🌼 Lily</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.labelButton}
            onPress={() =>
              addItem("Jasmine")
            }
          >
            <Text>🌸 Jasmine</Text>
          </TouchableOpacity>
        </>
      );
    }

    return (
      <>
        <TouchableOpacity
          style={styles.labelButton}
          onPress={() => addItem("Fan")}
        >
          <Text>🌀 Fan</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.labelButton}
          onPress={() =>
            addItem("Television")
          }
        >
          <Text>📺 Television</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.labelButton}
          onPress={() =>
            addItem("Refrigerator")
          }
        >
          <Text>🧊 Refrigerator</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.labelButton}
          onPress={() =>
            addItem("Laptop")
          }
        >
          <Text>💻 Laptop</Text>
        </TouchableOpacity>
      </>
    );
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.title}>
        Discovery Quest
      </Text>

      <Text style={styles.subtitle}>
        Learn through exploration!
      </Text>

      <View style={styles.challengeRow}>
        <TouchableOpacity
          style={[
            styles.challengeBtn,
            challenge === "flowers" &&
              styles.activeBtn,
          ]}
          onPress={() =>
            resetChallenge("flowers")
          }
        >
          <Text style={styles.buttonText}>
            🌸 Flowers
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.challengeBtn,
            challenge === "devices" &&
              styles.activeBtn,
          ]}
          onPress={() =>
            resetChallenge("devices")
          }
        >
          <Text style={styles.buttonText}>
            ⚡ Devices
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.progress}>
        Found: {identifiedItems.length}/5
      </Text>

      {!photo ? (
        <>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
          />

          <TouchableOpacity
            style={styles.captureBtn}
            onPress={takePhoto}
          >
            <Text style={styles.buttonText}>
              📸 Capture
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Image
            source={{ uri: photo }}
            style={styles.camera}
          />

          <Text style={styles.labelTitle}>
            What did you find?
          </Text>

          {renderLabels()}
        </>
      )}

      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>
          Items Found
        </Text>

        {identifiedItems.map(
          (item, index) => (
            <Text
              key={index}
              style={styles.item}
            >
              • {item}
            </Text>
          )
        )}
      </View>

      {rewardUnlocked && (
        <View style={styles.rewardBox}>
          <Text style={styles.rewardText}>
            🏆 Congratulations!
          </Text>

          <Text>
            {challenge === "flowers"
              ? "Nature Explorer Badge"
              : "Tech Detective Badge"}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    alignItems: "center",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
  },

  subtitle: {
    marginBottom: 20,
    color: "#666",
  },

  camera: {
    width: 320,
    height: 420,
    borderRadius: 20,
    overflow: "hidden",
  },

  challengeRow: {
    flexDirection: "row",
    marginBottom: 20,
  },

  challengeBtn: {
    backgroundColor: "#888",
    padding: 12,
    borderRadius: 10,
    marginHorizontal: 5,
  },

  activeBtn: {
    backgroundColor: "#4CAF50",
  },

  captureBtn: {
    backgroundColor: "#2196F3",
    marginTop: 15,
    padding: 15,
    borderRadius: 12,
  },

  button: {
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  progress: {
    fontSize: 20,
    marginBottom: 15,
  },

  labelTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },

  labelButton: {
    backgroundColor: "#f2f2f2",
    width: 250,
    padding: 12,
    marginTop: 8,
    borderRadius: 10,
    alignItems: "center",
  },

  listContainer: {
    width: "100%",
    marginTop: 20,
  },

  listTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },

  item: {
    fontSize: 18,
    marginTop: 5,
  },

  rewardBox: {
    marginTop: 20,
    backgroundColor: "#FFD54F",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
  },

  rewardText: {
    fontSize: 22,
    fontWeight: "bold",
  },

  heading: {
    fontSize: 20,
    marginBottom: 15,
  },
});