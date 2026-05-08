import { Image } from "expo-image";
import { Platform, StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type='title'>AYA-OBA's World</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type='subtitle'>Be Happy</ThemedText>
        <ThemedText>
          Edit{" "}
          <ThemedText type='defaultSemiBold'>app/(tabs)/index.tsx</ThemedText>{" "}
          to see changes. Press{" "}
          <ThemedText type='defaultSemiBold'>
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </ThemedText>{" "}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href='/modal'>
          <Link.Trigger>
            <ThemedText type='subtitle'>Step 2: MAMAAA</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction
              title='Action'
              icon='cube'
              onPress={() => alert("Action pressed")}
            />
            <Link.MenuAction
              title='Share'
              icon='square.and.arrow.up'
              onPress={() => alert("Share pressed")}
            />
            <Link.Menu title='More' icon='ellipsis'>
              <Link.MenuAction
                title='Delete'
                icon='trash'
                destructive
                onPress={() => alert("Delete pressed")}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type='subtitle'>OYANAU</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type='defaultSemiBold'>
            My first react Native change!
          </ThemedText>{" "}
          to get a fresh{" "}
          <ThemedText type='defaultSemiBold'>
            This is Owolabi Esther's GIT assignment
          </ThemedText>{" "}
          directory. This will move the current{" "}
          <ThemedText type='defaultSemiBold'>
            I'm a computer science student
          </ThemedText>{" "}
          to <ThemedText type='defaultSemiBold'>omo, we bless God</ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
