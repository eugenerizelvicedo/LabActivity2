import { Linking, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  Switch,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  Ionicons,
  FontAwesome5,
  MaterialCommunityIcons,
  MaterialIcons,
  Entypo,
} from "@expo/vector-icons";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

export default function App() {
  const fadeIn = useSharedValue(0);
  const glow = useSharedValue(0);
  const pulse = useSharedValue(1);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [darkMode, setDarkMode] = useState(true);

  const quotes = [
    "Code is like humor. When you have to explain it, it’s bad.",
    "Dream big, debug harder.",
    "Innovation is born from curiosity and caffeine.",
  ];

  const stars = Array.from({ length: 35 }).map(() => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 2 + 1,
    speed: 0.05 + Math.random() * 0.1,
  }));

  useEffect(() => {
    fadeIn.value = withTiming(1, { duration: 1000, easing: Easing.out(Easing.exp) });
    glow.value = withRepeat(
      withSequence(withTiming(1, { duration: 2000 }), withTiming(0, { duration: 2000 })),
      -1,
      true
    );
    pulse.value = withRepeat(
      withSequence(withTiming(1.05, { duration: 2500 }), withTiming(1, { duration: 2500 })),
      -1,
      true
    );

    const interval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: fadeIn.value,
    transform: [{ translateY: (1 - fadeIn.value) * 25 }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    shadowColor: "#00e6c3",
    shadowOpacity: 0.25 + 0.25 * glow.value,
    shadowRadius: 12 + 6 * glow.value,
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const theme = {
    background: darkMode
      ? ["#0a0f1e", "#1a2333", "#0f172a"]
      : ["#e8f0ff", "#f9fdff", "#ffffff"],
    text: darkMode ? "#fff" : "#111",
    card: darkMode ? "rgba(21,34,56,0.9)" : "rgba(255,255,255,0.9)",
    accent: darkMode ? "#00e6c3" : "#0077cc",
    subtext: darkMode ? "#a7ffeb" : "#333",
  };

  const skills = [
    {
      name: "Front-End Development",
      icon: <MaterialCommunityIcons name="lightning-bolt" size={18} color="#FFD700" />,
      color: "#FFD700",
      level: 0.9,
    },
    {
      name: "Web Development",
      icon: <Ionicons name="globe-outline" size={18} color="#4FC3F7" />,
      color: "#4FC3F7",
      level: 0.85,
    },
    {
      name: "UI/UX Design",
      icon: <FontAwesome5 name="palette" size={15} color="#FFB74D" />,
      color: "#FFB74D",
      level: 0.8,
    },
    {
      name: "Graphic Design",
      icon: <MaterialIcons name="brush" size={18} color="#64B5F6" />,
      color: "#64B5F6",
      level: 0.75,
    },
    {
      name: "Problem Solving",
      icon: <MaterialCommunityIcons name="puzzle" size={18} color="#81C784" />,
      color: "#81C784",
      level: 0.9,
    },
  ];

  return (
    <LinearGradient
      colors={theme.background}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.screen}
    >
      <View style={StyleSheet.absoluteFillObject}>
        {stars.map((star, i) => {
          const starY = useSharedValue(star.y);
          useEffect(() => {
            starY.value = withRepeat(
              withSequence(
                withTiming(star.y + 15, { duration: 4000 }),
                withTiming(star.y, { duration: 4000 })
              ),
              -1,
              true
            );
          }, []);
          const animatedStar = useAnimatedStyle(() => ({
            top: starY.value,
            opacity: 0.4 + 0.6 * Math.abs(Math.sin(Date.now() * star.speed)),
          }));
          return (
            <Animated.View
              key={i}
              style={[
                {
                  position: "absolute",
                  left: star.x,
                  width: star.size,
                  height: star.size,
                  borderRadius: star.size / 2,
                  backgroundColor: darkMode ? "#fff" : "#000",
                },
                animatedStar,
              ]}
            />
          );
        })}
      </View>

      <View style={styles.toggleContainer}>
        <Ionicons name={darkMode ? "moon" : "sunny"} size={22} color={theme.accent} />
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          thumbColor={theme.accent}
          trackColor={{ true: "#004d40", false: "#90caf9" }}
        />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Animated.View style={[styles.solidCard, fadeStyle, pulseStyle, { backgroundColor: theme.card }]}>
          <View style={styles.profileContainer}>
            <Animated.View style={[styles.imageWrapper, glowStyle]}>
              <LinearGradient
                colors={["#355c7d", "#6c5b7b", "#c06c84"]}
                style={styles.imageBorder}
              >
                <Image source={require("./assets/mypic.jpg")} style={styles.image} />
              </LinearGradient>
            </Animated.View>
            <Text style={[styles.name, { color: theme.text }]}>Eugene Rizel Vicedo</Text>
            <Text style={[styles.course, { color: theme.subtext }]}>
              21 years old
            </Text>
            <Text style={[styles.course, { color: theme.subtext }]}>
              BS Computer Science — 3rd Year — Section 3
            </Text>
            <Animated.Text style={[styles.quote, fadeStyle, { color: theme.subtext }]}>
              “{quotes[quoteIndex]}”
            </Animated.Text>
          </View>
        </Animated.View>

        <Animated.View style={[styles.solidCard, fadeStyle, { backgroundColor: theme.card }]}>
          <View style={styles.innerSolid}>
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>About Me</Text>
              <Text style={[styles.text, { color: theme.text }]}>
                I’m passionate about turning ideas into apps that inspire people. My goal is to
                merge creativity with logic — building software that feels alive and solves
                meaningful problems.
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Achievements</Text>
              <Text style={[styles.text, { color: theme.text }]}>
                🏅 Dean’s Lister (2023–2025){"\n"}
                💻 Google & Microsoft Certified{"\n"}
                🎓 CSSO Officer — Finance & Management Committee{"\n"}
                🚀 Built “StudyFlow” — a student productivity web app
              </Text>
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Skills & Proficiency</Text>
              {skills.map((skill, i) => (
                <View key={i} style={styles.skillRow}>
                  <View style={styles.skillLabel}>
                    {skill.icon}
                    <Text style={[styles.skillText, { color: theme.text }]}>{skill.name}</Text>
                  </View>
                  <View style={styles.progressBar}>
                    <LinearGradient
                      colors={[skill.color, theme.accent]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={[styles.progressFill, { width: `${skill.level * 100}%` }]}
                    />
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Dream Projects</Text>
              <Text style={[styles.text, { color: theme.text }]}>
                💡 AI-powered learning companion app{"\n"}
                🎮 Indie pixel-art platformer game{"\n"}
                🌐 Portfolio site with interactive 3D animations
              </Text>
            </View>

         
            <View style={[styles.section, styles.contact]}>
              <Text style={[styles.sectionTitle, { color: theme.accent }]}>Let's Connect</Text>
              <View style={styles.contactIcons}>
                <TouchableOpacity onPress={() => Linking.openURL("https://www.linkedin.com/in/eugene-rizel-vicedo-51aa06377")}>
                  <Entypo name="linkedin" size={22} color={theme.accent} />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => Linking.openURL("https://github.com/eugenerizelvicedo")}>
                  <FontAwesome5 name="github" size={22} color={theme.text} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    gap: 25,
  },
  solidCard: {
    width: "90%",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  innerSolid: {
    padding: 25,
  },
  profileContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  imageWrapper: { borderRadius: 80, marginBottom: 15 },
  imageBorder: { padding: 4, borderRadius: 80 },
  image: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: "#355c7d",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 6,
    letterSpacing: 1,
  },
  course: {
    fontSize: 14,
    fontStyle: "italic",
    marginTop: 2,
  },
  quote: {
    fontSize: 14,
    marginTop: 10,
    fontStyle: "italic",
    textAlign: "center",
    width: "80%",
  },
  section: { marginTop: 18 },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
  },
  skillRow: {
    marginVertical: 6,
  },
  skillLabel: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
    gap: 8,
  },
  skillText: {
    fontSize: 14,
    fontWeight: "500",
  },
  progressBar: {
    height: 6,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  contact: {
    alignItems: "center",
  },
  contactIcons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginTop: 6,
  },
  toggleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: 15,
    paddingTop: 40,
    gap: 8,
  },
});
